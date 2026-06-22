import { useState } from "react";

const ApnaIcon = () => (
  <svg width="80" height="32" viewBox="0 0 80 32" fill="none">
    <text x="0" y="24" fontFamily="Georgia, serif" fontSize="22" fontWeight="bold" fill="#1a1a1a">apna</text>
    <rect x="0" y="27" width="60" height="3" rx="1.5" fill="#4CAF50"/>
    <rect x="0" y="27" width="20" height="3" rx="1.5" fill="#FF9800"/>
    <rect x="20" y="27" width="20" height="3" rx="1.5" fill="#2196F3"/>
    <rect x="40" y="27" width="20" height="3" rx="1.5" fill="#4CAF50"/>
  </svg>
);

const BadgeNew = ({ color = "#FF6B35" }) => (
  <span style={{
    background: color, color: "#fff", fontSize: "10px", fontWeight: "700",
    borderRadius: "4px", padding: "1px 5px", marginLeft: "4px", verticalAlign: "middle"
  }}>New</span>
);

const ChevronDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" style={{ marginLeft: 3, verticalAlign: "middle" }}>
    <path d="M3 5l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4l4 4-4 4" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="6.5" cy="6.5" r="5" stroke="#9CA3AF" strokeWidth="1.5"/>
    <path d="M10.5 10.5l3 3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 1C4.79 1 3 2.79 3 5c0 3.25 4 8 4 8s4-4.75 4-8c0-2.21-1.79-4-4-4zm0 5.5A1.5 1.5 0 115 5a1.5 1.5 0 012 1.5z" fill="#6B7280"/>
  </svg>
);

const MoneyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="#6B7280" strokeWidth="1.2"/>
    <circle cx="7" cy="7" r="1.5" stroke="#6B7280" strokeWidth="1.2"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <rect x="1.5" y="2" width="10" height="9" rx="1" stroke="#6B7280" strokeWidth="1.2"/>
    <path d="M4.5 5h1M7.5 5h1M4.5 7.5h1M7.5 7.5h1" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M5 11V9h3v2" stroke="#6B7280" strokeWidth="1.2"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <circle cx="6.5" cy="6.5" r="5" stroke="#6B7280" strokeWidth="1.2"/>
    <path d="M6.5 4v2.5l1.5 1.5" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const ChatIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M1.5 2.5h10a1 1 0 011 1v5a1 1 0 01-1 1H4l-2.5 2V3.5a1 1 0 011-1z" stroke="#6B7280" strokeWidth="1.2"/>
  </svg>
);

const ErrorCircle = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" stroke="#EF4444" strokeWidth="1.5"/>
    <path d="M10 6v4M10 13.5v.5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const CheckCircle = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8" fill="#2563EB"/>
    <path d="M5.5 9l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Tag = ({ icon, text }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: "4px",
    background: "#F3F4F6", borderRadius: "6px", padding: "3px 8px",
    fontSize: "12px", color: "#4B5563", marginRight: "6px", marginBottom: "4px"
  }}>
    {icon} {text}
  </span>
);

const Navbar = () => (
  <nav style={{
    background: "#fff", borderBottom: "1px solid #E5E7EB",
    padding: "0 40px", display: "flex", alignItems: "center",
    height: "58px", position: "sticky", top: 0, zIndex: 100,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
  }}>
    <div style={{ marginRight: "32px", cursor: "pointer" }}><ApnaIcon /></div>
    <div style={{ display: "flex", alignItems: "center", gap: "24px", flex: 1, fontSize: "14px", fontWeight: "500", color: "#111827" }}>
      <span style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>Jobs <ChevronDown /></span>
      <span style={{ cursor: "pointer" }}>Job Prep <BadgeNew /></span>
      <span style={{ cursor: "pointer" }}>Contests <BadgeNew /></span>
      <span style={{ cursor: "pointer" }}>Degree <BadgeNew /></span>
      <span style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>Resume Tools <ChevronDown /></span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: "0 0 280px", position: "relative" }}>
      <div style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>
        <SearchIcon />
      </div>
      <input
        placeholder="Search jobs..."
        style={{
          width: "100%", padding: "8px 12px 8px 36px",
          border: "1px solid #D1D5DB", borderRadius: "8px",
          fontSize: "14px", outline: "none", color: "#374151",
          background: "#F9FAFB"
        }}
      />
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "16px", marginLeft: "24px" }}>
      <span style={{ fontSize: "14px", color: "#374151", cursor: "pointer", fontWeight: "500" }}>Employer Login</span>
      <button style={{
        background: "#1B4332", color: "#fff", border: "none",
        borderRadius: "8px", padding: "9px 20px", fontSize: "14px",
        fontWeight: "600", cursor: "pointer"
      }}>Candidate Login</button>
    </div>
  </nav>
);

const JobHeaderBanner = () => (
  <div style={{
    background: "#fff", borderBottom: "1px solid #E5E7EB",
    padding: "16px 40px", display: "flex", alignItems: "center", gap: "16px"
  }}>
    <div style={{
      width: "56px", height: "56px", borderRadius: "10px",
      background: "#1E3A5F", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
    }}>
      <span style={{ color: "#fff", fontSize: "8px", fontWeight: "bold", textAlign: "center", lineHeight: 1.2 }}>TETRA EDGE INFRA</span>
    </div>
    <div>
      <div style={{ fontSize: "22px", fontWeight: "700", color: "#111827" }}>Software Tester</div>
      <div style={{ fontSize: "14px", color: "#6B7280", marginTop: "2px" }}>Tetra Edge Infra LLP</div>
    </div>
  </div>
);

const SimilarJobCard = ({ title, company, location, salary, tags }) => (
  <div style={{
    background: "#fff", border: "1px solid #E5E7EB", borderRadius: "12px",
    padding: "18px 20px", marginBottom: "12px", cursor: "pointer",
    transition: "box-shadow 0.15s", display: "flex", alignItems: "flex-start", justifyContent: "space-between"
  }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)"}
    onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
  >
    <div style={{ display: "flex", gap: "14px", flex: 1 }}>
      <div style={{
        width: "40px", height: "40px", borderRadius: "8px", background: "#F3F4F6",
        flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <BuildingIcon />
      </div>
      <div>
        <div style={{ fontSize: "15px", fontWeight: "600", color: "#111827" }}>{title}</div>
        <div style={{ fontSize: "13px", color: "#6B7280", marginBottom: "8px" }}>{company}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#6B7280", marginBottom: "4px" }}>
          <LocationIcon />{location}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#6B7280", marginBottom: "8px" }}>
          <MoneyIcon />{salary}
        </div>
        <div>{tags.map((t, i) => <Tag key={i} icon={t.icon} text={t.text} />)}</div>
      </div>
    </div>
    <ChevronRight />
  </div>
);

const StepCircle = ({ emoji, label, isLast }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
    <div style={{
      width: "50px", height: "50px", borderRadius: "50%",
      background: "#FFF3E0", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "22px", marginBottom: "8px", border: "2px solid #FFE0B2"
    }}>{emoji}</div>
    <div style={{ fontSize: "11px", color: "#6B7280", textAlign: "center", maxWidth: "60px", lineHeight: 1.3 }}>{label}</div>
    {!isLast && (
      <div style={{
        position: "absolute", top: "25px", left: "100%",
        width: "30px", height: "2px", background: "#E5E7EB",
        transform: "translateX(-4px)"
      }} />
    )}
  </div>
);

const PhoneMockup = () => (
  <div style={{
    width: "130px", height: "220px", borderRadius: "20px",
    border: "3px solid #D1D5DB", background: "#fff", overflow: "hidden",
    margin: "0 auto", boxShadow: "0 4px 12px rgba(0,0,0,0.12)"
  }}>
    <div style={{ background: "#1B4332", height: "32px", display: "flex", alignItems: "center", padding: "0 8px" }}>
      <span style={{ color: "#fff", fontSize: "9px", fontWeight: "700" }}>apna Profile</span>
    </div>
    <div style={{ padding: "8px", background: "#F9FAFB" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
        <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#D1D5DB" }} />
        <div>
          <div style={{ fontSize: "8px", fontWeight: "600", color: "#111827" }}>Kavya Jeevkumar</div>
          <div style={{ fontSize: "7px", color: "#9CA3AF" }}>General Manager</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
        {["88", "107", "23"].map((n, i) => (
          <div key={i} style={{ flex: 1, background: "#fff", borderRadius: "4px", padding: "3px", textAlign: "center" }}>
            <div style={{ fontSize: "8px", fontWeight: "700", color: "#111827" }}>{n}</div>
            <div style={{ fontSize: "6px", color: "#9CA3AF" }}>{["Connect", "Profile", "Fans"][i]}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#EFF6FF", borderRadius: "4px", padding: "4px 6px", marginBottom: "4px" }}>
        <div style={{ fontSize: "7px", color: "#2563EB", fontWeight: "600" }}>Verify your email ID</div>
        <div style={{ fontSize: "6px", color: "#6B7280" }}>to connect with others</div>
        <div style={{ background: "#2563EB", color: "#fff", fontSize: "6px", borderRadius: "3px", padding: "2px 6px", marginTop: "3px", display: "inline-block" }}>Verify</div>
      </div>
    </div>
  </div>
);

const RightSidebar = () => (
  <div style={{ width: "320px", flexShrink: 0 }}>
    {/* 3 Steps Card */}
    <div style={{
      background: "#fff", border: "1px solid #E5E7EB", borderRadius: "12px",
      padding: "20px", marginBottom: "16px"
    }}>
      <div style={{ fontSize: "14px", fontWeight: "700", color: "#E85D04", marginBottom: "20px" }}>
        Get your dream job in 3 simple steps:
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        <StepCircle emoji="💼" label="Apply for job" />
        <StepCircle emoji="👤" label="Create profile" />
        <StepCircle emoji="📞" label="Schedule interview" />
        <StepCircle emoji="🚀" label="Get hired" isLast />
      </div>
    </div>

    {/* Login Card */}
    <div style={{
      background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
      border: "1px solid #BFDBFE", borderRadius: "12px", padding: "20px", overflow: "hidden"
    }}>
      <div style={{ fontSize: "16px", fontWeight: "700", color: "#1E40AF", marginBottom: "12px", lineHeight: 1.3 }}>
        Login with Apna and experience more!
      </div>
      <div style={{ marginBottom: "14px" }}>
        {["Personalised job matches", "Direct connect with HRs", "Latest updates on the job"].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <CheckCircle />
            <span style={{ fontSize: "13px", color: "#1E3A8A" }}>{item}</span>
          </div>
        ))}
      </div>
      <PhoneMockup />
      <button style={{
        width: "100%", background: "#1B4332", color: "#fff",
        border: "none", borderRadius: "8px", padding: "12px",
        fontSize: "14px", fontWeight: "600", cursor: "pointer", marginTop: "14px",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px"
      }}>
        Create profile &gt;
      </button>
    </div>
  </div>
);

const FooterLinkSection = ({ title, links }) => (
  <div style={{ marginBottom: "40px" }}>
    <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#111827", marginBottom: "16px" }}>{title}</h3>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px 24px" }}>
      {links.map((link, i) => (
        <a key={i} href="#" style={{ fontSize: "13px", color: "#4B5563", textDecoration: "none" }}
          onMouseEnter={e => e.target.style.color = "#111827"}
          onMouseLeave={e => e.target.style.color = "#4B5563"}
        >{link}</a>
      ))}
    </div>
    <div style={{ marginTop: "12px", textAlign: "center" }}>
      <span style={{ fontSize: "13px", color: "#6B7280", cursor: "pointer", fontWeight: "500" }}>View more ∨</span>
    </div>
  </div>
);

const Footer = () => {
  const cities = [
    "Agra", "Ahmedabad", "Ahmednagar", "Ajmer", "Aligarh", "Amritsar",
    "Asansol", "Aurangabad", "Bareilly", "Belagavi", "Bengaluru Bangalore", "Bhavnagar"
  ];
  const departments = [
    "Admin / Back Office / Computer Operator", "Advertising / Communication", "Aviation & Aerospace",
    "Banking / Insurance / Financial Services", "Beauty, Fitness & Personal Care", "Construction & Site Engineering",
    "Consulting", "Content, Editorial & Journalism", "CSR & Social Service",
    "Customer Support", "Data Science & Analytics", "Delivery / Driver / Logistics"
  ];

  return (
    <div style={{ background: "#F9FAFB", padding: "40px 40px 0" }}>
      <FooterLinkSection title="Find Jobs" links={cities.map(c => `Jobs in ${c}`)} />
      <FooterLinkSection title="Start Hiring" links={cities.map(c => `Hire in ${c}`)} />
      <FooterLinkSection title="Jobs by Department" links={departments} />

      <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "32px", paddingBottom: "32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {/* Links */}
          <div>
            <h4 style={{ fontSize: "14px", fontWeight: "700", color: "#111827", marginBottom: "12px" }}>Links</h4>
            {["Download Apna App", "Free Job Alerts", "Careers", "Contact Us", "Vulnerability Disclosure Policy"].map((l, i) => (
              <div key={i} style={{ marginBottom: "8px" }}>
                <a href="#" style={{ fontSize: "13px", color: "#E85D04", textDecoration: "none" }}>{l}</a>
              </div>
            ))}
          </div>
          {/* Legal */}
          <div>
            <h4 style={{ fontSize: "14px", fontWeight: "700", color: "#111827", marginBottom: "12px" }}>Legal</h4>
            {["Privacy Policy", "User Terms & Conditions"].map((l, i) => (
              <div key={i} style={{ marginBottom: "8px" }}>
                <a href="#" style={{ fontSize: "13px", color: "#E85D04", textDecoration: "none" }}>{l}</a>
              </div>
            ))}
          </div>
          {/* Resources */}
          <div>
            <h4 style={{ fontSize: "14px", fontWeight: "700", color: "#111827", marginBottom: "12px" }}>Resources</h4>
            {["Blog", "Sitemap"].map((l, i) => (
              <div key={i} style={{ marginBottom: "8px" }}>
                <a href="#" style={{ fontSize: "13px", color: "#E85D04", textDecoration: "none" }}>{l}</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [descOpen, setDescOpen] = useState(false);

  const similarJobs = [
    {
      title: "Industrial Automation Engineer",
      company: "Brightech Industrial Automation Private Limited",
      location: "Kumaraswamy Layout, Bengaluru/Bangalore",
      salary: "₹25,000 - ₹40,000",
      tags: [
        { icon: <BuildingIcon />, text: "Work from Office" },
        { icon: null, text: "Full Time" },
        { icon: <ClockIcon />, text: "Min. 2 years" },
      ]
    },
    {
      title: "Full-stack Developer",
      company: "Kivi Connect",
      location: "Seshadripuram, Bengaluru/Bangalore",
      salary: "₹50,000 - ₹70,000",
      tags: [
        { icon: <BuildingIcon />, text: "Work from Office" },
        { icon: null, text: "Full Time" },
        { icon: <ClockIcon />, text: "Min. 5 years" },
        { icon: <ChatIcon />, text: "Good (Intermediate / Advanced) Engli..." },
      ]
    },
    {
      title: "Quality Control Engineer",
      company: "Filpro Sensors Private Limited",
      location: "Kamaksipalya, Bengaluru/Bangalore Region",
      salary: "₹30,000 - ₹40,000",
      tags: [
        { icon: <BuildingIcon />, text: "Work from Office" },
        { icon: null, text: "Full Time" },
        { icon: <ClockIcon />, text: "Min. 5 years" },
        { icon: <ChatIcon />, text: "Basic English" },
      ]
    },
    {
      title: "Collection Executive / Officer",
      company: "Pocketly Infotech Private Limited",
      location: "Kudlu, Bengaluru/Bangalore Region",
      salary: "₹17,000 - ₹25,000*",
      tags: [
        { icon: <BuildingIcon />, text: "Work from Office" },
        { icon: null, text: "Full Time" },
        { icon: <ClockIcon />, text: "Any experience" },
        { icon: <ChatIcon />, text: "Basic English" },
      ]
    },
    {
      title: "Software Tester",
      company: "TechSoft Solutions",
      location: "Whitefield, Bengaluru/Bangalore",
      salary: "₹20,000 - ₹35,000",
      tags: [
        { icon: <BuildingIcon />, text: "Work from Office" },
        { icon: null, text: "Full Time" },
        { icon: <ClockIcon />, text: "Min. 1 year" },
        { icon: <ChatIcon />, text: "Good English" },
      ]
    }
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "#F3F4F6", minHeight: "100vh" }}>
      <Navbar />
      <JobHeaderBanner />

      <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "24px 16px", display: "flex", gap: "24px", alignItems: "flex-start" }}>
        {/* Main Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Job Card */}
          <div style={{
            background: "#fff", border: "1px solid #E5E7EB", borderRadius: "14px",
            padding: "24px", marginBottom: "16px"
          }}>
            <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "12px",
                background: "#1E3A5F", display: "flex", alignItems: "center",
                justifyContent: "center", flexShrink: 0
              }}>
                <span style={{ color: "#fff", fontSize: "7px", fontWeight: "bold", textAlign: "center", lineHeight: 1.3, padding: "2px" }}>TETRA EDGE INFRA</span>
              </div>
              <div>
                <div style={{ fontSize: "20px", fontWeight: "700", color: "#111827" }}>Software Tester</div>
                <div style={{ fontSize: "14px", color: "#6B7280", marginTop: "2px" }}>Tetra Edge Infra LLP</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#6B7280", marginBottom: "8px" }}>
              <LocationIcon /> Seshadripuram, Bengaluru/Bangalore
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#6B7280", marginBottom: "20px" }}>
              <MoneyIcon /> ₹25,000 - ₹50,000 monthly
            </div>

            {/* Salary Table */}
            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "10px", marginBottom: "20px", overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                <div style={{ padding: "14px 18px", borderRight: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "12px", color: "#9CA3AF", marginBottom: "4px" }}>Fixed</div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "#111827" }}>₹25,000 - ₹50,000</div>
                </div>
                <div style={{ padding: "14px 18px" }}>
                  <div style={{ fontSize: "12px", color: "#9CA3AF", marginBottom: "4px" }}>Earning Potential</div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "#111827" }}>₹50,000</div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div style={{ marginBottom: "20px", display: "flex", flexWrap: "wrap" }}>
              <Tag icon={<BuildingIcon />} text="Work from Office" />
              <Tag icon={null} text="Full Time" />
              <Tag icon={<ClockIcon />} text="Min. 1 year" />
              <Tag icon={<ChatIcon />} text="Good (Intermediate / Advanced) English" />
            </div>

            {/* Expired Notice */}
            <div style={{
              background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "10px",
              padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "10px"
            }}>
              <div style={{ marginTop: "1px" }}><ErrorCircle /></div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#EF4444", marginBottom: "4px" }}>This job has expired</div>
                <div style={{ fontSize: "13px", color: "#6B7280" }}>They are no longer accepting applications</div>
              </div>
            </div>
          </div>

          {/* Job Description Accordion */}
          <div style={{
            background: "#fff", border: "1px solid #E5E7EB", borderRadius: "14px",
            padding: "20px 24px", marginBottom: "16px", cursor: "pointer"
          }} onClick={() => setDescOpen(!descOpen)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#111827", margin: 0 }}>Job Description</h2>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                style={{ transform: descOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                <path d="M5 8l5 5 5-5" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {descOpen && (
              <div style={{ marginTop: "16px", fontSize: "14px", color: "#374151", lineHeight: 1.7 }}>
                <p><strong>Role:</strong> Software Tester at Tetra Edge Infra LLP</p>
                <p><strong>Responsibilities:</strong></p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Execute test cases (manual or automated) and analyze results</li>
                  <li>Evaluate product code according to specifications</li>
                  <li>Create logs to document testing phases and defects</li>
                  <li>Report bugs and errors to development teams</li>
                  <li>Help troubleshoot issues</li>
                  <li>Conduct post-release/post-implementation testing</li>
                </ul>
                <p><strong>Requirements:</strong></p>
                <ul style={{ paddingLeft: "18px" }}>
                  <li>Minimum 1 year experience in software testing</li>
                  <li>Good English communication skills (Intermediate/Advanced)</li>
                  <li>Knowledge of software QA methodologies, tools and processes</li>
                </ul>
              </div>
            )}
          </div>

          {/* Similar Jobs */}
          <div style={{
            background: "#fff", border: "1px solid #E5E7EB", borderRadius: "14px",
            padding: "20px 24px", marginBottom: "16px"
          }}>
            <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#111827", marginBottom: "16px" }}>
              Similar jobs you can apply for
            </h2>
            {similarJobs.map((job, i) => (
              <SimilarJobCard key={i} {...job} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>

      <Footer />
    </div>
  );
}