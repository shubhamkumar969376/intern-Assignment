import "./TaskTopSection.css";
import {
  FiShare2,
  FiPlus,
  FiCheckSquare,
  FiList,
  FiColumns,
  FiCalendar,
  FiChevronDown,
} from "react-icons/fi";

export default function TasksTopSection() {
  return (
    <div className="tasks-top">

      {/* HEADER */}
      <div className="tasks-header">
        <div>
          <h2>My Tasks</h2>
          <p>Short description will be placed here</p>
        </div>

        <div className="tasks-actions">
          <button className="btn-outline">
            <FiShare2 /> Share task
          </button>
          <button className="btn-primary">
            <FiPlus /> New task
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="tasks-tabs">
        <div className="tab active">
          <FiCheckSquare /> Overview
        </div>
        <div className="tab">
          <FiList /> Lists
        </div>
        <div className="tab">
          <FiColumns /> Board
        </div>
        <div className="tab">
          <FiCalendar /> Calendar
        </div>

        {/* PROFILE ROW */}
        <div className="tasks-profile">
          <img src="https://i.pravatar.cc/28" alt="profile" />
          <span>Task assigned to me</span>
          <FiChevronDown />
        </div>



      </div>

    </div>
  );
}
