const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Footer, PageNumber, BorderStyle, ShadingType } = require('docx');
const INFO = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const GREEN = '0C5A44', RED = 'C21E30', FONT = 'Arial';
const runs = (txt, extra = {}) => txt.split(/(\*\*.+?\*\*)/).filter(Boolean).map(t =>
  t.startsWith('**') ? new TextRun({ text: t.slice(2, -2), bold: true, ...extra }) : new TextRun({ text: t, ...extra }));
const body = [];
body.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Weihnachten – mehr als Geschenke')] }));
body.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: 'Infotext zum Escape Room „Heiligabend im Kaufhaus“ · Evangelische Religion', color: '555555' })] }));
body.push(new Paragraph({
  spacing: { before: 120, after: 240 }, indent: { left: 200, right: 200 },
  shading: { type: ShadingType.CLEAR, fill: 'FBEDEF', color: 'auto' },
  border: { left: { style: BorderStyle.SINGLE, size: 24, color: RED, space: 8 } },
  children: [new TextRun({ text: 'Lesen Sie diesen Text vor dem Spiel genau (ca. 5 Minuten). ', bold: true }),
             new TextRun('Er enthält alles, was Sie für die Rätsel brauchen. Im Spiel lässt er sich nach dem Start nicht mehr öffnen – und Tipps kosten Zeit.')]
}));
INFO.forEach(([h, ps], k) => {
  body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(`${k + 1}. ${h}`)] }));
  for (const p of ps) {
    if (p.startsWith('> ')) {
      const lines = p.slice(2).split('<br>');
      body.push(new Paragraph({
        spacing: { before: 60, after: 160 }, indent: { left: 360, right: 200 },
        shading: { type: ShadingType.CLEAR, fill: 'FDF6E1', color: 'auto' },
        border: { left: { style: BorderStyle.SINGLE, size: 18, color: 'D9A21A', space: 8 } },
        children: lines.flatMap((l, i) => [...(i ? [new TextRun({ break: 1 })] : []), ...runs(l, { italics: true })])
      }));
    } else body.push(new Paragraph({ spacing: { after: 140 }, children: runs(p) }));
  }
});
body.push(new Paragraph({ spacing: { before: 240 }, children: [new TextRun({ text: 'Bibelzitate nach der Lutherbibel 1912, teils leicht in heutiges Deutsch übertragen.', size: 18, color: '666666' })] }));
const doc = new Document({
  creator: 'Escape Room Weihnachten', title: 'Infotext: Weihnachten – mehr als Geschenke',
  styles: {
    default: { document: { run: { font: FONT, size: 23 }, paragraph: { spacing: { line: 300 } } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 44, bold: true, color: GREEN }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 28, bold: true, color: GREEN }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true, outlineLevel: 0 } },
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1200, bottom: 1200, left: 1300, right: 1300 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: ['Seite ', PageNumber.CURRENT, ' von ', PageNumber.TOTAL_PAGES].map(c => new TextRun({ children: [c], size: 18, color: '777777' })) })] }) },
    children: body
  }]
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(process.argv[3], b); console.log('ok'); });
