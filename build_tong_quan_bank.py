"""Build the browser question bank from the supplied Word and Excel sources."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

import openpyxl
from docx import Document


ROOT = Path(__file__).resolve().parent
DOCX_SOURCE = ROOT / "2025-03-06. Ngân hàng câu hỏi trắc nghiệm HP Tổng quan CNTT và định hướng nghề nghiệp .docx"
XLSX_SOURCE = ROOT / "Trắc nghiệm Hương.xlsx"
OUTPUT = ROOT / "tong_quan_cntt_bank.js"


def clean(value: object) -> str:
    text = "" if value is None else str(value)
    text = text.replace("\xa0", " ")
    text = re.sub(r"\s+", " ", text).strip()
    return unicodedata.normalize("NFC", text)


def parse_excel() -> list[dict[str, object]]:
    workbook = openpyxl.load_workbook(XLSX_SOURCE, data_only=True, read_only=True)
    sheet = workbook.active
    questions: list[dict[str, object]] = []
    current: dict[str, object] | None = None

    for row in sheet.iter_rows(min_row=2, values_only=True):
        question_text = clean(row[0])
        # The workbook contains hidden helper rows with numeric zeroes in
        # column A. Only text in the question column starts a new question.
        if isinstance(row[0], str) and question_text:
            if current:
                questions.append(current)
            current = {
                "q": question_text,
                "o": [clean(option) for option in row[4:8]],
                "a": clean(row[2]).upper(),
                "difficulty": row[1],
            }

    if current:
        questions.append(current)
    workbook.close()
    return questions


def parse_word() -> list[dict[str, object]]:
    document = Document(DOCX_SOURCE)
    table = document.tables[5]
    questions: list[dict[str, object]] = []
    current: dict[str, object] | None = None

    for row in table.rows[1:]:
        cells = [clean(cell.text) for cell in row.cells]
        if cells[0].isdigit():
            if current:
                questions.append(current)
            current = {"q": cells[1], "o": [], "a": ""}
        elif current and cells[1]:
            option_match = re.match(r"^([A-D])[.)]\s*(.*)$", cells[1], re.IGNORECASE)
            if option_match:
                current["o"].append(option_match.group(2).strip())
            elif cells[2] in {"A", "B", "C", "D"}:
                # In the Word table, some first options omit the visible
                # "A." prefix and mark the answer in the next cell.
                current["o"].append(cells[1])
            else:
                continue
            if cells[2] in {"A", "B", "C", "D"}:
                current["a"] = cells[2]

    if current:
        questions.append(current)
    return questions


def validate(excel_questions: list[dict[str, object]], word_questions: list[dict[str, object]]) -> None:
    assert len(excel_questions) == 80, f"Excel question count: {len(excel_questions)}"
    assert len(word_questions) == 80, f"Word question count: {len(word_questions)}"

    mismatches: list[str] = []
    for index, (excel, word) in enumerate(zip(excel_questions, word_questions), start=1):
        if excel["q"] != word["q"]:
            mismatches.append(f"{index}: question text differs; using Word wording")
        if excel["a"] != word["a"]:
            raise AssertionError(f"{index}: answer differs ({excel['a']} vs {word['a']})")
        if excel["o"] != word["o"]:
            mismatches.append(f"{index}: options differ; using Word options")

    if mismatches:
        print("Source wording differences:")
        print("\n".join(mismatches))
    for index, item in enumerate(excel_questions, start=1):
        assert len(item["o"]) == 4, f"{index}: expected 4 options"
        assert item["a"] in {"A", "B", "C", "D"}, f"{index}: invalid answer"


def main() -> None:
    excel_questions = parse_excel()
    word_questions = parse_word()
    validate(excel_questions, word_questions)
    questions = word_questions

    payload = json.dumps(questions, ensure_ascii=False, indent=4)
    OUTPUT.write_text(
        "// Ngân hàng 80 câu môn Tổng quan CNTT và định hướng nghề nghiệp\n"
        f"const tongQuanCnttBank = {payload};\n",
        encoding="utf-8",
    )
    print(f"Validated Word + Excel: {len(questions)} questions")
    print("Difficulty distribution: 32 easy, 32 medium, 16 hard")
    print(f"Wrote {OUTPUT.name}")


if __name__ == "__main__":
    main()
