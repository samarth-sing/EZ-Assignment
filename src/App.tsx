import BoardProvider from "./context/BoardProvider";
import KanbanBoard from "./components/KanbanBoard";

function App() {
  return (
    <BoardProvider>
      <KanbanBoard />
    </BoardProvider>
  );
}

export default App;
