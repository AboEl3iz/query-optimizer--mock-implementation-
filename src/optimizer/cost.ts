import { stats } from "./statistics";
import {
  SeqScan,
  IndexScan,
  HashJoin,
  NestedLoopJoin,
  type PhysicalNode
} from "../physical/operators";

export function cost(node: PhysicalNode): number {
  if (node instanceof SeqScan) {
    return stats[node.table]!.rows;
  }

  if (node instanceof IndexScan) {
    return stats[node.table]!.rows * 0.2;
  }

  if (node instanceof HashJoin) {
    return cost(node.left) + cost(node.right);
  }

  if (node instanceof NestedLoopJoin) {
    return cost(node.left) * cost(node.right);
  }

  return Infinity;
}
