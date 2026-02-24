import {
  DndContext,
  closestCenter,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useBoard } from "../context/useBoard";
import Column from "./Column";

const columns = [
  { id: "todo", title: "Todo" },
  { id: "inProgress", title: "In Progress" },
  { id: "done", title: "Done" },
];

const KanbanBoard = () => {
  const { cards, moveCard } = useBoard();

  // function to handle drag and drop
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const overColumn = over.data.current?.column;
    if (!overColumn) return;

    moveCard(activeId, overId, overColumn);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // drag starts when user move 8px of card
      },
    }),
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="board">
        {columns.map((col) => {
          const columnCards = cards.filter((c) => c.column === col.id);

          return (
            <SortableContext
              key={col.id}
              items={columnCards.map((c) => c.id)}
              strategy={verticalListSortingStrategy}
            >
              <Column id={col.id} title={col.title} cards={columnCards} />
            </SortableContext>
          );
        })}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
