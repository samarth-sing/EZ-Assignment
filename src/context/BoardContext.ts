import { createContext } from "react";
import type { CardType, ColumnType } from "../types";

export interface BoardContextType {
  cards: CardType[];
  addCard: (column: ColumnType) => void;
  deleteCard: (id: string) => void;
  updateCard: (id: string, title: string) => void;
  moveCard: (activeId: string, overId: string, overColumn: ColumnType) => void;
  editingCardId: string | null;
  setEditingCardId: (id: string | null) => void;
}

export const BoardContext = createContext<BoardContextType | null>(null);
