import "./RecentActivity.css";
import { FiMoreVertical, FiList } from "react-icons/fi";

export default function RecentActivity() {
  return (
    <div className="recent">
      <div className="recent-header">
        <div className="title">
          <FiList />
          <span>Recent activity</span>
        </div>
        <FiMoreVertical />
      </div>

      <div className="recent-body">
        <ActivityItem
          title="Juyed Ahmed’s List"
          sub="Netify SaaS Real estate"
          tag="In Juyed Ahmed’s List"
        />
        <ActivityItem
          title="Pixem’s Project"
          sub="MatexAI Meeting Assistance"
          tag="in Project 11"
        />
        <ActivityItem
          title="Clinsey Task Management"
          tag="in Project 11"
        />
      </div>
    </div>
  );
}

function ActivityItem({ title, sub, tag }) {
  return (
    <div className="activity-item">
      <div className="activity-title">
        <span className="dot" />
        <strong>{title}</strong>
      </div>

      {sub && <p>{sub}</p>}
      {tag && <span className="tag">• {tag}</span>}
    </div>
  );
}
