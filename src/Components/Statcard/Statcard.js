import "./Statcard.css";
import { FiMoreVertical, FiTrendingUp } from "react-icons/fi";

export default function StatCard({
  title,
  value,
  change,
  subtitle,
  icon,
  bgColor,
}) {
  return (
    <div className="stat-card" style={{ background: bgColor }}>
      <div className="stat-card-header">
        <div className="stat-icon">{icon}</div>
        <FiMoreVertical />
      </div>

      <h3 className="stat-title">{title}</h3>

      <div className="stat-footer">
        <span className="stat-value">{value}</span>

        <span className="stat-change">
          <FiTrendingUp /> {change}
        </span>

        <span className="stat-subtitle">{subtitle}</span>
      </div>
    </div>
  );
}
