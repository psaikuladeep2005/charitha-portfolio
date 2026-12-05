"""
Generates public/Parlapalli_Charitha_Resume.pdf
Run from the project root after editing details:
    python3 scripts/generate_resume.py
Requires: pip install reportlab
"""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "public" / "Parlapalli_Charitha_Resume.pdf"

INK = HexColor("#0F172A")
MUTED = HexColor("#475569")
ACCENT = HexColor("#6D28D9")
RULE = HexColor("#E2E8F0")

styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=23, textColor=INK),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED),
    "section": ParagraphStyle(
        "section", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=ACCENT, spaceBefore=7, spaceAfter=3
    ),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9, leading=12.6, textColor=INK),
    "bullet": ParagraphStyle(
        "bullet", fontName="Helvetica", fontSize=9, leading=12.6, textColor=INK, leftIndent=10, bulletIndent=2, spaceAfter=1.5
    ),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=9.6, leading=12.5, textColor=INK),
    "meta": ParagraphStyle("meta", fontName="Helvetica-Oblique", fontSize=8.8, leading=12, textColor=MUTED),
    "right": ParagraphStyle("right", fontName="Helvetica-Bold", fontSize=9, leading=12.5, textColor=INK, alignment=2),
    "right_meta": ParagraphStyle("right_meta", fontName="Helvetica", fontSize=8.6, leading=12, textColor=MUTED, alignment=2),
}


def section(title: str):
    return [
        Spacer(1, 3),
        Paragraph(title.upper(), styles["section"]),
        HRFlowable(width="100%", thickness=0.7, color=RULE, spaceAfter=4),
    ]


def two_col(left_top, left_bottom, right_top, right_bottom, split=(0.7, 0.3)):
    width = A4[0] - 34 * mm
    t = Table(
        [
            [Paragraph(left_top, styles["title"]), Paragraph(right_top, styles["right"])],
            [Paragraph(left_bottom, styles["meta"]), Paragraph(right_bottom, styles["right_meta"])],
        ],
        colWidths=[width * split[0], width * split[1]],
    )
    t.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ]
        )
    )
    return t


def bullet(text: str):
    return Paragraph(text, styles["bullet"], bulletText="•")


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=17 * mm,
        rightMargin=17 * mm,
        topMargin=14 * mm,
        bottomMargin=14 * mm,
        title="Parlapalli Charitha — Resume",
        author="Parlapalli Charitha",
        subject="Information Science and Engineering | Full-Stack & AI Web Development",
    )

    story = [
        Paragraph("Parlapalli Charitha", styles["name"]),
        Spacer(1, 2),
        Paragraph(
            '+91 8309741002 &nbsp;|&nbsp; '
            '<link href="mailto:1rn23is147charitha@gmail.com" color="#475569">1rn23is147charitha@gmail.com</link> &nbsp;|&nbsp; '
            '<link href="https://www.linkedin.com/in/parlapalli-charitha-8a0b7b310" color="#6D28D9">linkedin.com/in/parlapalli-charitha-8a0b7b310</link>'
            "<br/>Bengaluru, Karnataka, India",
            styles["contact"],
        ),
    ]

    story += section("Summary")
    story.append(
        Paragraph(
            "Final-year Information Science and Engineering student with a strong foundation in web development and "
            "programming. Skilled in HTML, CSS, JavaScript, React.js, Python, and SQL, with hands-on experience building "
            "responsive web applications and AI-integrated projects. Familiar with backend development, database management, "
            "and SDLC concepts. Passionate about developing user-friendly, scalable web applications while continuously "
            "improving full-stack development skills.",
            styles["body"],
        )
    )

    story += section("Technical Skills")
    skills_rows = [
        ("Programming Languages", "Python, JavaScript, SQL"),
        ("Frontend", "HTML, CSS, CSS Flexbox, Bootstrap, React.js (Basic)"),
        ("Backend", "Node.js (Basic), Express.js"),
        ("Databases", "MySQL, SQLite"),
        ("Concepts", "Responsive Web Design, Role-Based Access Control, Database Management, SDLC"),
    ]
    for label, val in skills_rows:
        story.append(Paragraph(f"<b>{label}:</b> {val}", styles["body"]))
        story.append(Spacer(1, 1.2))

    story += section("Projects")
    story.append(
        two_col(
            "PRISM — Performance Review Intelligence System for Managing Faculty Appraisals",
            "React.js, Node.js, Express.js, SQLite",
            "Full-Stack / AI",
            "",
            split=(0.76, 0.24),
        )
    )
    for b in [
        "Developed an AI-powered system to automate UGC-PBAS faculty appraisal and evaluation.",
        "Implemented automated document analysis, rule-based scoring, and AI-generated personalized feedback.",
        "Designed role-based dashboards and approval workflows for Faculty, HOD, Dean, and Principal.",
    ]:
        story.append(bullet(b))
    story.append(Spacer(1, 5))
    story.append(
        two_col(
            "Sunrise Avenue — Flat Booking Website",
            "HTML, CSS, JavaScript, CSS Flexbox, Bootstrap",
            "Frontend Web",
            "",
            split=(0.76, 0.24),
        )
    )
    for b in [
        "Developed a responsive flat booking website allowing users to browse and explore 2BHK, 3BHK, and 4BHK residential properties.",
        "Implemented JavaScript-based dynamic navigation and section management to improve user interaction.",
        "Designed responsive layouts using Bootstrap, CSS Flexbox, and responsive web design principles.",
    ]:
        story.append(bullet(b))

    story += section("Education")
    edu = [
        (
            "RNS Institute of Technology — B.E. in Information Science and Engineering",
            "Bengaluru, Karnataka",
            "2023 – 2027",
            "CGPA: 9.08 / 10",
        ),
        (
            "SR College for Girls — Class XII, BIEAP (MPC)",
            "Anantapur, Andhra Pradesh",
            "2023",
            "93%",
        ),
        (
            "Jawahar Navodaya Vidyalaya — Class X, CBSE",
            "Kadapa, Andhra Pradesh",
            "2021",
            "89%",
        ),
    ]
    for idx, (lt, lb, rt, rb) in enumerate(edu):
        story.append(two_col(lt, lb, rt, rb))
        if idx < len(edu) - 1:
            story.append(Spacer(1, 3))

    story += section("Certifications")
    certs = [
        (
            "Programming Foundations with Python",
            "Python",
            "Strengthened Python fundamentals covering variables, control statements, functions, and problem solving.",
        ),
        (
            "Building Responsive Websites",
            "HTML, CSS, Bootstrap",
            "Built practical experience creating responsive, grid-based web designs using Bootstrap and CSS Flexbox.",
        ),
        (
            "Introduction to Databases",
            "MySQL",
            "Learned database fundamentals and techniques for storing, retrieving, and managing structured data efficiently.",
        ),
    ]
    for title, key, desc in certs:
        story.append(Paragraph(f"<b>{title}</b> &nbsp;<font color='#6D28D9'>[{key}]</font>", styles["body"]))
        story.append(bullet(desc))

    doc.build(story)
    print(f"Generated: {OUTPUT} ({OUTPUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    build()
