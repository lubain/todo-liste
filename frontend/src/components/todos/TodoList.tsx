import { Priority, Todo } from "../../types/todo";
import TodoItem from "./TodoItem";

interface Props {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (
    id: string,
    title: string,
    description: string,
    priority: Priority
  ) => Promise<void>;
}

export default function TodoList({
  todos,
  loading,
  error,
  onToggle,
  onDelete,
  onUpdate,
}: Props) {
  if (loading) {
    return <div className="state-msg">Chargement...</div>;
  }

  if (error) {
    return <div className="state-msg error">{error}</div>;
  }

  if (todos.length === 0) {
    return <div className="state-msg">Aucune tache trouvee</div>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
