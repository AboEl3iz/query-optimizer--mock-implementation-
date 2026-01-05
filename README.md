# Query Optimizer and Planner

A TypeScript project that implements a query optimization and planning system with logical and physical operators, cost analysis, and execution planning.

## Project Structure

- **src/index.ts** - Main entry point
- **src/examples/** - Example implementations and usage demonstrations
  - `simple-join.ts` - Simple join operation example
- **src/logical/** - Logical query operators
  - `index.ts` - Exports logical operators
  - `operators.ts` - Logical operator definitions (Scan, Join, Filter)
- **src/physical/** - Physical execution operators
  - `index.ts` - Exports physical operators
  - `operators.ts` - Physical operator implementations (SeqScan, IndexScan, HashJoin, NestedLoopJoin, Filter)
- **src/optimizer/** - Query optimization engine
  - `index.ts` - Optimizer exports
  - `rules.ts` - Optimization rules
  - `cost.ts` - Cost estimation logic for different query plans
  - `statistics.ts` - Table and column statistics
- **src/planner/** - Query planning and execution
  - `planner.ts` - Main query planner that converts logical to physical plans
  - `explain.ts` - Query execution explanation utilities

## Key Concepts

### Logical Operators
Represent the abstract query structure without implementation details:
- **LogicalScan** - Table scan operation
- **LogicalJoin** - Join operation between relations
- **LogicalFilter** - Filtering/WHERE clause operation

### Physical Operators
Concrete implementations for query execution:
- **SeqScan** - Full table scan
- **IndexScan** - Index-based table scan
- **HashJoin** - Hash join algorithm
- **NestedLoopJoin** - Nested loop join algorithm
- **Filter** - Apply filter predicates

### Query Planning
The planner converts logical query trees to optimized physical execution plans:
1. Analyzes the logical query tree
2. Checks for available indexes
3. Compares costs of different physical implementations
4. Returns the optimal execution plan

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

3. Check `src/examples/simple-join.ts` for usage examples.

## Features

- Logical query operator definitions
- Physical operator implementations for query execution
- Cost-based query optimization using statistics
- Intelligent query planning with index utilization
- Join algorithm selection based on cost estimation
- EXPLAIN functionality for query analysis
- Support for indexed and sequential table scans

## Development

This project is built with TypeScript. Use the provided npm scripts for building and testing the query optimizer.
