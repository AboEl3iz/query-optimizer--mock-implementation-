import {
  LogicalFilter,
  LogicalJoin,
  type LogicalNode
} from "../logical/operators";

/**
 * Simple rule-based optimizer
 * Predicate Pushdown (demo only)
 */
export function applyRules(node: LogicalNode): LogicalNode {
  if (node instanceof LogicalFilter &&
      node.input instanceof LogicalJoin) {

    return new LogicalJoin(
      new LogicalFilter(node.input.left, node.predicate),
      node.input.right,
      node.input.condition
    );
  }

  return node;
}
