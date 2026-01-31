import "./Sidebar.css";
import {
  FiHome,
  FiCheckSquare,
  FiCalendar,
  FiBarChart2,
  FiFolder,
  FiUsers,
  FiHelpCircle,
  FiSettings,
  FiChevronDown,
  FiPlus,
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="logo">
        MARK MY <span>AD</span>
      </div>

      {/* SCROLLABLE MENU */}
      <div className="sidebar-menu">
        <div className="menu-item active">
          <FiHome /> <span>Task Dashboard</span>
          <FiChevronDown className="right" />
        </div>

        <div className="submenu">
          <div className="submenu-item active">
            <FiCheckSquare /> My Tasks
          </div>
          <div className="submenu-item">
            <FiCalendar /> Task Calendar
          </div>
          <div className="submenu-item">
            <FiBarChart2 /> Task Reports
          </div>
          <div className="submenu-item">
            <FiFolder /> Task Portfolio
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            Campaign <FiPlus />
          </div>

          <div className="dot-item green">Campaign 1 - xyz</div>
          <div className="dot-item purple">Campaign 2 - xyz</div>
          <div className="dot-item orange">Campaign 3 - xyz</div>

          <div className="menu-item">
            <FiFolder /> Campaign - xyz
            <FiChevronDown className="right" />
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            Team <FiPlus />
          </div>

          <div className="menu-item">
            <FiUsers /> All Team
            <FiChevronDown className="right" />
          </div>

          <div className="dot-item pink">Campaign 1 Team</div>
        </div>
      </div>

      {/* FIXED BOTTOM */}
      <div className="sidebar-bottom">
        <div className="menu-item">
          <FiHelpCircle /> Supports
        </div>
        <div className="menu-item">
          <FiSettings /> Settings
        </div>
      </div>
    </aside>
  );
}
