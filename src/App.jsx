import { useState } from "react";
import "./index.css";

// ─── Icons ───────────────────────────────────────────────────────────────────

const ApnaLogo = () => (
  <svg width="80" height="34" viewBox="0 0 80 34" fill="none">
    <text x="0" y="24" fontFamily="Georgia, serif" fontSize="22" fontWeight="bold" fill="#1a1a1a">apna</text>
    <rect x="0" y="28" width="20" height="3" rx="1.5" fill="#FF9800" />
    <rect x="20" y="28" width="20" height="3" rx="1.5" fill="#2196F3" />
    <rect x="40" y="28" width="20" height="3" rx="1.5" fill="#4CAF50" />
  </svg>
);

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginLeft: 3, verticalAlign: "middle" }}>
    <path d="M3 5l4 4 4-4" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4l4 4-4 4" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronUp = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M5 12l5-5 5 5" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDownLg = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M5 8l5 5 5-5" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="6.5" cy="6.5" r="5" stroke="#9CA3AF" strokeWidth="1.5" />
    <path d="M10.5 10.5l3 3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 1C4.79 1 3 2.79 3 5c0 3.25 4 8 4 8s4-4.75 4-8c0-2.21-1.79-4-4-4zm0 5.5A1.5 1.5 0 115 5a1.5 1.5 0 012 1.5z" fill="#6B7280" />
  </svg>
);

const MoneyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="#6B7280" strokeWidth="1.2" />
    <circle cx="7" cy="7" r="1.5" stroke="#6B7280" strokeWidth="1.2" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <rect x="1.5" y="2" width="10" height="9" rx="1" stroke="#6B7280" strokeWidth="1.2" />
    <path d="M4.5 5h1M7.5 5h1M4.5 7.5h1M7.5 7.5h1" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M5 11V9h3v2" stroke="#6B7280" strokeWidth="1.2" />
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <circle cx="6.5" cy="6.5" r="5" stroke="#6B7280" strokeWidth="1.2" />
    <path d="M6.5 4v2.5l1.5 1.5" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const ChatIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M1.5 2.5h10a1 1 0 011 1v5a1 1 0 01-1 1H4l-2.5 2V3.5a1 1 0 011-1z" stroke="#6B7280" strokeWidth="1.2" />
  </svg>
);

const ErrorCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" stroke="#EF4444" strokeWidth="1.5" />
    <path d="M10 6v4M10 13.5v.5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8" fill="#2563EB" />
    <path d="M5.5 9l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Small Components ─────────────────────────────────────────────────────────

const Tag = ({ icon, text }) => (
  <span className="tag">
    {icon} {text}
  </span>
);

const PhoneMockup = () => (
  <div className="phone-mockup">
    <div className="phone-mockup__bar">
      <span>apna Profile</span>
    </div>
    <div className="phone-mockup__body">
      <div className="phone-mockup__profile">
        <div className="phone-mockup__avatar" />
        <div>
          <div className="phone-mockup__name">Kavya Jeevkumar</div>
          <div className="phone-mockup__role">General Manager</div>
        </div>
      </div>
      <div className="phone-mockup__stats">
        {[["88", "Connect"], ["107", "Profile"], ["23", "Fans"]].map(([n, l]) => (
          <div className="phone-mockup__stat" key={l}>
            <div className="phone-mockup__stat-n">{n}</div>
            <div className="phone-mockup__stat-l">{l}</div>
          </div>
        ))}
      </div>
      <div className="phone-mockup__verify">
        <div className="phone-mockup__verify-title">Verify your email ID</div>
        <div className="phone-mockup__verify-sub">to connect with others</div>
        <button className="phone-mockup__verify-btn">Verify</button>
      </div>
    </div>
  </div>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar__logo"><ApnaLogo /></div>
    <div className="navbar__links">
      <span className="navbar__link">Jobs <ChevronDown /></span>
      <span className="navbar__link">Job Prep <span className="badge-new">New</span></span>
      <span className="navbar__link">Contests <span className="badge-new">New</span></span>
      <span className="navbar__link">Degree <span className="badge-new">New</span></span>
      <span className="navbar__link">Resume Tools <ChevronDown /></span>
    </div>
    <div className="navbar__search">
      <span className="navbar__search-icon"><SearchIcon /></span>
      <input type="text" placeholder="Search jobs..." />
    </div>
    <div className="navbar__actions">
      <button className="navbar__employer-btn">Employer Login</button>
      <button className="navbar__candidate-btn">Candidate Login</button>
    </div>
  </nav>
);

// ─── Job Header Banner ────────────────────────────────────────────────────────

const JobHeaderBanner = () => (
  <div className="job-header-banner">
    <div className="job-header-banner__logo">
      <span>TETRA EDGE INFRA</span>
    </div>
    <div>
      <div className="job-header-banner__title">Software Tester</div>
      <div className="job-header-banner__company">Tetra Edge Infra LLP</div>
    </div>
  </div>
);

// ─── Right Sidebar ────────────────────────────────────────────────────────────

const Sidebar = () => (
  <aside className="sidebar">
    {/* 3 Steps Card */}
    <div className="steps-card">
      <div className="steps-card__title">Get your dream job in 3 simple steps:</div>
      <div className="steps-row">
        {[
          { emoji: "💼", label: "Apply for job", last: false },
          { emoji: "👤", label: "Create profile", last: false },
          { emoji: "📞", label: "Schedule interview", last: false },
          { emoji: "🚀", label: "Get hired", last: true },
        ].map(({ emoji, label, last }) => (
          <div className="step" key={label}>
            <div className="step__circle">{emoji}</div>
            <div className="step__label">{label}</div>
            {!last && <div className="step__connector" />}
          </div>
        ))}
      </div>
    </div>

    {/* Login Card */}
    <div className="login-card">
      <div className="login-card__title">Login with Apna and experience more!</div>
      <div className="login-card__features">
        {["Personalised job matches", "Direct connect with HRs", "Latest updates on the job"].map((item) => (
          <div className="login-card__feature" key={item}>
            <CheckCircleIcon />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <PhoneMockup />
      <button className="login-card__btn">Create profile &gt;</button>
    </div>
  </aside>
);

// ─── Similar Job Card ─────────────────────────────────────────────────────────

const SimilarJobCard = ({ title, company, location, salary, tags }) => (
  <div className="similar-job-card">
    <div className="similar-job-card__inner">
      <div className="similar-job-card__icon"><BuildingIcon /></div>
      <div>
        <div className="similar-job-card__title">{title}</div>
        <div className="similar-job-card__company">{company}</div>
        <div className="similar-job-card__meta"><LocationIcon />{location}</div>
        <div className="similar-job-card__meta"><MoneyIcon />{salary}</div>
        <div className="tags-row" style={{ marginBottom: 0 }}>
          {tags.map((t, i) => <Tag key={i} icon={t.icon} text={t.text} />)}
        </div>
      </div>
    </div>
    <ChevronRight />
  </div>
);

// ─── Footer ───────────────────────────────────────────────────────────────────

const CITIES = [
  "Agra", "Ahmedabad", "Ahmednagar",
  "Ajmer", "Aligarh", "Amritsar",
  "Asansol", "Aurangabad", "Bareilly",
  "Belagavi", "Bengaluru Bangalore", "Bhavnagar",
];

const DEPARTMENTS = [
  "Admin / Back Office / Computer Operator", "Advertising / Communication", "Aviation & Aerospace",
  "Banking / Insurance / Financial Services", "Beauty, Fitness & Personal Care", "Construction & Site Engineering",
  "Consulting", "Content, Editorial & Journalism", "CSR & Social Service",
  "Customer Support", "Data Science & Analytics", "Delivery / Driver / Logistics",
];

const FooterSection = ({ title, links }) => (
  <div className="footer-section">
    <h3 className="footer-section__title">{title}</h3>
    <div className="footer-section__grid">
      {links.map((link, i) => (
        <a className="footer-section__link" key={i} href="#">{link}</a>
      ))}
    </div>
    <div className="footer-viewmore">View more ∨</div>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <FooterSection title="Find Jobs" links={CITIES.map((c) => `Jobs in ${c}`)} />
    <FooterSection title="Start Hiring" links={CITIES.map((c) => `Hire in ${c}`)} />
    <FooterSection title="Jobs by Department" links={DEPARTMENTS} />

    <div className="footer-bottom">
      <div>
        <div className="footer-bottom__title">Links</div>
        {["Download Apna App", "Free Job Alerts", "Careers", "Contact Us", "Vulnerability Disclosure Policy"].map((l) => (
          <a className="footer-bottom__link" key={l} href="#">{l}</a>
        ))}
      </div>
      <div>
        <div className="footer-bottom__title">Legal</div>
        {["Privacy Policy", "User Terms & Conditions"].map((l) => (
          <a className="footer-bottom__link" key={l} href="#">{l}</a>
        ))}
      </div>
      <div>
        <div className="footer-bottom__title">Resources</div>
        {["Blog", "Sitemap"].map((l) => (
          <a className="footer-bottom__link" key={l} href="#">{l}</a>
        ))}
      </div>
    </div>
  </footer>
);

// ─── Main App ─────────────────────────────────────────────────────────────────

const SIMILAR_JOBS = [
  {
    title: "Industrial Automation Engineer",
    company: "Brightech Industrial Automation Private Limited",
    location: "Kumaraswamy Layout, Bengaluru/Bangalore",
    salary: "₹25,000 - ₹40,000",
    tags: [
      { icon: <BuildingIcon />, text: "Work from Office" },
      { icon: null, text: "Full Time" },
      { icon: <ClockIcon />, text: "Min. 2 years" },
    ],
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
    ],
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
    ],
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
    ],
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
    ],
  },
];

export default function App() {
  const [descOpen, setDescOpen] = useState(false);

  return (
    <div>
      <Navbar />
      <JobHeaderBanner />

      <div className="page-container">
        {/* ── Main Content ── */}
        <main className="main-content">

          {/* Job Detail Card */}
          <div className="card">
            <div className="job-card__header">
              <div className="job-card__logo"><span>TETRA EDGE INFRA</span></div>
              <div>
                <div className="job-card__title">Software Tester</div>
                <div className="job-card__company">Tetra Edge Infra LLP</div>
              </div>
            </div>

            <div className="job-card__meta"><LocationIcon /> Seshadripuram, Bengaluru/Bangalore</div>
            <div className="job-card__meta" style={{ marginBottom: 20 }}><MoneyIcon /> ₹25,000 - ₹50,000 monthly</div>

            <div className="salary-table">
              <div className="salary-table__cell">
                <div className="salary-table__label">Fixed</div>
                <div className="salary-table__value">₹25,000 - ₹50,000</div>
              </div>
              <div className="salary-table__cell">
                <div className="salary-table__label">Earning Potential</div>
                <div className="salary-table__value">₹50,000</div>
              </div>
            </div>

            <div className="tags-row">
              <Tag icon={<BuildingIcon />} text="Work from Office" />
              <Tag icon={null} text="Full Time" />
              <Tag icon={<ClockIcon />} text="Min. 1 year" />
              <Tag icon={<ChatIcon />} text="Good (Intermediate / Advanced) English" />
            </div>

            <div className="expired-notice">
              <div style={{ marginTop: 1 }}><ErrorCircleIcon /></div>
              <div>
                <div className="expired-notice__title">This job has expired</div>
                <div className="expired-notice__subtitle">They are no longer accepting applications</div>
              </div>
            </div>
          </div>

          {/* Job Description Accordion */}
          <div className="card card--clickable" onClick={() => setDescOpen((o) => !o)}>
            <div className="accordion__header">
              <h2 className="accordion__title">Job Description</h2>
              <span className={`accordion__chevron${descOpen ? " accordion__chevron--open" : ""}`}>
                <ChevronDownLg />
              </span>
            </div>
            {descOpen && (
              <div className="accordion__body">
                <p><strong>Role:</strong> Software Tester at Tetra Edge Infra LLP</p>
                <p><strong>Responsibilities:</strong></p>
                <ul>
                  <li>Execute test cases (manual or automated) and analyse results</li>
                  <li>Evaluate product code according to specifications</li>
                  <li>Create logs to document testing phases and defects</li>
                  <li>Report bugs and errors to development teams</li>
                  <li>Help troubleshoot issues</li>
                  <li>Conduct post-release / post-implementation testing</li>
                </ul>
                <p><strong>Requirements:</strong></p>
                <ul>
                  <li>Minimum 1 year experience in software testing</li>
                  <li>Good English communication skills (Intermediate / Advanced)</li>
                  <li>Knowledge of software QA methodologies, tools and processes</li>
                </ul>
              </div>
            )}
          </div>

          {/* Similar Jobs */}
          <div className="card">
            <h2 className="similar-jobs__title">Similar jobs you can apply for</h2>
            {SIMILAR_JOBS.map((job, i) => (
              <SimilarJobCard key={i} {...job} />
            ))}
          </div>
        </main>

        {/* ── Right Sidebar ── */}
        <Sidebar />
      </div>

      <Footer />
    </div>
  );
}