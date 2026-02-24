import { useState } from "react";
import { BoardContext } from "./BoardContext";
import type { CardType, ColumnType } from "../types";
import { v4 as uuid } from "uuid";
import { arrayMove } from "@dnd-kit/sortable";

const initialData: CardType[] = [
  { id: uuid(), title: "Make webpage responsive", column: "todo" },
  { id: uuid(), title: "Do Drag-n-Drop for switch cards", column: "todo" },
  { id: uuid(), title: "Implement assignment features", column: "inProgress" },
  { id: uuid(), title: "Complete Features", column: "done" },
];

const BoardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cards, setCards] = useState<CardType[]>(initialData);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);

  // function to add card to each/any column
  const addCard = (column: ColumnType) => {
    const newCard: CardType = {
      id: uuid(),
      title: "New Task",
      column,
    };

    setCards((prev) => [...prev, newCard]);
    // Automatically enter edit mode
    setEditingCardId(newCard.id);
  };

  // function to delete card
  const deleteCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  // function to update card
  const updateCard = (id: string, title: string) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, title } : c)));
  };

  // function to move card to any column
  const moveCard = (
    activeId: string,
    overId: string,
    overColumn: ColumnType,
  ) => {
    setCards((prev) => {
      const activeIndex = prev.findIndex((c) => c.id === activeId);
      const overIndex = prev.findIndex((c) => c.id === overId);

      const activeCard = prev[activeIndex];

      // Moving inside same column
      if (activeCard.column === overColumn) {
        return arrayMove(prev, activeIndex, overIndex);
      }

      // Moving across columns
      const updated = [...prev];
      updated[activeIndex] = {
        ...activeCard,
        column: overColumn,
      };

      return arrayMove(updated, activeIndex, overIndex);
    });
  };

  return (
    <BoardContext.Provider
      value={{
        cards,
        addCard,
        deleteCard,
        updateCard,
        moveCard,
        editingCardId,
        setEditingCardId,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export default BoardProvider;
