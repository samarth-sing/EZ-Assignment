import type { ColumnType, CardType } from "../types";
import { useBoard } from "../context/useBoard";
import Card from "./Card";

interface Props {
  id: string;
  title: string;
  cards: CardType[];
}

const Column: React.FC<Props> = ({ id, title, cards }) => {
  const { addCard } = useBoard();

  return (
    <div className="column">
      <div
        className={`column-header ${title === "Todo" ? "column-todo" : title === "In Progress" ? "column-progress" : "column-done"}`}
      >
        <div className="column-title">
          <h3>{title}</h3>
          <span className="card-count">{cards.length}</span>
        </div>
        {/* on click this icon, we can add new card */}
        <button className="addButton" onClick={() => addCard(id as ColumnType)}>
          +
        </button>
      </div>

      {/* iterating all the available cards */}
      {cards.map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  );
};

export default Column;
