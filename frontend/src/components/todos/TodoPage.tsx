import { useTodoBoard } from "../../hooks/useTodoBoard";
import AddTodoForm from "./AddTodoForm";
import TodoList from "./TodoList";
import TodoSidebar from "./TodoSidebar";

interface Props {
  onLogout: () => void;
  userName: string;
}

export default function TodoPage({ onLogout, userName }: Props) {
  const {
    todos,
    loading,
    error,
    stats,
    progress,
    statusFilter,
    priorityFilter,
    setStatusFilter,
    setPriorityFilter,
    createTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
  } = useTodoBoard();

  return (
    <div className="app">
      <TodoSidebar
        userName={userName}
        progress={progress}
        total={stats.total}
        pending={stats.pending}
        completed={stats.completed}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onStatusFilterChange={setStatusFilter}
        onPriorityFilterChange={setPriorityFilter}
        onLogout={onLogout}
      />

      <main className="main">
        <header className="main-header">
          <div>
            <h2 className="main-title">Mes taches</h2>
            <p className="main-sub">
              {todos.length} tache{todos.length !== 1 ? "s" : ""}
            </p>
          </div>
        </header>

        <AddTodoForm onAdd={createTodo} />
        <TodoList
          todos={todos}
          loading={loading}
          error={error}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={editTodo}
        />
      </main>
    </div>
  );
}
