import "./TaskCompletedByAssignee.css";
import { FiUsers, FiMoreVertical } from "react-icons/fi";

export default function TaskCompletedByAssignee() {
  return (
    <div className="assignee">
      <div className="assignee-header">
        <div className="title">
          <FiUsers />
          <span>Task completed by assignee</span>
        </div>
        <FiMoreVertical />
      </div>

      <div className="donut">
        <div className="center">
          <strong>78%</strong>
          <span>work done by Assignee</span>
        </div>
      </div>

      <div className="legend">
        <Legend color="#ff8a3d" label="Juyed" />
        <Legend color="#ff5c5c" label="Nahid" />
        <Legend color="#1a1678" label="Rahi" />
      </div>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div className="legend-item">
      <span style={{ background: color }} />
      {label}
    </div>
  );
}
