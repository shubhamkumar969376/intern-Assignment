import "./PriorityBreakdown.css";
import { FiFlag, FiMoreVertical } from "react-icons/fi";

export default function PriorityBreakdown() {
  return (
    <div className="priority-card">
      {/* HEADER */}
      <div className="priority-header">
        <div className="priority-title">
          <div className="priority-icon">
            <FiFlag />
          </div>
          <h3>Priority Breakdown</h3>
        </div>

        <FiMoreVertical />
      </div>

      {/* SUMMARY ROW */}
      <div className="priority-summary">
        <div className="priority-item">
          <div className="flag high" />
          <div>
            <h4>721</h4>
            <p>High Priority</p>
          </div>
        </div>

        <div className="priority-item">
          <div className="flag medium" />
          <div>
            <h4>125</h4>
            <p>Medium Priority</p>
          </div>
        </div>

        <div className="priority-item">
          <div className="flag low" />
          <div>
            <h4>110</h4>
            <p>Low Priority</p>
          </div>
        </div>
      </div>

      {/* CHART PLACEHOLDER */}
      <div className="priority-chart">
        {/* Chart will go here */}
        <span>📈 Line chart (Jan – Dec)</span>
      </div>
    </div>
  );
}
