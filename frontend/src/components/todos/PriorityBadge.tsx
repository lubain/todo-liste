import { Priority } from "../../types/todo";
import { PRIORITY_COLORS, PRIORITY_LABELS } from "./todoUi";

interface Props {
  priority: Priority;
}

export default function PriorityBadge({ priority }: Props) {
  return (
    <span
      className="priority-badge"
      style={{ background: PRIORITY_COLORS[priority] }}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
