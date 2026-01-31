import Sidebar from "./Components/Sidebar/Sidebar";
import Header from "./Components/Header/Header";
import TasksTopSection from "./Components/TaskTopSection/TaskTopSection";
import StatCard from "./Components/Statcard/Statcard";
import PriorityBreakdown from "./Components/PriorityBreakdown/PriorityBreakdown";
import StatusOverview from "./Components/StatusOverview/StatusOverview";
import RecentActivity from "./Components/RecentActivity/RecentActivity";
import TotalTimeWorked from "./Components/TotalTimeWorked/TotalTimeWorked";
import TaskCompletedByAssignee from "./Components/TaskCompletedByAssignee/TaskCompletedByAssignee";
import {
  FiCheckCircle,
  FiRefreshCw,
  FiPlusCircle,
  FiClock,
} from "react-icons/fi";

import "./App.css";

import "./App.css";
function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-wrapper">
        <Header />

        <div className="page-content">
          <TasksTopSection />

          {/* STAT CARDS */}
          <div className="stats-grid">
            <StatCard
              title="Completed"
              value="12"
              change="20%"
              subtitle="In the last 7 days"
              icon={<FiCheckCircle />}
              bgColor="#fff7f2"
            />
            <StatCard
              title="Updated"
              value="12"
              change="20%"
              subtitle="In the last 7 days"
              icon={<FiRefreshCw />}
              bgColor="#f8f2ff"
            />
            <StatCard
              title="Created"
              value="12"
              change="20%"
              subtitle="In the last 7 days"
              icon={<FiPlusCircle />}
              bgColor="#f2fbfb"
            />
            <StatCard
              title="Due soon"
              value="12"
              change="20%"
              subtitle="In the last 7 days"
              icon={<FiClock />}
              bgColor="#fff6f2"
            />
          </div>

          {/* ROW 1: Priority + Status */}
          <div className="dashboard-row">
            <PriorityBreakdown />
            <StatusOverview />
          </div>

          {/* ROW 2: LAST THREE CARDS */}
          <div className="dashboard-grid">
            <div className="card">
              <TotalTimeWorked />
            </div>

            <div className="card">
              <TaskCompletedByAssignee />
            </div>

            <div className="card">
              <RecentActivity />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}


export default App;
