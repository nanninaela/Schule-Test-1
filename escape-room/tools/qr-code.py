import qrcode
from PIL import Image, ImageDraw, ImageFont
import sys
URL = sys.argv[1] if len(sys.argv) > 1 else "https://nanninaela.github.io/Schule-Test-1/escape-room/"
SUF = sys.argv[2] if len(sys.argv) > 2 else ""
q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=20, border=2)
q.add_data(URL); q.make(fit=True)
code = q.make_image(fill_color="#0c2621", back_color="white").convert("RGB")
# Plain QR code
code.save(f"escape-room/QR-Code_Escape-Room{SUF}.png")
# Projector slide 16:9
W, H = 1920, 1080
img = Image.new("RGB", (W, H), "#0c2621")
d = ImageDraw.Draw(img)
F = "/usr/share/fonts/truetype/dejavu/"
big = ImageFont.truetype(F + "DejaVuSerif-Bold.ttf", 78)
mid = ImageFont.truetype(F + "DejaVuSans.ttf", 40)
bold = ImageFont.truetype(F + "DejaVuSans-Bold.ttf", 40)
small = ImageFont.truetype(F + "DejaVuSans.ttf", 30)
side = 800
qr = code.resize((side, side), Image.NEAREST)
d.rounded_rectangle((W - side - 140, 140, W - 100, 140 + side + 40), 30, fill="white")
img.paste(qr, (W - side - 120, 160))
def star(cx, cy, r, col):
    import math
    pts = [(cx + (r if k % 2 == 0 else r * .45) * math.cos(math.pi / 5 * k - math.pi / 2),
            cy + (r if k % 2 == 0 else r * .45) * math.sin(math.pi / 5 * k - math.pi / 2)) for k in range(10)]
    d.polygon(pts, fill=col)
star(150, 170, 46, "#f4c44f")
x = 110
d.text((x, 260), "Escape Room", font=big, fill="#f4c44f")
d.text((x, 360), "Heiligabend", font=big, fill="white")
d.text((x, 460), "im Kaufhaus", font=big, fill="white")
lines = [("1.", "QR-Code mit dem Handy scannen"), ("2.", "Namen eingeben und Infotext lesen"), ("3.", "Jede Person spielt am eigenen Handy")]
y = 620
for n, t in lines:
    d.text((x, y), n, font=bold, fill="#f4c44f"); d.text((x + 60, y), t, font=mid, fill="white"); y += 70
d.text((x, 870), "30 Minuten · 6 Stationen · 1 Lösungswort", font=small, fill="#a9c4ba")
d.text((x, 920), URL.replace("https://", "").rstrip("/"), font=small, fill="#a9c4ba")
d.rectangle((0, H - 18, W, H), fill="#d62839")
img.save(f"escape-room/QR-Code_Tafel{SUF}.png")
print("ok")
