export type PhysicalNode =
  | SeqScan
  | IndexScan
  | HashJoin
  | NestedLoopJoin
  | Filter;

export class SeqScan {
  constructor(public table: string) {}
}

export class IndexScan {
  constructor(
    public table: string,
    public index: string,
    public predicate: string
  ) {}
}

export class HashJoin {
  constructor(
    public left: PhysicalNode,
    public right: PhysicalNode
  ) {}
}

export class NestedLoopJoin {
  constructor(
    public left: PhysicalNode,
    public right: PhysicalNode
  ) {}
}

export class Filter {
  constructor(
    public child: PhysicalNode,
    public predicate: string
  ) {}
}
