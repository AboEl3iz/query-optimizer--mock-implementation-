import type { PhysicalNode } from "../physical/operators";

export function explain(node: any, indent = 0) {
  if (!node) return;

  const pad = " ".repeat(indent);
  console.log(pad + node.constructor.name);

  // Scan
  if (node.table) {
    console.log(pad + "  table: " + node.table);
    return;
  }

  // Filter
  if (node.child) {
    console.log(pad + "  predicate: " + node.predicate);
    explain(node.child, indent + 2);
    return;
  }

  // Join
  if (node.left && node.right) {
    explain(node.left, indent + 2);
    explain(node.right, indent + 2);
    return;
  }
}

