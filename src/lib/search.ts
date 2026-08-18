import type { UnitContent } from "@/data/unit1";

export interface SearchResult {
  topicId: string;
  unitId: number;
  topicNumber: number;
  title: string;
  definition: string;
  matchType: "title" | "definition" | "content" | "formula";
  matchText: string;
}

function flattenText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
}

export function buildSearchIndex(units: UnitContent[]): SearchResult[] {
  const index: SearchResult[] = [];

  for (const unit of units) {
    for (const topic of unit.topics) {
      index.push({
        topicId: topic.id,
        unitId: unit.number,
        topicNumber: topic.topicNumber,
        title: topic.title,
        definition: topic.definition,
        matchType: "title",
        matchText: topic.title,
      });

      if (topic.definition) {
        index.push({
          topicId: topic.id,
          unitId: unit.number,
          topicNumber: topic.topicNumber,
          title: topic.title,
          definition: topic.definition,
          matchType: "definition",
          matchText: topic.definition,
        });
      }

      if (topic.sections) {
        for (const section of topic.sections) {
          if (section.content) {
            const contentText = Array.isArray(section.content)
              ? section.content.join(" ")
              : section.content;
            index.push({
              topicId: topic.id,
              unitId: unit.number,
              topicNumber: topic.topicNumber,
              title: topic.title,
              definition: topic.definition,
              matchType: "content",
              matchText: contentText,
            });
          }

          if (section.title) {
            index.push({
              topicId: topic.id,
              unitId: unit.number,
              topicNumber: topic.topicNumber,
              title: topic.title,
              definition: topic.definition,
              matchType: "content",
              matchText: section.title,
            });
          }
        }
      }

      if (topic.formula) {
        const formulaVars = topic.formula.variables
          .map((v) => `${v.symbol}: ${v.meaning}`)
          .join(", ");
        index.push({
          topicId: topic.id,
          unitId: unit.number,
          topicNumber: topic.topicNumber,
          title: topic.title,
          definition: topic.definition,
          matchType: "formula",
          matchText: `${topic.formula.latex} ${formulaVars}`,
        });
      }
    }
  }

  return index;
}

export function search(
  query: string,
  index: SearchResult[]
): SearchResult[] {
  if (!query.trim()) return [];

  const terms = flattenText(query).split(/\s+/).filter(Boolean);

  const scored = index.map((entry) => {
    const haystack = flattenText(
      `${entry.title} ${entry.definition} ${entry.matchText}`
    );
    let score = 0;

    for (const term of terms) {
      if (haystack.includes(term)) {
        score += 1;
        if (
          entry.matchType === "title" &&
          flattenText(entry.title).includes(term)
        ) {
          score += 4;
        }
        if (entry.matchType === "definition") {
          score += 2;
        }
      }
    }

    return { entry, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((s) => s.entry);
}
