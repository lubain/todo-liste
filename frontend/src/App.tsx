import React, { useState } from 'react';
import { useTodos } from './hooks/useTodos';
import { useAuth } from './hooks/useAuth';
import { Priority, Todo } from './types/todo';
import AuthPage from './components/AuthPage';
import './App.css';

const PRIORITY_COLORS: Record<Priority, string> = { low: '#6ee7b7', medium: '#fbbf24', high: '#f87171' };
const PRIORITY_LABELS: Record<Priority, string> = { low: 'Faible', medium: 'Moyenne', high: 'Haute' };

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className="priority-badge" style={{ background: PRIORITY_COLORS[priority] }}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

function AddTodoForm({ onAdd }: { onAdd: (title: string, desc: string, priority: Priority) => void }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), desc.trim(), priority);
    setTitle(''); setDesc(''); setPriority('medium'); setOpen(false);
  };

  if (!open) return (
    <button className="add-btn" onClick={() => setOpen(true)}>
      <span>+</span> Nouvelle tâche
    </button>
  );

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input autoFocus className="form-input" placeholder="Titre de la tâche *" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="form-input form-textarea" placeholder="Description (optionnel)" value={desc} onChange={e => setDesc(e.target.value)} rows={2} />
      <div className="form-row">
        <select className="form-select" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
          <option value="low">🟢 Priorité faible</option>
          <option value="medium">🟡 Priorité moyenne</option>
          <option value="high">🔴 Priorité haute</option>
        </select>
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => setOpen(false)}>Annuler</button>
          <button type="submit" className="btn-save">Ajouter</button>
        </div>
      </div>
    </form>
  );
}

function TodoItem({ todo, onToggle, onDelete, onUpdate }: {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string, desc: string, priority: Priority) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [desc, setDesc] = useState(todo.description || '');
  const [priority, setPriority] = useState<Priority>(todo.priority);

  const handleSave = () => {
    if (!title.trim()) return;
    onUpdate(todo.id, title.trim(), desc.trim(), priority);
    setEditing(false);
  };

  if (editing) return (
    <div className="todo-item editing">
      <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="form-input form-textarea" value={desc} onChange={e => setDesc(e.target.value)} rows={2} />
      <div className="form-row">
        <select className="form-select" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
          <option value="low">🟢 Faible</option>
          <option value="medium">🟡 Moyenne</option>
          <option value="high">🔴 Haute</option>
        </select>
        <div className="form-actions">
          <button className="btn-cancel" onClick={() => setEditing(false)}>Annuler</button>
          <button className="btn-save" onClick={handleSave}>Sauver</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-left">
        <button className={`checkbox ${todo.completed ? 'checked' : ''}`} onClick={() => onToggle(todo.id, !todo.completed)}>
          {todo.completed && <svg viewBox="0 0 12 10" fill="none"><path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </button>
        <div className="todo-content">
          <div className="todo-title">{todo.title}</div>
          {todo.description && <div className="todo-desc">{todo.description}</div>}
          <div className="todo-meta">
            <PriorityBadge priority={todo.priority} />
            <span className="todo-date">{new Date(todo.createdAt).toLocaleDateString('fr-FR')}</span>
          </div>
        </div>
      </div>
      <div className="todo-actions">
        <button className="action-btn" onClick={() => setEditing(true)}>✏️</button>
        <button className="action-btn" onClick={() => onDelete(todo.id)}>🗑</button>
      </div>
    </div>
  );
}

type Filter = 'all' | 'pending' | 'completed';

function TodoApp({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const { todos, loading, error, stats, addTodo, toggleTodo, updateTodo, deleteTodo } = useTodos();
  const [filter, setFilter] = useState<Filter>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');

  const handleAdd = async (title: string, desc: string, priority: Priority) => {
    await addTodo({ title, description: desc || undefined, priority });
  };

  const handleUpdate = async (id: string, title: string, desc: string, priority: Priority) => {
    await updateTodo(id, { title, description: desc || undefined, priority });
  };

  const filtered = todos
    .filter(t => filter === 'all' ? true : filter === 'pending' ? !t.completed : t.completed)
    .filter(t => priorityFilter === 'all' ? true : t.priority === priorityFilter);

  const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="app">
      <div className="sidebar">
        <div className="logo">
          <div className="logo-icon">✓</div>
          <h1>Taskflow</h1>
        </div>

        <div className="user-card">
          <div className="user-avatar">{userName.charAt(0).toUpperCase()}</div>
          <div className="user-info">
            <div className="user-name">{userName}</div>
            <button className="logout-btn" onClick={onLogout}>Déconnexion</button>
          </div>
        </div>

        <div className="stats-card">
          <div className="progress-ring">
            <svg viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6"/>
              <circle cx="40" cy="40" r="32" fill="none" stroke="#a78bfa" strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 32}`}
                strokeDashoffset={`${2 * Math.PI * 32 * (1 - progress / 100)}`}
                strokeLinecap="round" transform="rotate(-90 40 40)" />
            </svg>
            <div className="progress-text">{progress}%</div>
          </div>
          <div className="stats-grid">
            <div className="stat"><span className="stat-num">{stats.total}</span><span className="stat-label">Total</span></div>
            <div className="stat"><span className="stat-num">{stats.pending}</span><span className="stat-label">En cours</span></div>
            <div className="stat"><span className="stat-num">{stats.completed}</span><span className="stat-label">Terminés</span></div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-label">FILTRER</p>
          {(['all', 'pending', 'completed'] as Filter[]).map(f => (
            <button key={f} className={`nav-item ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? '📋 Toutes' : f === 'pending' ? '⏳ En cours' : '✅ Terminées'}
            </button>
          ))}
          <p className="nav-label" style={{ marginTop: 24 }}>PRIORITÉ</p>
          {(['all', 'high', 'medium', 'low'] as (Priority | 'all')[]).map(p => (
            <button key={p} className={`nav-item ${priorityFilter === p ? 'active' : ''}`} onClick={() => setPriorityFilter(p)}>
              {p === 'all' ? '🎯 Toutes' : p === 'high' ? '🔴 Haute' : p === 'medium' ? '🟡 Moyenne' : '🟢 Faible'}
            </button>
          ))}
        </nav>
      </div>

      <main className="main">
        <header className="main-header">
          <div>
            <h2 className="main-title">Mes tâches</h2>
            <p className="main-sub">{filtered.length} tâche{filtered.length !== 1 ? 's' : ''}</p>
          </div>
        </header>
        <AddTodoForm onAdd={handleAdd} />
        <div className="todo-list">
          {loading && <div className="state-msg">⟳ Chargement...</div>}
          {error && <div className="state-msg error">⚠️ {error}</div>}
          {!loading && !error && filtered.length === 0 && <div className="state-msg">Aucune tâche trouvée</div>}
          {!loading && filtered.map(todo => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} onUpdate={handleUpdate} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const { user, loading, login, register, logout } = useAuth();

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#0f0f13', color: '#a78bfa', fontSize: 18 }}>
      Chargement...
    </div>
  );

  if (!user) return <AuthPage onLogin={login} onRegister={register} />;

  return <TodoApp onLogout={logout} userName={user.name} />;
}
