# Genera docs/CV-Franco-Caro-Lobos-ATS.pdf: version simple del CV para portales de empleo
# que filtran con software (ATS). Una sola columna, sin foto, sin iconos ni tablas,
# texto seleccionable y titulos estandar.
# Uso: python3 cv/cv_ats.py   (requiere: pip install reportlab)
# Si cambias algo en cv/cv.html (el CV con diseno), cambialo tambien aqui.
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, ListFlowable, ListItem, KeepTogether

SALIDA = Path(__file__).resolve().parent.parent / "docs" / "CV-Franco-Caro-Lobos-ATS.pdf"

NOMBRE = "Franco Caro Lobos"
CARGO = "Diseñador en Comunicación Visual | UX/UI, identidad de marca e IA aplicada con Claude"
CONTACTO = [
    "Lo Prado, Santiago, Chile",
    "francocarolobos92@gmail.com",
    "+56 9 9389 3939",
    "Portafolio: https://lobywolf.github.io/Loby-Portfolio/",
    "LinkedIn: https://www.linkedin.com/in/francocarolobosdiseño/",
]

PERFIL = (
    "Diseñador en Comunicación Visual con experiencia desde 2021 en identidad de marca, "
    "diseño editorial, diseño UX/UI y comunicación digital. Ordeno información técnica y "
    "comercial para que sea clara, consistente y fácil de usar. Experiencia creando un "
    "sistema de diseño interno (design system) y rediseñando una plataforma de capacitación "
    "que redujo en 58% el tiempo de capacitación. Uso Claude y Claude Code a diario, a nivel "
    "avanzado, para crear sitios web y apps, automatizar tareas y acelerar proyectos de diseño."
)

EXPERIENCIA = [
    {
        "cargo": "Diseñador gráfico",
        "empresa": "PTJ Postes y Torres JEMO y PPE (grupo JEMO)",
        "fechas": "Febrero 2025 – Actualidad",
        "detalle": "Jornada completa.",
        "logros": [
            "Diseñé los manuales de marca de PTJ y PPE para unificar web, redes sociales y comunicaciones.",
            "Maqueté los brochures 2025-2026, fichas técnicas y el portafolio LATAM de productos.",
            "Creé con Claude el sitio web corporativo de JEMO y actualizo las tiendas Shopify de PTJ y PPE.",
            "Diseño campañas de email marketing en Mailchimp, comunicados internos y piezas para redes sociales.",
            "Preparé gráficas y merchandising para un stand del MOP, y hago fotografía y video de productos.",
        ],
    },
    {
        "cargo": "Diseñador UX/UI (práctica profesional)",
        "empresa": "Falabella.com, área de logística",
        "fechas": "Septiembre 2024 – Enero 2025",
        "detalle": "",
        "logros": [
            "Lideré el rediseño de Academia, la plataforma de capacitación para conductores.",
            "Reduje el tiempo de capacitación en 58%, de 1 h 40 min a 40 min.",
            "Creé un sistema de diseño interno (design system) para estandarizar los materiales gráficos del área.",
            "Diseñé contenido visual para que los protocolos logísticos se entendieran y se aplicaran mejor.",
        ],
    },
    {
        "cargo": "Community manager",
        "empresa": "Container & Houses",
        "fechas": "Julio 2023 – Mayo 2024",
        "detalle": "",
        "logros": [
            "Creé contenido para redes sociales y fortalecí la identidad de marca en plataformas digitales.",
        ],
    },
    {
        "cargo": "Diseñador gráfico independiente",
        "empresa": "Casas Alvarado",
        "fechas": "Julio 2022 – Enero 2023",
        "detalle": "",
        "logros": [
            "Diseñé contenido gráfico para redes sociales: retoque de productos en Photoshop e información de características y precios.",
        ],
    },
    {
        "cargo": "Artista 3D independiente",
        "empresa": "Avatares 3D para VRChat",
        "fechas": "2021 – 2022",
        "detalle": "",
        "logros": [
            "Personalicé avatares por encargo: pintura de texturas, modificación de modelos, configuración en Unity y publicación en VRChat.",
            "Formé una comunidad propia y me hice conocido en ese medio.",
        ],
    },
]

EDUCACION = [
    {
        "titulo": "Licenciatura en Artes, Ciencias y Tecnologías del Diseño en Comunicación Visual",
        "lugar": "Universidad Tecnológica Metropolitana (UTEM)",
        "fechas": "2018 – 2024",
        "detalle": "Proyecto de título: diseño de una aplicación para personas con trastornos disociativos.",
    },
]

HABILIDADES = [
    "IA aplicada con Claude (Claude Code, agentes y automatizaciones)",
    "Diseño UX/UI", "Sistemas de diseño (design systems)", "Identidad visual y branding",
    "Manuales de marca", "Diseño editorial", "Diseño web", "Shopify",
    "Redes sociales", "Email marketing", "Fotografía", "Edición de video",
    "Texturizado 3D", "Diseño para eventos",
]

HERRAMIENTAS = [
    "Claude y Claude Code (avanzado)", "Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Premiere Pro",
    "Adobe After Effects", "Shopify", "Mailchimp", "Meta Business Suite", "Google Workspace",
    "Visual Studio Code", "GitHub", "Cloudflare", "Unity", "ChatGPT", "Gemini",
    "Microsoft Copilot", "ElevenLabs",
]

IDIOMAS = "Español nativo. Inglés intermedio."

REFERENCIAS = [
    "Carolina Riquelme, Subgerenta de Ventas y Marketing, PTJ",
    "Slawnik Mundo, Jefe de Torre de Control, Falabella.com",
    "Gustavo Chinchón, Subgerente de Ruteo, Falabella.com",
    "Patricio González, Gerente Home Delivery, Falabella.com",
]


def construir():
    tinta = HexColor("#151a2d")
    gris = HexColor("#4a5066")
    base = ParagraphStyle("base", fontName="Helvetica", fontSize=9.3, leading=12.1, textColor=tinta)
    nombre = ParagraphStyle("nombre", parent=base, fontName="Helvetica-Bold", fontSize=18, leading=21)
    cargo = ParagraphStyle("cargo", parent=base, fontSize=11, leading=14, textColor=gris, spaceAfter=3)
    contacto = ParagraphStyle("contacto", parent=base, fontSize=9.5, leading=12.5)
    titulo = ParagraphStyle("titulo", parent=base, fontName="Helvetica-Bold", fontSize=11.5, leading=14,
                            spaceBefore=7, spaceAfter=2.5)
    puesto = ParagraphStyle("puesto", parent=base, fontName="Helvetica-Bold", spaceBefore=3)
    linea = ParagraphStyle("linea", parent=base, textColor=gris)

    def lista(items):
        return ListFlowable([ListItem(Paragraph(t, base), leftIndent=12) for t in items],
                            bulletType="bullet", bulletFontSize=7, leftIndent=12, bulletOffsetY=-1)

    h = []
    h.append(Paragraph(NOMBRE, nombre))
    h.append(Paragraph(CARGO, cargo))
    h.append(Paragraph(" | ".join(CONTACTO[:3]), contacto))
    for c in CONTACTO[3:]:
        h.append(Paragraph(c, contacto))

    h.append(Paragraph("PERFIL PROFESIONAL", titulo))
    h.append(Paragraph(PERFIL, base))

    h.append(Paragraph("EXPERIENCIA LABORAL", titulo))
    for e in EXPERIENCIA:
        bloque = [Paragraph(f"{e['cargo']} – {e['empresa']}", puesto),
                  Paragraph(e["fechas"] + (f". {e['detalle']}" if e["detalle"] else ""), linea),
                  lista(e["logros"])]
        h.append(KeepTogether(bloque))

    h.append(Paragraph("EDUCACIÓN", titulo))
    for ed in EDUCACION:
        h.append(KeepTogether([Paragraph(ed["titulo"], puesto),
                               Paragraph(f"{ed['lugar']}, {ed['fechas']}", linea),
                               Paragraph(ed["detalle"], base)]))

    h.append(Paragraph("HABILIDADES", titulo))
    h.append(Paragraph(", ".join(HABILIDADES) + ".", base))

    h.append(Paragraph("HERRAMIENTAS", titulo))
    h.append(Paragraph(", ".join(HERRAMIENTAS) + ".", base))

    h.append(Paragraph("IDIOMAS", titulo))
    h.append(Paragraph(IDIOMAS, base))

    h.append(Paragraph("REFERENCIAS", titulo))
    h.append(Paragraph("; ".join(REFERENCIAS) + ".", base))

    doc = SimpleDocTemplate(str(SALIDA), pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                            topMargin=11 * mm, bottomMargin=10 * mm,
                            title=f"CV {NOMBRE}", author=NOMBRE,
                            subject="Currículum vitae", keywords="Diseñador UX/UI, Claude, Claude Code, IA, Figma, design system, identidad de marca, diseño editorial")
    doc.build(h)


if __name__ == "__main__":
    construir()
    print(f"Listo: {SALIDA}")
