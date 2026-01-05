import {
  LogicalScan,
  LogicalJoin
} from "../logical/operators";

import { Planner } from "../planner/planner";
import { explain } from "../planner/explain";

const logicalPlan =
  new LogicalJoin(
    new LogicalScan("orders"),
    new LogicalJoin(
      new LogicalScan("users"),
      new LogicalScan("payments"),
      "users.id = payments.user_id"
    ),
    "orders.user_id = users.id"
  );

const planner = new Planner();
const executionPlan = planner.plan(logicalPlan);

explain(executionPlan);
