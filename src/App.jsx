import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Mail,
  Globe,
  Code2,
  BriefcaseBusiness,
  FileText,
  Moon,
  Sun,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  BarChart3,
  MousePointerClick,
  X,
} from "lucide-react";

const profile = {
  name: "Niwash Kumar Mandal",
  // username: '@niwash',
  bio: "Building things for the web ✨\\nDeveloper · Data Analytics · Tech Enthusiast",
  avatar: "./src/assets/avatar.jpg", // Paste your image URL here, e.g. https://example.com/me.jpg
  email: "niwashkumarmandal852@gmail.com",
};

const socials = [
  { name: "GitHub", icon: Github, url: "https://github.com/NiwashKumarMandal" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/niwashkumarmandal/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/niwash_mandal/",
  },
  { name: "X", icon: Twitter, url: "https://x.com/NiwashKumarM" },
];

const links = [
  // { title: 'My Portfolio', description: 'Explore my work and creations', icon: Globe, url: 'https://yourportfolio.com', tag: 'PORTFOLIO', color: 'violet' },
  {
    title: "GitHub Projects",
    description: "Code, experiments and repositories",
    icon: Github,
    url: "https://github.com/NiwashKumarMandal",
    tag: "DEVELOPMENT",
    color: "blue",
  },
  {
    title: "LinkedIn Profile",
    description: "Let’s connect professionally",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/niwashkumarmandal/",
    tag: "NETWORK",
    color: "cyan",
  },
  {
    title: "LeetCode Profile",
    description: "DSA practice, problem-solving and coding challenges",
    icon: Code2,
    url: "https://leetcode.com/u/NiwashKumarMandal/",
    tag: "CODING",
    color: "black",
  },
  {
    title: "My Resume",
    description: "Experience, skills and education",
    icon: FileText,
    url: "https://drive.google.com/file/d/1IYzRrBYWJqX_hb3Fcb1qMm3_QuowOZ6c/view?usp=sharing",
    tag: "RESUME",
    color: "orange",
  },
  // { title: 'Featured Projects', description: 'A few things I’ve been working on', icon: BriefcaseBusiness, url: 'https://yourportfolio.com/projects', tag: 'PROJECTS', color: 'pink' },
  {
    title: "Contact Me",
    description: "Have an idea? Let’s talk!",
    icon: Mail,
    url: `mailto:${profile.email}`,
    tag: "CONTACT",
    color: "green",
  },
];

const STORAGE_THEME = "my-links-theme";
const STORAGE_ANALYTICS = "my-links-clicks";

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem(STORAGE_THEME);
    return saved ? saved === "dark" : true;
  });
  const [copied, setCopied] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [clicks, setClicks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_ANALYTICS) || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME, dark ? "dark" : "light");
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ANALYTICS, JSON.stringify(clicks));
  }, [clicks]);

  const totalClicks = useMemo(
    () => Object.values(clicks).reduce((sum, n) => sum + n, 0),
    [clicks],
  );
  const sortedStats = useMemo(
    () =>
      links
        .map((link) => ({
          title: link.title,
          count: clicks[link.title] || 0,
        }))
        .sort((a, b) => b.count - a.count),
    [clicks],
  );

  const trackClick = (title) => {
    setClicks((prev) => ({ ...prev, [title]: (prev[title] || 0) + 1 }));
  };

  const copyProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy your profile URL:", window.location.href);
    }
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="noise" />

      <div className="content-wrap">
        <nav className="topbar enter enter-1">
          <a className="brand" href="#" aria-label="Home">
            <span className="brand-mark">
              <Sparkles size={17} />
            </span>
            <span>
              my<span className="brand-accent">links</span>
            </span>
          </a>
          <div className="nav-actions">
            <button
              className="icon-button"
              onClick={() => setDark((v) => !v)}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="share-button" onClick={copyProfile}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? "Copied!" : "Share profile"}</span>
            </button>
          </div>
        </nav>

        <section className="profile-section">
          <div className="avatar-wrap enter enter-2">
            <div className="avatar-ring">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.name} />
              ) : (
                <span className="avatar-initial">N</span>
              )}
            </div>
            <span className="online-dot" />
            <span className="orbit orbit-a" />
            <span className="orbit orbit-b" />
          </div>

          <div className="profile-copy enter enter-3">
            <div className="eyebrow">
              <span className="eyebrow-line" /> PERSONAL SPACE{" "}
              <span className="eyebrow-line" />
            </div>
            <h1>
              {profile.name}
              <span className="title-sparkle">✳</span>
            </h1>
            <p className="username">{profile.username}</p>
            <p className="bio">{profile.bio}</p>
          </div>

          <div className="social-row enter enter-4">
            {socials.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
                className="social-button"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </section>

        <section className="links-section">
          <div className="section-heading enter enter-4">
            <div>
              <p className="section-kicker">THE GOOD STUFF</p>
              <h2>
                Find me around <span>the web.</span>
              </h2>
            </div>
            <span className="link-count">
              {links.length} LINKS <ArrowDownRight size={14} />
            </span>
          </div>

          <div className="links-list">
            {links.map(
              ({ title, description, icon: Icon, url, tag, color }, index) => (
                <a
                  key={title}
                  href={url}
                  target={url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  onClick={() => trackClick(title)}
                  className={`link-card color-${color}`}
                  style={{ "--delay": `${index * 75}ms` }}
                >
                  <span className="link-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <span className="link-copy">
                    <span className="link-title-row">
                      <strong>{title}</strong>
                      <small>{tag}</small>
                    </span>
                    <span className="link-description">{description}</span>
                  </span>
                  <span className="link-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </a>
              ),
            )}
          </div>
        </section>

        <section className="contact-panel enter enter-5">
          <div className="contact-glow" />
          <div className="contact-content">
            <span className="contact-label">
              <Sparkles size={14} /> OPEN TO OPPORTUNITIES
            </span>
            <h2>
              Got something
              <br />
              cool in mind?
            </h2>
            <p>
              I’m always up for interesting projects, fresh ideas and good
              conversations.
            </p>
            <a className="contact-cta" href={`mailto:${profile.email}`}>
              Let’s talk <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="contact-decoration">
            <Mail size={76} strokeWidth={0.8} />
          </div>
        </section>

        <footer className="footer">
          <div className="footer-left">
            © {new Date().getFullYear()} {profile.name}
          </div>
          <div className="footer-center">
            MADE WITH <span>♥</span> AND A LITTLE CAFFEINE
          </div>
          <button className="stats-trigger" onClick={() => setShowStats(true)}>
            <BarChart3 size={14} /> Link stats
          </button>
        </footer>
      </div>

      {showStats && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowStats(false);
          }}
        >
          <section
            className="stats-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stats-title"
          >
            <div className="modal-header">
              <div>
                <p className="section-kicker">YOUR LOCAL ANALYTICS</p>
                <h2 id="stats-title">Link activity</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setShowStats(false)}
                aria-label="Close stats"
              >
                <X size={18} />
              </button>
            </div>
            <div className="total-stat">
              <MousePointerClick size={20} />
              <div>
                <strong>{totalClicks}</strong>
                <span>Total link clicks on this browser</span>
              </div>
            </div>
            <div className="stats-list">
              {sortedStats.map((item) => (
                <div className="stat-row" key={item.title}>
                  <span>{item.title}</span>
                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
            <p className="stats-note">
              These counts are saved only in this browser. They are not shared
              analytics and do not combine visits from other people or devices.
            </p>
            <button
              className="reset-button"
              onClick={() => {
                setClicks({});
              }}
            >
              Reset local stats
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
