import { FormEvent, useMemo, useState } from "react";

type Metrics = {
  dau: number;
  totalConnections: number;
  todayConnections: number;
  peakQps: number;
  errorRate: string;
  onlineUsers: number;
  topApis: Array<{ api: string; count: number }>;
};

const MOCK_METRICS: Metrics = {
  dau: 12846,
  totalConnections: 3459220,
  todayConnections: 245118,
  peakQps: 9820,
  errorRate: "0.37%",
  onlineUsers: 18342,
  topApis: [
    { api: "/api/login", count: 58210 },
    { api: "/api/order", count: 43996 },
    { api: "/api/user", count: 31805 },
    { api: "/api/report", count: 22144 },
    { api: "/api/health", count: 10903 }
  ]
};

const APPS = ["all", "payment-service", "order-center", "user-service"];

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showAppPicker, setShowAppPicker] = useState(false);
  const [selectedApp, setSelectedApp] = useState("all");

  const nowText = useMemo(() => {
    return new Date().toISOString().slice(0, 19).replace("T", " ");
  }, [loggedIn]);

  const onLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="brand-row">
          <div className="brand-mark">V</div>
          <div>
            <div className="brand-title">Verse Analytics</div>
            <div className="brand-sub">Traffic and connection monitoring platform</div>
          </div>
        </div>
        <form className="login-card" onSubmit={onLogin}>
          <h1>Verse Analytics</h1>
          <p>Login to view operations dashboard</p>
          <label>
            Account
            <input placeholder="Enter account" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter password" />
          </label>
          <label>
            Captcha
            <div className="captcha-row">
              <input placeholder="Enter captcha" />
              <span className="captcha-box">A9K3</span>
            </div>
          </label>
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="header">
        <h2>Traffic and Connection Operations Dashboard</h2>
        <span>{nowText}</span>
      </div>

      <div className="cards-row">
        <MetricCard label="DAU" value={MOCK_METRICS.dau.toLocaleString()} color="#22C55E" />
        <MetricCard label="Total Connections" value={MOCK_METRICS.totalConnections.toLocaleString()} color="#38BDF8" />
        <MetricCard label="Today Connections" value={MOCK_METRICS.todayConnections.toLocaleString()} color="#F59E0B" />
      </div>

      <div className="main-row">
        <section className="panel">
          <h3>Connection Trend</h3>
          <div className="chart-placeholder" />
        </section>
        <section className="panel">
          <h3>Top 5 APIs</h3>
          <ul className="api-list">
            {MOCK_METRICS.topApis.map((item) => (
              <li key={item.api}>
                <span>{item.api}</span>
                <span>{item.count.toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <div className="app-selector-bar">
            <span>Select App</span>
            <button type="button" onClick={() => setShowAppPicker((v) => !v)}>
              {selectedApp}
            </button>
          </div>
          {showAppPicker && (
            <div className="app-picker-modal">
              <div className="modal-title">Select app to view</div>
              {APPS.map((app) => (
                <button
                  key={app}
                  type="button"
                  className={app === selectedApp ? "active" : ""}
                  onClick={() => {
                    setSelectedApp(app);
                    setShowAppPicker(false);
                  }}
                >
                  {app}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="cards-row">
        <MetricCard label="Peak QPS" value={MOCK_METRICS.peakQps.toLocaleString()} color="#4ADE80" />
        <MetricCard label="Error Rate" value={MOCK_METRICS.errorRate} color="#F97316" />
        <MetricCard label="Online Users" value={MOCK_METRICS.onlineUsers.toLocaleString()} color="#60A5FA" />
      </div>

      <div className="user-info">
        <div className="avatar">V</div>
        <span>verse-admin</span>
      </div>
    </div>
  );
}

function MetricCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="metric-card">
      <div className="label">{label}</div>
      <div className="value" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

