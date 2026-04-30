import { TodoPriorityFilter, TodoStatusFilter } from "../../hooks/useTodoBoard";
import { PRIORITY_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from "./todoUi";

interface Props {
  userName: string;
  progress: number;
  total: number;
  pending: number;
  completed: number;
  statusFilter: TodoStatusFilter;
  priorityFilter: TodoPriorityFilter;
  onStatusFilterChange: (filter: TodoStatusFilter) => void;
  onPriorityFilterChange: (filter: TodoPriorityFilter) => void;
  onLogout: () => void;
}

export default function TodoSidebar({
  userName,
  progress,
  total,
  pending,
  completed,
  statusFilter,
  priorityFilter,
  onStatusFilterChange,
  onPriorityFilterChange,
  onLogout,
}: Props) {
  return (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-icon">✓</div>
        <h1>Taskflow</h1>
      </div>

      <div className="user-card">
        <div className="user-avatar">{userName.charAt(0).toUpperCase()}</div>
        <div className="user-info">
          <div className="user-name">{userName}</div>
          <button className="logout-btn" onClick={onLogout} type="button">
            Deconnexion
          </button>
        </div>
      </div>

      <div className="stats-card">
        <div className="progress-ring">
          <svg viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * (1 - progress / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
            />
          </svg>
          <div className="progress-text">{progress}%</div>
        </div>
        <div className="stats-grid">
          <div className="stat">
            <span className="stat-num">{total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-num">{pending}</span>
            <span className="stat-label">En cours</span>
          </div>
          <div className="stat">
            <span className="stat-num">{completed}</span>
            <span className="stat-label">Terminees</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-label">FILTRER</p>
        {STATUS_FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            className={`nav-item ${
              statusFilter === option.value ? "active" : ""
            }`}
            onClick={() => onStatusFilterChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
        <p className="nav-label nav-section">PRIORITE</p>
        {PRIORITY_FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            className={`nav-item ${
              priorityFilter === option.value ? "active" : ""
            }`}
            onClick={() => onPriorityFilterChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
