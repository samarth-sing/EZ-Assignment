import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { CardType } from "../types";
import { useBoard } from "../context/useBoard";

const Card: React.FC<{ card: CardType }> = ({ card }) => {
  const { deleteCard, updateCard, editingCardId, setEditingCardId } =
    useBoard();
  const [value, setValue] = useState(card.title);
  const isEditing = editingCardId === card.id;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: card.id,
      data: { column: card.column },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSave = () => {
    if (value.trim() === "") {
      // this condition check will delete card if Card title is empty
      deleteCard(card.id);
    } else {
      updateCard(card.id, value);
    }

    setEditingCardId(null);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${card.column === "todo" ? "card-todo" : card.column === "inProgress" ? "card-progress" : "card-done"}`}
      {...attributes}
      {...listeners}
    >
      {/* show inline editing on one click else show card title */}
      {isEditing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
          }}
          autoFocus
        />
      ) : (
        <div onClick={() => setEditingCardId(card.id)} className="card-title">
          {card.title}
        </div>
      )}

      {/* delete button to delete card after confirmation */}
      <button
        onClick={() => {
          const confirmed = window.confirm(
            "Are you sure you want to delete this card?",
          );
          if (confirmed) {
            deleteCard(card.id);
          }
        }}
        className="delete-btn"
      >
        🗑
      </button>
    </div>
  );
};

export default Card;
