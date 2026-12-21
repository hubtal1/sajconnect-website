import { figureHtml } from "./figures.mjs";

const MARKER = /^\[\[grafik:([\w-]+)\]\]$/;

/**
 * Ersetzt einen Absatz "[[grafik:name]]" durch die Grafik in der Sprache des Beitrags.
 * So bleiben die Beiträge reiner Text, den man in /verwaltung/ bearbeiten kann.
 */
export function postFigures() {
  return (tree, file) => {
    const locale = file.path?.match(/\.(de|en|pt-br)\.mdx?$/)?.[1];
    tree.children = tree.children.flatMap((node) => {
      const text = node.type === "paragraph" && node.children.length === 1 && node.children[0].type === "text" ? node.children[0].value.trim() : "";
      const name = text.match(MARKER)?.[1];
      if (!name) return [node];
      const value = figureHtml(name, locale);
      if (value) return [{ type: "html", value }];
      // Tippfehler im Namen: Beitrag ohne Grafik veröffentlichen, statt die ganze Website aufzuhalten.
      console.warn(`[grafik] "${name}" gibt es für ${file.path} nicht, Markierung entfernt`);
      return [];
    });
  };
}
