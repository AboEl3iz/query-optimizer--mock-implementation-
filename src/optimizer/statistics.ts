export interface TableStats {
  rows: number;
}

export const stats: Record<string, TableStats> = {
  users: { rows: 1_000_000 },
  orders: { rows: 10_000_000 },
  payments: { rows: 10_000_000 },
};
