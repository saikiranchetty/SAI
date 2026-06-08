import argparse
import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path


class MarkdownConverter(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.pre = False

    def handle_starttag(self, tag, attrs):
        if tag == "h4":
            self.parts.append("\n\n## ")
        elif tag == "p":
            self.parts.append("\n\n")
        elif tag == "li":
            self.parts.append("\n- ")
        elif tag == "pre":
            self.parts.append("\n\n```")
            self.pre = True
        elif tag == "br":
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag == "pre":
            self.parts.append("\n```\n\n")
            self.pre = False
        elif tag == "h4":
            self.parts.append("\n")
        elif tag == "p":
            self.parts.append("\n")
        elif tag == "li":
            self.parts.append("\n")

    def handle_data(self, data):
        self.parts.append(data)

    def get_text(self):
        text = "".join(self.parts)
        text = html.unescape(text)
        text = re.sub(r"\n{3,}", "\n\n", text)
        return text.strip() + "\n"


class PlainTextConverter(MarkdownConverter):
    def handle_starttag(self, tag, attrs):
        if tag == "h4":
            self.parts.append("\n\n")
        elif tag == "p":
            self.parts.append("\n\n")
        elif tag == "li":
            self.parts.append("\n- ")
        elif tag == "pre":
            self.parts.append("\n\n")
            self.pre = True
        elif tag == "br":
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag == "pre":
            self.parts.append("\n\n")
            self.pre = False
        elif tag in {"h4", "p", "li"}:
            self.parts.append("\n")


def convert_html(body: str, style: str) -> str:
    if style == "markdown":
        parser = MarkdownConverter()
    else:
        parser = PlainTextConverter()

    parser.feed(body)
    return parser.get_text()


def item_to_text(item: dict, style: str) -> str:
    title = item.get("placeHolder") or item.get("id")
    out = [f"## {title}\n"]

    if item.get("id"):
        out.append(f"ID: {item['id']}\n\n")

    for block in item.get("questionContent", []):
        body = block.get("body", "")
        out.append(convert_html(body, style))
        out.append("\n")

    return "".join(out).strip() + "\n\n"


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Convert COREJAVA.JSON question HTML into plain text or Markdown."
    )
    parser.add_argument(
        "input",
        nargs="?",
        default="COREJAVA.JSON",
        help="Input JSON file path (default: COREJAVA.JSON)",
    )
    parser.add_argument(
        "-o",
        "--output",
        default="COREJAVA.md",
        help="Output file path (default: COREJAVA.md)",
    )
    parser.add_argument(
        "-f",
        "--format",
        choices=["markdown", "plain"],
        default="markdown",
        help="Output style: markdown or plain text",
    )
    args = parser.parse_args()

    input_path = Path(args.input)
    output_path = Path(args.output)

    if not input_path.exists():
        raise FileNotFoundError(f"Input file not found: {input_path}")

    data = load_json(input_path)
    parts = [item_to_text(item, args.format) for item in data]

    output_path.write_text("\n".join(parts).strip() + "\n", encoding="utf-8")
    print(f"Converted {input_path} → {output_path} ({args.format})")


if __name__ == "__main__":
    main()
