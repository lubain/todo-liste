import { useState } from "react";
import { Priority, Todo } from "../../types/todo";
import PriorityBadge from "./PriorityBadge";

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (
    id: string,
    title: string,
    description: string,
    priority: Priority
  ) => Promise<void>;
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onUpdate,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? "");
  const [priority, setPriority] = useState<Priority>(todo.priority);

  const cancelEdition = () => {
    setTitle(todo.title);
    setDescription(todo.description ?? "");
    setPriority(todo.priority);
    setIsEditing(false);
  };

  const saveEdition = async () => {
    if (!title.trim()) {
      return;
    }

    await onUpdate(todo.id, title.trim(), description.trim(), priority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <input
          className="form-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          className="form-input form-textarea"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={2}
        />
        <div className="form-row">
          <select
            className="form-select"
            value={priority}
            onChange={(event) => setPriority(event.target.value as Priority)}
          >
            <option value="low">Faible</option>
            <option value="medium">Moyenne</option>
            <option value="high">Haute</option>
          </select>
          <div className="form-actions">
            <button
              className="btn-cancel"
              onClick={cancelEdition}
              type="button"
            >
              Annuler
            </button>
            <button className="btn-save" onClick={saveEdition} type="button">
              Sauver
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-left">
        <button
          className={`checkbox ${todo.completed ? "checked" : ""}`}
          onClick={() => void onToggle(todo.id, !todo.completed)}
          type="button"
        >
          {todo.completed && (
            <svg viewBox="0 0 12 10" fill="none">
              <path
                d="M1 5l3.5 3.5L11 1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
        <div className="todo-content">
          <div className="todo-title">{todo.title}</div>
          {todo.description && (
            <div className="todo-desc">{todo.description}</div>
          )}
          <div className="todo-meta">
            <PriorityBadge priority={todo.priority} />
            <span className="todo-date">
              {new Date(todo.createdAt).toLocaleDateString("fr-FR")}
            </span>
          </div>
        </div>
      </div>
      <div className="todo-actions">
        <button
          className="action-btn"
          onClick={() => setIsEditing(true)}
          type="button"
        >
          Editer
        </button>
        <button
          className="action-btn"
          onClick={() => void onDelete(todo.id)}
          type="button"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}
