import { FormEvent, useState } from "react";
import { Priority } from "../../types/todo";

interface Props {
  onAdd: (
    title: string,
    description: string,
    priority: Priority
  ) => Promise<void>;
}

export default function AddTodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [isOpen, setIsOpen] = useState(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("medium");
  };

  const closeForm = () => {
    resetForm();
    setIsOpen(false);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    await onAdd(title.trim(), description.trim(), priority);
    closeForm();
  };

  if (!isOpen) {
    return (
      <button className="add-btn" onClick={() => setIsOpen(true)} type="button">
        <span>+</span> Nouvelle tache
      </button>
    );
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        autoFocus
        className="form-input"
        placeholder="Titre de la tache *"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <textarea
        className="form-input form-textarea"
        placeholder="Description (optionnel)"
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
          <option value="low">Priorite faible</option>
          <option value="medium">Priorite moyenne</option>
          <option value="high">Priorite haute</option>
        </select>
        <div className="form-actions">
          <button className="btn-cancel" onClick={closeForm} type="button">
            Annuler
          </button>
          <button className="btn-save" type="submit">
            Ajouter
          </button>
        </div>
      </div>
    </form>
  );
}
