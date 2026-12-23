/**
 * A Markdown table with an empty top-left cell is a comparison grid: the first
 * column names each row. Markdown can't say that, so every row label comes out
 * as a plain <td> and a screen reader reads "15 minutes" with no idea it is the
 * lifetime of an access token.
 *
 * For those tables only, the first cell of each body row becomes
 * <th scope="row">, and the empty corner becomes a <td>, since an empty header
 * announces nothing.
 */

const elements = (node, tag) =>
  (node.children ?? []).filter((c) => c.type === "element" && c.tagName === tag);

const textOf = (node) =>
  node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");

function markRowHeaders(table) {
  const head = elements(table, "thead")[0];
  const firstRow = head && elements(head, "tr")[0];
  const corner = firstRow && elements(firstRow, "th")[0];
  if (!corner || textOf(corner).trim() !== "") return;

  corner.tagName = "td";
  for (const body of elements(table, "tbody")) {
    for (const row of elements(body, "tr")) {
      const cell = elements(row, "td")[0];
      if (!cell) continue;
      cell.tagName = "th";
      cell.properties = { ...cell.properties, scope: "row" };
    }
  }
}

export function rehypeTableRowHeaders() {
  const walk = (node) => {
    if (node.type === "element" && node.tagName === "table") markRowHeaders(node);
    for (const child of node.children ?? []) walk(child);
  };
  return (tree) => walk(tree);
}
