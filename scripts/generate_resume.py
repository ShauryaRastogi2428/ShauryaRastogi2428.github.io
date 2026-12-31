"""Generate a clean, ATS-friendly single-page PDF resume for Shaurya Rastogi."""

from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


OUTPUT_PATH = Path(__file__).resolve().parent.parent / "assets" / "Shaurya_Rastogi_Resume.pdf"


def build_resume() -> None:
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT_PATH),
        pagesize=letter,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.45 * inch,
        bottomMargin=0.42 * inch,
        title="Shaurya Rastogi - Resume",
        author="Shaurya Rastogi",
    )

    styles = getSampleStyleSheet()
    accent = colors.HexColor("#0f172a")
    muted = colors.HexColor("#334155")
    link_blue = colors.HexColor("#0369a1")

    name_style = ParagraphStyle(
        "Name",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=17,
        leading=20,
        alignment=1,
        textColor=accent,
        spaceAfter=3,
    )
    contact_style = ParagraphStyle(
        "Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9,
        leading=12,
        alignment=1,
        textColor=muted,
        spaceAfter=8,
    )
    section_style = ParagraphStyle(
        "Section",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10.5,
        leading=13,
        textColor=accent,
        spaceBefore=7,
        spaceAfter=2,
    )
    item_bold = ParagraphStyle(
        "ItemBold",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.3,
        leading=12,
        textColor=accent,
    )
    item_right = ParagraphStyle(
        "ItemRight",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.8,
        leading=11.5,
        alignment=2,
        textColor=muted,
    )
    item_italic = ParagraphStyle(
        "ItemItalic",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.8,
        leading=11.5,
        textColor=muted,
    )
    item_italic_right = ParagraphStyle(
        "ItemItalicRight",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.6,
        leading=11.5,
        alignment=2,
        textColor=muted,
    )
    bullet_style = ParagraphStyle(
        "Bullet",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.8,
        leading=11.8,
        leftIndent=12,
        firstLineIndent=-8,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=1.5,
    )
    body_style = ParagraphStyle(
        "Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.8,
        leading=11.8,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=2,
    )

    def add_section(title: str) -> list:
        return [
            Paragraph(title, section_style),
            HRFlowable(width="100%", thickness=0.75, color=colors.HexColor("#64748b"), spaceBefore=0, spaceAfter=4),
        ]

    def two_col_row(
        left_text: str,
        right_text: str,
        left_style=item_bold,
        right_style=item_right,
        left_width: float = 5.15,
        right_width: float = 2.25,
    ) -> Table:
        tbl = Table(
            [[Paragraph(left_text, left_style), Paragraph(right_text, right_style)]],
            colWidths=[left_width * inch, right_width * inch],
        )
        tbl.setStyle(
            TableStyle(
                [
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 1),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ]
            )
        )
        return tbl

    story = []
    story.append(Paragraph("Shaurya Rastogi", name_style))
    story.append(
        Paragraph(
            '+91-9837108732 &nbsp;|&nbsp; <a href="mailto:shaurya.2428cseaiml2@kiet.edu" color="#0369a1">shaurya.2428cseaiml2@kiet.edu</a> &nbsp;|&nbsp; <a href="https://github.com/ShauryaRastogi2428" color="#0369a1">GitHub</a> &nbsp;|&nbsp; <a href="https://leetcode.com/u/shaurya2428/" color="#0369a1">LeetCode</a> &nbsp;|&nbsp; <a href="https://codeforces.com/profile/shaurya_2428" color="#0369a1">Codeforces</a>',
            contact_style,
        )
    )

    # Education
    story.extend(add_section("Education"))
    story.append(two_col_row("KIET Group of Institutions (Deemed to be University)", "Ghaziabad, UP"))
    story.append(two_col_row("B.Tech in CSE (AI &amp; ML); CGPA: 8.7/10", "2024 – 2028", item_italic, item_italic_right))
    story.append(Spacer(1, 2))
    story.append(two_col_row("Rishabh Academy", ""))
    story.append(Paragraph("<i>Class XII – 89% &nbsp;—&nbsp; Class X – 93.2%</i>", item_italic))

    # Experience
    story.extend(add_section("Experience"))
    story.append(two_col_row("Thiranex Technologies", "Remote"))
    story.append(two_col_row("Data Science Intern", "May 2026 – June 2026", item_italic, item_italic_right))
    story.append(Paragraph("• Collected, cleaned, and preprocessed datasets using Python, Pandas, and NumPy; performed EDA and built ML models using Scikit-learn.", bullet_style))
    story.append(Paragraph("• Created visualizations using Matplotlib and Seaborn to communicate data-driven insights.", bullet_style))
    story.append(Spacer(1, 2))
    story.append(two_col_row("InAmigos Foundation", "Remote"))
    story.append(two_col_row("Data Analyst Intern", "July 2026 – August 2026", item_italic, item_italic_right))
    story.append(Paragraph("• Analyzed datasets using Python, SQL, and Excel to extract business insights and perform data transformation.", bullet_style))
    story.append(Paragraph("• Created interactive dashboards and reports using Tableau and Power BI for business analytics tasks.", bullet_style))

    # Projects
    story.extend(add_section("Projects"))
    story.append(two_col_row("Digital Face Attendance System", "Python, OpenCV, Face Recognition, SQLite", item_bold, item_italic_right, 4.1, 3.3))
    story.append(Paragraph("• Built a real-time facial recognition attendance system using OpenCV, automating manual attendance and storing records using SQLite.", bullet_style))
    story.append(Paragraph("• Captured and recognized 50 unique faces in real-time and generated attendance trend graphs for tracking.", bullet_style))

    story.append(two_col_row("AI Resume Analyzer", "Python, NLP, Machine Learning", item_bold, item_italic_right, 4.1, 3.3))
    story.append(Paragraph("• Developed an AI-powered tool to parse resumes and evaluate them against job descriptions using NLP techniques.", bullet_style))
    story.append(Paragraph("• Provided feedback on keyword matching, formatting, and ATS compatibility to improve candidate shortlisting.", bullet_style))

    story.append(two_col_row("Movie Recommendation System", "Python, Machine Learning, Pandas, Scikit-learn", item_bold, item_italic_right, 4.1, 3.3))
    story.append(Paragraph("• Built a recommendation engine using content-based and collaborative filtering to suggest movies based on user preferences.", bullet_style))
    story.append(Paragraph("• Applied cosine similarity and vectorization on movie metadata to generate personalized recommendations.", bullet_style))

    # Virtual Experience
    story.extend(add_section("Virtual Experience"))
    story.append(two_col_row("<b>Deloitte Australia</b> – Forage – Data Analytics Job Simulation", "2026", body_style, item_right))
    story.append(two_col_row("<b>JPMorgan Chase &amp; Co.</b> – Forage – Quantitative Research Job Simulation", "2025", body_style, item_right))
    story.append(two_col_row("<b>Tata Group</b> – Forage – Data Visualisation Job Simulation", "2026", body_style, item_right))

    # Technical Skills
    story.extend(add_section("Technical Skills"))
    skills_rows = [
        ["Languages &amp; CS:", "Python, C++, SQL, Data Structures &amp; Algorithms (DSA)"],
        ["GenAI &amp; Agentic AI:", "LLMs, LangChain, LangGraph, RAG, Agentic AI"],
        ["Machine Learning / AI:", "Machine Learning, Deep Learning, OpenCV, NLP, Scikit-learn"],
        ["Data &amp; Visualization:", "Pandas, NumPy, Power BI, Tableau, Matplotlib, Seaborn, Excel"],
        ["Tools &amp; Databases:", "GitHub, Google Colab, VS Code, MongoDB, SQLite"],
    ]
    skills_table = Table(
        [[Paragraph(f"<b>{k}</b>", body_style), Paragraph(v, body_style)] for k, v in skills_rows],
        colWidths=[1.65 * inch, 5.75 * inch],
    )
    skills_table.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(skills_table)

    # Certifications
    story.extend(add_section("Certifications"))
    certs_table = Table(
        [
            [
                Paragraph("• AWS Certified Machine Learning Engineer – Associate", body_style),
                Paragraph("• AWS Certified Cloud Practitioner", body_style),
            ],
            [
                Paragraph("• Cisco – Introduction to Data Science", body_style),
                Paragraph("• AI For Everyone – DeepLearning.AI", body_style),
            ],
        ],
        colWidths=[3.9 * inch, 3.5 * inch],
    )
    certs_table.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5),
            ]
        )
    )
    story.append(certs_table)

    # Achievements
    story.extend(add_section("Achievements"))
    story.append(Paragraph("• Solved 500 problems on LeetCode and 500 problems on Codeforces; achieved Pupil rank on Codeforces.", bullet_style))

    doc.build(story)
    print(f"Generated resume PDF at: {OUTPUT_PATH}")


if __name__ == "__main__":
    build_resume()
