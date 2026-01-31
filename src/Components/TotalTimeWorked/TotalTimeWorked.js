import "./TotalTimeWorked.css";
import { FiClock, FiMoreVertical } from "react-icons/fi";

export default function TotalTimeWorked() {
  return (
    <div className="ttw">
      <div className="ttw-header">
        <div className="title">
          <FiClock />
          <span>Total Time worked</span>
        </div>
        <FiMoreVertical />
      </div>

      <div className="ttw-stats">
        <strong>13h 32m 09s</strong>
        <span className="growth">+1.5%</span>
      </div>

      <div className="ttw-chart">
        {/* placeholder wave */}
        <svg viewBox="0 0 300 100" preserveAspectRatio="none">
          <path
            d="M0 60 C40 20, 80 80, 120 60 160 40, 200 70, 240 50 280 30, 300 10"
            fill="none"
            stroke="#ff7a45"
            strokeWidth="3"
          />
          <circle cx="120" cy="60" r="6" fill="#ff7a45" />
        </svg>
      </div>

      <div className="ttw-days">
        <span>Fri</span>
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
      </div>
    </div>
  );
}
