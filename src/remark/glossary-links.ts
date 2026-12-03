/**
 * Links every occurrence of a glossary term in the docs to its entry on the glossary page.
 *
 * Occurrences in headings, existing links and code are left alone, and so is a term
 * inside its own glossary entry.
 */

type Node = {
  type: string;
  value?: string;
  depth?: number;
  url?: string;
  data?: Record<string, unknown>;
  children?: Node[];
};

type Term = { id: string; pattern: string };

const GLOSSARY_PATH = "/glossary";

/* Patterns are matched case-insensitively on word boundaries. */
const terms: Term[] = [
  { id: "accidental-communication", pattern: "accidental communication" },
  { id: "anti-anchoring", pattern: "anti-anchoring" },
  { id: "autonomy-dial", pattern: "autonomy dials?" },
  { id: "backpressure", pattern: "backpressure" },
  /* "Charted Coding" is the name of the method, not the term. */
  { id: "chart", pattern: "chart(?:s|ed|ing)?(?! coding)" },
  { id: "chorus-programming", pattern: "chorus programming" },
  { id: "context-distance-tax", pattern: "context[- ]distance tax" },
  /* "Of course" is an idiom, not the crew's course. */
  { id: "course", pattern: "(?<!\\bof )courses?" },
  { id: "crew", pattern: "crews?" },
  { id: "design-doc", pattern: "design docs?" },
  { id: "deterministic-oracle", pattern: "deterministic oracles?" },
  { id: "drift", pattern: "drift(?:s|ed|ing)?" },
  { id: "green", pattern: "green" },
  { id: "navigate", pattern: "navigat(?:e|es|ed|ing)" },
  { id: "red", pattern: "red" },
  { id: "review-fatigue", pattern: "review fatigue" },
  { id: "scaffold", pattern: "scaffold(?:s|ed|ing)?" },
  { id: "solo-silo", pattern: "solo-silos?" },
  { id: "steer", pattern: "steer(?:s|ed|ing)?" },
  { id: "stop-threshold", pattern: "stop thresholds?" },
  { id: "vibe-island", pattern: "vibe islands?" },
  { id: "waypoint", pattern: "waypoints?" },
  { id: "wiprecation", pattern: "wiprecat(?:ion|ed|e|es|ing)" },
];

/* Longest patterns first, so "design doc" wins over shorter overlapping terms. */
const orderedTerms = [...terms].sort((a, b) => b.pattern.length - a.pattern.length);
const termsRegex = new RegExp(
  orderedTerms.map(({ pattern }) => `\\b(${pattern})\\b`).join("|"),
  "gi",
);

const skippedTypes = new Set([
  "heading",
  "link",
  "linkReference",
  "definition",
  "code",
  "inlineCode",
  "html",
  "mdxjsEsm",
  "mdxFlowExpression",
  "mdxTextExpression",
  "yaml",
]);

export default function glossaryLinks() {
  return (tree: Node, file: { path?: string }) => {
    const isGlossary = /[\\/]docs[\\/](?:\d+-)?glossary\.mdx?$/.test(file.path ?? "");
    let currentEntryId: string | undefined;

    const linkTerms = (value: string): Node[] => {
      const nodes: Node[] = [];
      let lastIndex = 0;
      for (const match of value.matchAll(termsRegex)) {
        const termIndex = match.slice(1).findIndex((group) => group !== undefined);
        const { id } = orderedTerms[termIndex];
        if (id === currentEntryId) {
          continue;
        }
        if (match.index > lastIndex) {
          nodes.push({ type: "text", value: value.slice(lastIndex, match.index) });
        }
        nodes.push({
          type: "link",
          url: isGlossary ? `#${id}` : `${GLOSSARY_PATH}#${id}`,
          data: { hProperties: { className: "glossary-link" } },
          children: [{ type: "text", value: match[0] }],
        });
        lastIndex = match.index + match[0].length;
      }
      if (nodes.length === 0) {
        return [];
      }
      if (lastIndex < value.length) {
        nodes.push({ type: "text", value: value.slice(lastIndex) });
      }
      return nodes;
    };

    const visit = (node: Node) => {
      if (!node.children) {
        return;
      }
      node.children = node.children.flatMap((child) => {
        if (isGlossary && node.type === "root" && child.type === "heading" && child.depth === 2) {
          currentEntryId = slugify(toText(child));
        }
        if (skippedTypes.has(child.type)) {
          return [child];
        }
        if (child.type === "text" && child.value) {
          const linked = linkTerms(child.value);
          return linked.length > 0 ? linked : [child];
        }
        visit(child);
        return [child];
      });
    };

    visit(tree);
  };
}

function toText(node: Node): string {
  return node.value ?? (node.children ?? []).map(toText).join("");
}

function slugify(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, "-");
}
