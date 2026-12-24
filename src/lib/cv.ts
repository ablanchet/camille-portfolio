const headings = new Set([
  "Expérience",
  "Experience",
  "Formation",
  "Compétences",
  "Qualités",
  "Informatique",
  "Langues",
  "Publications",
]);

export interface CvSection {
  title: string;
  entries: { role: string; details: string[] }[];
  lines: string[];
}

export function groupCv(lines: string[]): CvSection[] {
  const sections: CvSection[] = [];
  let current: CvSection | null = null;

  for (const line of lines) {
    if (headings.has(line)) {
      current = { title: line, entries: [], lines: [] };
      sections.push(current);
      continue;
    }
    if (!current) continue;
    if (/^\d{4}\s*-/.test(line)) {
      current.entries.push({ role: line, details: [] });
    } else if (current.entries.length > 0 && current.title !== "Formation") {
      current.entries[current.entries.length - 1].details.push(line);
    } else if (current.title === "Formation" && current.entries.length > 0 && !/^\d{4}/.test(line)) {
      current.entries[current.entries.length - 1].details.push(line);
    } else {
      current.lines.push(line);
    }
  }
  return sections;
}
