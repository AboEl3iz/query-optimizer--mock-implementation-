export type LogicalNode =
  | LogicalScan
  | LogicalFilter
  | LogicalJoin
  | LogicalProject;

export class LogicalScan {
  constructor(public table: string) {}
}

export class LogicalFilter {
  constructor(
    public input: LogicalNode,
    public predicate: string
  ) {}
}

export class LogicalIndexScan {
  constructor(
    public table: string,
    public index: string,
    public predicate: string
  ) {}
}
export class LogicalJoin {
  constructor(
    public left: LogicalNode,
    public right: LogicalNode,
    public condition: string
  ) {}
}

export class LogicalProject {
  constructor(
    public input: LogicalNode,
    public columns: string[]
  ) {}
}
