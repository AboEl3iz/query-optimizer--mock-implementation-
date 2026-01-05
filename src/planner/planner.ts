import {
  LogicalScan,
  LogicalJoin,
  type LogicalNode,
  LogicalFilter
} from "../logical/operators";

import {
  SeqScan,
  HashJoin,
  NestedLoopJoin,
  type PhysicalNode,
  Filter,
  IndexScan
} from "../physical/operators";

import { cost } from "../optimizer/cost";

const indexes: Record<string, string[]> = {
  users: ["country"],
  orders: ["user_id"]
};


export class Planner {

  plan(node: LogicalNode): PhysicalNode {
    if (node instanceof LogicalFilter &&
        node.input instanceof LogicalScan) {

      const table = node.input.table;
      const column = node.predicate.split("=")[0].trim();

      if (indexes[table]?.includes(column)) {
        return new IndexScan(table, column, node.predicate);
      }
    }

    if (node instanceof LogicalScan) {
      return new SeqScan(node.table);
    }

    if (node instanceof LogicalJoin) {
      const left = this.plan(node.left);
      const right = this.plan(node.right);

      const hashJoin = new HashJoin(left, right);
      const nestedLoop = new NestedLoopJoin(left, right);

      return cost(hashJoin) < cost(nestedLoop)
        ? hashJoin
        : nestedLoop;
    }

     if (node instanceof LogicalFilter) {
      const child = this.plan(node.input);
      return new Filter(child, node.predicate);
    }

    throw new Error("Unsupported logical node");
  }
}
