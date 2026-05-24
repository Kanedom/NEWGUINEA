import { useState } from "react";

const BIRD_OF_PARADISE = (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4 C16 4 10 10 9 17 C8.5 20 10 24 16 26 C22 24 23.5 20 23 17 C22 10 16 4 16 4Z" fill="#E8421A" opacity="0.85"/>
    <path d="M16 8 C13 13 12 16 13 20 C14 23 15.5 25 16 26 C16.5 25 18 23 19 20 C20 16 19 13 16 8Z" fill="#FFD700" opacity="0.7"/>
    <circle cx="16" cy="13" r="2" fill="#1a1a1a"/>
    <path d="M14 10 Q12 6 8 4" stroke="#E8421A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M18 10 Q20 6 24 4" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M13 18 Q8 22 6 28" stroke="#E8421A" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.6"/>
    <path d="M19 18 Q24 22 26 28" stroke="#FFD700" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.6"/>
  </svg>
);

const tabs = [
  { id: "political", label: "Political", color: "#2563EB" },
  { id: "memorial", label: "Memorial", color: "#6B7280" },
  { id: "amber", label: "Amber Alert", color: "#D97706" },
  { id: "ads", label: "Promotions", color: "#059669" },
];

const articles = {
  political: [
    {
      id: 1,
      tag: "Parliament",
      title: "PM Chairs Emergency Cabinet Session on Economic Reforms",
      summary: "Cabinet convened in Port Moresby to deliberate on proposed fiscal policies targeting rural infrastructure development across all 22 provinces.",
      time: "2h ago",
      region: "Port Moresby",
      urgent: false,
    },
    {
      id: 2,
      tag: "Election",
      title: "By-Election Results Confirmed for Southern Highlands Seat",
      summary: "The Electoral Commission has certified results following recount proceedings, with the incumbent retaining the contested parliamentary seat.",
      time: "5h ago",
      region: "Southern Highlands",
      urgent: false,
    },
    {
      id: 3,
      tag: "Policy",
      title: "New Education Bill Passes First Reading in National Parliament",
      summary: "Landmark legislation addressing free education through Grade 12 advances to committee review after broad cross-party support.",
      time: "1d ago",
      region: "National",
      urgent: false,
    },
  ],
  memorial: [
    {
      id: 1,
      tag: "WWII Heritage",
      title: "Kokoda Track: 84th Anniversary Commemoration Announced",
      summary: "The National War Memorial Authority invites all Papua New Guineans to join the solemn annual march honoring those who defended the nation along the historic Kokoda Track.",
      time: "3h ago",
      region: "Owen Stanley Range",
    },
    {
      id: 2,
      tag: "Cultural Memory",
      title: "Sepik River Communities Preserve Haus Tambaran Traditions",
      summary: "Elders and cultural officers document sacred spirit house ceremonies for the national heritage archive — a living record for future generations.",
      time: "1d ago",
      region: "East Sepik",
    },
    {
      id: 3,
      tag: "Independence",
      title: "50 Years of Self-Governance: Oral History Project Launched",
      summary: "The National Museum begins collecting first-hand accounts from those present at independence on September 16, 1975, as PNG approaches its golden jubilee.",
      time: "2d ago",
      region: "National",
    },
  ],
  amber: [
    {
      id: 1,
      tag: "ACTIVE ALERT",
      title: "Civil Disturbance Reported — Lae Market District",
      summary: "Authorities confirmed reports of unrest near the Lae main market. Residents are advised to avoid the area. Police mobile units are being deployed to restore order.",
      time: "18 min ago",
      region: "Lae, Morobe Province",
      urgent: true,
      status: "Police Notified · Units En Route",
    },
    {
      id: 2,
      tag: "RESOLVED",
      title: "Earlier Disturbance at Goroka Station — Situation Contained",
      summary: "The reported conflict near Goroka bus station has been resolved. Police confirmed the area is now safe. Normal operations resume.",
      time: "4h ago",
      region: "Goroka, Eastern Highlands",
      urgent: false,
      resolved: true,
      status: "Area Secured",
    },
  ],
  ads: [
    {
      id: 1,
      tag: "Agriculture",
      title: "PNG Coffee Board: Fair Trade Certification Drive 2026",
      summary: "Highlands coffee farmers — register your cooperative before June 30 to access premium export pricing. Free training available in Kainantu and Mt Hagen.",
      time: "Sponsored",
      region: "Highlands Region",
      sponsor: "PNG Coffee Industry Corp.",
    },
    {
      id: 2,
      tag: "Banking",
      title: "BSP Mobile Banking Now in Wewak & Vanimo Branches",
      summary: "Access your accounts, send money, and pay bills from your phone. No data charges when using the BSP app on Digicel and Telikom networks.",
      time: "Sponsored",
      region: "West & East Sepik",
      sponsor: "Bank South Pacific",
    },
    {
      id: 3,
      tag: "Education",
      title: "UPNG Open Campus: Enrolments Open for 2026 Semester 2",
      summary: "Distance learning programs in law, business, and health sciences now accepting applications. Study from your province — no relocation required.",
      time: "Sponsored",
      region: "All Provinces",
      sponsor: "University of Papua New Guinea",
    },
  ],
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: #F2F0ED; }

  .app {
    font-family: 'DM Sans', sans-serif;
    background: #FAFAF8;
    min-height: 100vh;
    max-width: 430px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    color: #1a1a1a;
    position: relative;
  }

  .header {
    background: #fff;
    border-bottom: 1px solid #ECECEA;
    padding: 18px 20px 0;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 1px 0 #ECECEA;
  }

  .header-top {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 18px;
  }

  .logo-mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: #FAFAF8;
    border-radius: 11px;
    border: 1px solid #ECECEA;
    flex-shrink: 0;
  }

  .app-name {
    font-family: 'Playfair Display', serif;
    font-size: 19px;
    font-weight: 700;
    color: #1a1a1a;
    letter-spacing: -0.4px;
    line-height: 1.1;
  }

  .app-name span { color: #E8421A; }

  .app-subtitle {
    font-size: 10px;
    font-weight: 400;
    color: #B0ADA8;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    margin-top: 2px;
  }

  .date-chip {
    margin-left: auto;
    font-size: 11px;
    color: #B0ADA8;
    background: #F5F4F0;
    padding: 5px 11px;
    border-radius: 20px;
    white-space: nowrap;
  }

  .tabs {
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
    gap: 0;
  }

  .tabs::-webkit-scrollbar { display: none; }

  .tab {
    flex-shrink: 0;
    padding: 10px 16px;
    font-size: 12.5px;
    font-weight: 500;
    color: #B0ADA8;
    background: none;
    border: none;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;
    white-space: nowrap;
    font-family: 'DM Sans', sans-serif;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .tab.active { color: #1a1a1a; }

  .alert-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #F59E0B;
    flex-shrink: 0;
    animation: blink 1.3s ease-in-out infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
  }

  .content {
    flex: 1;
    padding: 20px 16px 24px;
    display: flex;
    flex-direction: column;
    gap: 13px;
  }

  .section-label {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 1.3px;
    text-transform: uppercase;
    color: #C4C1BB;
    padding: 0 2px;
  }

  .amber-live-bar {
    background: #FFFBEB;
    border: 1.5px solid #FDE68A;
    border-radius: 11px;
    padding: 11px 14px;
    display: flex;
    align-items: flex-start;
    gap: 9px;
    animation: pulseBar 2.5s ease-in-out infinite;
  }

  @keyframes pulseBar {
    0%, 100% { border-color: #FDE68A; }
    50% { border-color: #F59E0B; }
  }

  .amber-live-label {
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #D97706;
    margin-bottom: 2px;
  }

  .amber-live-text {
    font-size: 13px;
    color: #92400E;
    line-height: 1.4;
  }

  .card {
    background: #fff;
    border: 1px solid #ECECEA;
    border-radius: 14px;
    padding: 18px;
    cursor: pointer;
    transition: box-shadow 0.18s, transform 0.12s;
    position: relative;
    overflow: hidden;
  }

  .card:hover { box-shadow: 0 4px 22px rgba(0,0,0,0.07); }
  .card:active { transform: scale(0.985); }

  .card.urgent {
    border-color: #FDE68A;
    background: #FFFEF5;
  }

  .card.urgent::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0; width: 3.5px;
    background: linear-gradient(to bottom, #F59E0B, #FCD34D);
    border-radius: 3px 0 0 3px;
  }

  .card.resolved {
    opacity: 0.58;
  }

  .card.ad-card {
    border: 1.5px dashed #A7F3D0;
    background: #F0FDF8;
  }

  .card-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  .tag {
    font-size: 9.5px;
    font-weight: 500;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    padding: 3px 9px;
    border-radius: 20px;
    background: #F2F0ED;
    color: #6B7280;
  }

  .tag.urgent-tag { background: #FEF3C7; color: #D97706; }
  .tag.resolved-tag { background: #F3F4F6; color: #9CA3AF; }
  .tag.ad-tag { background: #D1FAE5; color: #059669; }

  .time {
    font-size: 11px;
    color: #C4C1BB;
  }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 16.5px;
    font-weight: 600;
    line-height: 1.35;
    color: #1a1a1a;
    margin-bottom: 9px;
    letter-spacing: -0.2px;
  }

  .card.resolved .card-title { color: #9CA3AF; font-style: italic; }

  .card-summary {
    font-size: 13px;
    font-weight: 300;
    line-height: 1.65;
    color: #555;
    margin-bottom: 13px;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .region {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    color: #B0ADA8;
  }

  .rdot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: #D1D5DB;
    flex-shrink: 0;
  }

  .card.urgent .rdot { background: #F59E0B; }
  .card.ad-card .rdot { background: #34D399; }

  .read-arrow {
    font-size: 12px;
    color: #C4C1BB;
    letter-spacing: 0.2px;
  }

  .status-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 10px;
  }

  .status-badge {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    font-weight: 500;
    color: #D97706;
    background: #FEF3C7;
    padding: 4px 10px;
    border-radius: 20px;
    letter-spacing: 0.2px;
  }

  .status-badge.resolved-badge {
    color: #6B7280;
    background: #F3F4F6;
  }

  .sdot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #F59E0B;
    animation: blink 1.2s ease-in-out infinite;
  }

  .sdot.resolved-dot {
    background: #9CA3AF;
    animation: none;
  }

  .report-btn {
    width: 100%;
    padding: 14px 20px;
    background: #fff;
    border: 1.5px solid #FDE68A;
    border-radius: 13px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: #D97706;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    letter-spacing: 0.2px;
    transition: background 0.15s, border-color 0.15s;
  }

  .report-btn:hover { background: #FFFBEB; border-color: #F59E0B; }

  .report-btn.sent {
    color: #059669;
    border-color: #A7F3D0;
    background: #F0FDF8;
  }

  .sponsor {
    font-size: 10.5px;
    color: #B0ADA8;
    margin-top: 4px;
    font-style: italic;
  }

  .nav {
    background: #fff;
    border-top: 1px solid #ECECEA;
    display: flex;
    padding: 8px 0 20px;
  }

  .nav-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    font-size: 10px;
    color: #B0ADA8;
    font-weight: 400;
    background: none;
    border: none;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.3px;
    padding: 6px 0;
    transition: color 0.15s;
  }

  .nav-btn.active { color: #1a1a1a; }
  .nav-btn.amber-active { color: #D97706; }

  .fade-in {
    animation: fadein 0.22s ease-out;
  }

  @keyframes fadein {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export default function NewguineaNews() {
  const [activeTab, setActiveTab] = useState("political");
  const [reportSent, setReportSent] = useState(false);

  const currentArticles = articles[activeTab] || [];
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short", month: "long", day: "numeric"
  });

  const handleReport = () => {
    setReportSent(true);
    setTimeout(() => setReportSent(false), 3000);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">

        {/* Header */}
        <div className="header">
          <div className="header-top">
            <div className="logo-mark">{BIRD_OF_PARADISE}</div>
            <div>
              <div className="app-name">NewGuinea<span>News</span></div>
              <div className="app-subtitle">Papua New Guinea · For the People</div>
            </div>
            <div className="date-chip">{today}</div>
          </div>

          <div className="tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab${activeTab === tab.id ? " active" : ""}`}
                style={activeTab === tab.id ? {
                  color: tab.color,
                  borderBottomColor: tab.color
                } : {}}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {tab.id === "amber" && articles.amber.some(a => a.urgent) && (
                  <span className="alert-dot" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="content fade-in" key={activeTab}>

          {/* Amber Live Banner */}
          {activeTab === "amber" && articles.amber.some(a => a.urgent) && (
            <div className="amber-live-bar">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{flexShrink:0,marginTop:1}}>
                <polygon points="9,2 16,15 2,15" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round"/>
                <line x1="9" y1="7" x2="9" y2="11" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="9" cy="13.5" r="1" fill="#F59E0B"/>
              </svg>
              <div>
                <div className="amber-live-label">⚠ Live Incident</div>
                <div className="amber-live-text">Active civil disturbance in Lae. Police units deployed.</div>
              </div>
            </div>
          )}

          <div className="section-label">
            {activeTab === "political" && "Political Updates"}
            {activeTab === "memorial" && "Historical & Cultural Memory"}
            {activeTab === "amber" && "Community Safety Alerts"}
            {activeTab === "ads" && "Community Promotions"}
          </div>

          {currentArticles.map(article => (
            <div
              key={article.id}
              className={`card${article.urgent ? " urgent" : ""}${article.resolved ? " resolved" : ""}${activeTab === "ads" ? " ad-card" : ""}`}
            >
              {article.status && (
                <div className="status-row">
                  <div className={`status-badge${article.resolved ? " resolved-badge" : ""}`}>
                    <div className={`sdot${article.resolved ? " resolved-dot" : ""}`} />
                    {article.status}
                  </div>
                </div>
              )}

              <div className="card-row">
                <span className={`tag${article.urgent ? " urgent-tag" : ""}${article.resolved ? " resolved-tag" : ""}${activeTab === "ads" ? " ad-tag" : ""}`}>
                  {article.tag}
                </span>
                <span className="time">{article.time}</span>
              </div>

              <div className="card-title">{article.title}</div>
              <div className="card-summary">{article.summary}</div>

              {article.sponsor && (
                <div className="sponsor">Presented by {article.sponsor}</div>
              )}

              <div className="card-footer">
                <div className="region">
                  <div className="rdot" />
                  {article.region}
                </div>
                <div className="read-arrow">Read →</div>
              </div>
            </div>
          ))}

          {activeTab === "amber" && (
            <button
              className={`report-btn${reportSent ? " sent" : ""}`}
              onClick={handleReport}
            >
              {reportSent ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.5" stroke="#059669" strokeWidth="1.5"/>
                    <path d="M5 8l2.5 2.5L11 5.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Report Submitted — Police Notified
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <polygon points="8,2 14,13 2,13" stroke="#D97706" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                    <line x1="8" y1="6" x2="8" y2="9" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="8" cy="11" r="0.8" fill="#D97706"/>
                  </svg>
                  Report a Civil Disturbance
                </>
              )}
            </button>
          )}
        </div>

        {/* Bottom Nav */}
        <div className="nav">
          <button
            className={`nav-btn${activeTab === "political" ? " active" : ""}`}
            onClick={() => setActiveTab("political")}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <rect x="3" y="5" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 10h8M7 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            News
          </button>
          <button
            className={`nav-btn${activeTab === "memorial" ? " active" : ""}`}
            onClick={() => setActiveTab("memorial")}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 4v15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M7 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <ellipse cx="11" cy="18" rx="5" ry="1.5" fill="currentColor" opacity="0.15"/>
            </svg>
            History
          </button>
          <button
            className={`nav-btn${activeTab === "amber" ? " amber-active" : ""}`}
            onClick={() => setActiveTab("amber")}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <polygon points="11,3 20,19 2,19" stroke="currentColor" strokeWidth="1.5" fill={activeTab === "amber" ? "#FEF3C7" : "none"} strokeLinejoin="round"/>
              <line x1="11" y1="9" x2="11" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="11" cy="16.5" r="1" fill="currentColor"/>
            </svg>
            Alert
          </button>
          <button
            className={`nav-btn${activeTab === "ads" ? " active" : ""}`}
            onClick={() => setActiveTab("ads")}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <rect x="3" y="7" width="16" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 12.5l2.5 2.5L15 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Promote
          </button>
        </div>
      </div>
    </>
  );
}
