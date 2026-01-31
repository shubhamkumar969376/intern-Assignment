import "./StatusOverview.css";

const STATUS_DATA = [
  {
    label: "To Do",
    work: 4,
    percent: 60,
    color: "#FF8A3D",
  },
  {
    label: "In Progress",
    work: 2,
    percent: 30,
    color: "#FF5A5A",
  },
  {
    label: "Done",
    work: 3,
    percent: 40,
    color: "#1E1B7A",
  },
];

export default function StatusOverview() {
  return (
    <div className="status-card">
      <div className="status-header">
        <h3>Status overview</h3>
        <span className="dots">⋮</span>
      </div>

      <div className="status-list">
        {STATUS_DATA.map((item, index) => (
          <div key={index} className="status-item">
            <div className="status-left">
              <span
                className="status-dot"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <strong>{item.label}</strong>
                <p>{item.work} Work</p>
              </div>
            </div>

            <div
              className="status-progress"
              style={{
                background: `conic-gradient(
                  ${item.color} ${item.percent * 3.6}deg,
                  #EFEAFE 0deg
                )`,
              }}
            >
              <span>{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
