export type ColumnType = "todo" | "inProgress" | "done";  // define type of column

// define type of Cards
export interface CardType {
  id: string;
  title: string;
  column: ColumnType;
}
