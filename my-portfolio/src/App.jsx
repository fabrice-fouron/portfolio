import { useState, useEffect } from "react";
import resumeEn from "./assets/resume/FABRICE_RESUME_EN.pdf";
import resumeFr from "./assets/resume/FABRICE_RESUME_FR.pdf";
import Hobbies from "./components/Hobbies.jsx";

// ─── DATA ────────────────────────────────────────────────────────────────────

const DATA = {
  name: "Fabrice Fouron",
  title: "Full-Stack Developer",
  tagline: "Building things for the web.",
  email: "fouronfp05@gmail.com",
  linkedin: "https://linkedin.com/in/fabrice-fouron",
  resume: {
    en: resumeEn,
    fr: resumeFr,
  },
  about:
    "I'm a software developer passionate about technology, sports, and video games.",

  education: [
    {
      school: "Wentworth Institute of Technology",
      degree: "B.Sc. Computer Science",
      period: "2022 – 2025",
      location: "Boston, Massachusetts (USA)",
      notes: "",
    },
  ],

  experience: [
    {
      company: "Nayak Productions",
      logo: "/assets/nayak-productions.svg",
      role: "IT Developer",
      period: "September 2025 - Now",
      location: "",
      stack: [],
      bullets: ["Maintaining the company website"],
    },
    {
      company: "HOPES",
      logo: "/assets/HOPES_Logo.png",
      role: "Software Developer",
      period: "September 2024 - Now",
      location: "Remote",
      stack: ["React", "TailwindCSS", "Node.js", "AWS"],
      bullets: [
        "Implement numerous features course scheduling, calendar, usage tracking, and more",
        "Document all major features and changes made to the platform to accomodate and improve user experience ",
      ],
    },
    {
      company: "Sevita Health",
      logo: "/assets/Sevita-logo.png.webp",
      role: "Application Programming Analyst Intern",
      period: "January 2025 - May 2025",
      location: "Boston, Massachusetts (USA)",
      stack: ["Salesforce","Visualforce", "Apex", "Javascript", "SOQL"],
      bullets: [
        "Implemented custom features using Salesforce Apex and LWC that facilitates the use of the home care \
        software used by more than 30,000 users for a leading provider of home and community-based \
        specialty health care",
        "Improved the code coverage of the development and staging environments by 5%",
        "Collaborated with business analysts daily to meet requirements on various project"
      ],
    },
    {
      company: "Piantedosi Baking Company",
      logo: "/assets/Piantedosi-Logo.png.webp",
      role: "Information Technology Intern",
      period: "May 2024 - December 2024",
      location: "Malden, Massachusetts (USA)",
      stack: ["Python", "Flask", "MySQL"],
      bullets: [
        "Implemented a website for a bakery established in 1916, to go paperless while streamlining the data \
        entered on production lines, cutting management effort by 50% using Python/Flask/SQL",
        "Provided IT support to more than 30 employees"
      ],
    },
    {
      company: "Wentworth Institute of Technology",
      logo: "/assets/wentworth-logo.jpg",
      role: "Computer Science Tutor",
      period: "September 2024 - December 2024",
      location: "Boston, Massachusetts (USA)",
      stack: ["Java"],
      bullets: [
        "Met with Computer Science students to go over the material in various courses",
        "Provided asssistance in developing better approaches in problem solving"
      ],
    },
  ],

  projects: [
    {
      title: "TRACKR",
      description:
        "A platform for job application management with a recommendation feature based on user preferences.",
      stack: ["React", "Node.js", "MySQL"],
      github: "https://github.com/fabrice-fouron/trackr",
      live: null,
    },
    {
      title: "Video Streaming",
      description:
        "A video streaming platform for family and friends.",
      stack: ["React", "Node.js", "PostgreSQL"],
      github: null,
      live: null,
    },
    // {
    //   title: "Project 3",
    //   description: "A real-time dashboard built with WebSockets and React.",
    //   stack: ["React", "Socket.io", "Redis"],
    //   github: "https://github.com/you/project-gamma",
    //   live: null,
    // },
  ],
};

// ─── ICONS ───────────────────────────────────────────────────────────────────

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const IconExternal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const IconDocument = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function NavBar({ active }) {
  // const [scrolled, setScrolled] = useState(false);
  // useEffect(() => {
    // const onScroll = () => setScrolled(window.scrollY > 20);
  //   window.addEventListener("scroll", onScroll);
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, []);

  const links = ["about", "experience", "projects", "education", "contact"];

  const handleClick = (e, targetId) => {
    e.preventDefault();
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Mobile Top Navbar */}
      {/* <nav
        className={`lg:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-page/90 backdrop-blur-md border-b border-sage" : ""
        }`}
      >
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="font-mono text-forest font-bold tracking-widest text-sm uppercase">
            {DATA.name.split(" ")[0]}
          </span>
        </div>
      </nav> */}

      {/* Desktop Right Pane Navbar */}
      <nav className="hidden lg:flex fixed right-[max(0px,calc((100vw-90rem)/2))] top-0 bottom-0 w-48 z-50 flex-col justify-center p-4 bg-page/80 backdrop-blur-sm ">
        <ul className="flex flex-col gap-12">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                onClick={(e) => handleClick(e, l)}
                className={`flex items-center gap-3 transition-all group ${
                  active === l
                    ? "text-forest"
                    : "text-ink-soft hover:text-ink-deep"
                }`}
              >
                <div className={`h-px shrink-0 transition-all bg-current ${active === l ? "w-8" : "w-4 group-hover:w-8"}`} />
                <span className="font-mono text-sm uppercase tracking-[0.15em]">{l}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

function Tag({ label }) {
  return (
    <span className="px-2 py-0.5 rounded font-mono text-xs bg-mint/60 text-forest border border-sage">
      {label}
    </span>
  );
}

function Section({ id, label, children }) {
  return (
    <section id={id} className="py-24 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="font-mono text-2xl font-bold text-ink-deep uppercase tracking-widest">
            {label}
          </h2>
          <div className="flex-1 h-px bg-sage" />
        </div>
        {children}
      </div>
    </section>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

const HOBBIES_HASH = "#/about-me";

function Hero() {
  return (
    <section
      id="about"
      className="relative isolate min-h-screen flex flex-col justify-center px-6 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto w-full pt-24 flex flex-col lg:flex-row-reverse lg:items-center gap-10">
        <img
          src="/assets/profile-picture-web.jpg"
          alt={DATA.name}
          className="shrink-0 w-48 sm:w-64 xl:w-80 h-auto rounded-lg border-2 border-olive"
        />
        <div className="lg:flex-1">
          <p className="font-mono text-forest text-md mb-4 tracking-widest">
            Hi, my name is
          </p>
          <h1 className="text-6xl md:text-8xl font-black text-ink-deep leading-none tracking-tight mb-4">
            {DATA.name}
          </h1>
          <h2 className="text-3xl md:text-5xl font-black text-ink-soft leading-none mb-8">
            {DATA.title}
          </h2>
          <p className="text-ink-soft max-w-xl leading-relaxed mb-12 text-lg">
            {DATA.about}
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap gap-4 items-center">
            <LinksBubble />
            <a
              href={HOBBIES_HASH}
              className="flex items-center gap-2 px-5 py-3 bg-forest text-page font-bold text-sm rounded-full hover:bg-ink-deep transition-colors"
            >
              Learn more about me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Round button that expands on hover, keyboard focus or tap to show the links.
function LinksBubble() {
  const [open, setOpen] = useState(false);
  const linkClass =
    "flex items-center gap-1.5 px-2 sm:px-3 py-2 [&>svg]:hidden sm:[&>svg]:block rounded-full font-mono text-xs sm:text-sm text-forest whitespace-nowrap hover:bg-mint transition-colors";

  return (
    <div className="group flex items-center h-12 rounded-full border border-forest/50 bg-mint/40 hover:border-forest transition-colors">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Show LinkedIn and resume links"
        className="shrink-0 w-[46px] h-[46px] rounded-full flex items-center justify-center text-forest font-mono font-bold cursor-pointer"
      >
        FF
      </button>
      <div
        className={`flex items-center overflow-hidden transition-all duration-300 group-hover:max-w-md group-hover:opacity-100 group-hover:pr-2 group-focus-within:max-w-md group-focus-within:opacity-100 group-focus-within:pr-2 ${
          open ? "max-w-md opacity-100 pr-2" : "max-w-0 opacity-0"
        }`}
      >
        <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <IconLinkedIn /> LinkedIn
        </a>
        <a href={DATA.resume.en} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <IconDocument /> Resume (EN)
        </a>
        <a href={DATA.resume.fr} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <IconDocument /> CV (FR)
        </a>
      </div>
    </div>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function CompanyLogo({ company, logo }) {
  return (
    <div className="shrink-0 w-16 h-16 rounded-lg bg-white border border-sage flex items-center justify-center overflow-hidden p-1.5 transition-transform duration-300 origin-top-left group-hover:scale-[1.125]">
      {logo ? (
        <img src={logo} alt={`${company} logo`} className="max-w-full max-h-full object-contain" />
      ) : (
        <span className="font-mono font-bold text-ink-deep text-sm">
          {company.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div className="space-y-10">
        {DATA.experience.map((job, i) => (
          <div
            key={i}
            className="relative pl-6 border-l-2 border-sage hover:border-olive transition-colors group"
          >
            <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-sage group-hover:bg-olive transition-colors" />
            <div className="flex items-start gap-4 mb-3">
              <CompanyLogo company={job.company} logo={job.logo} />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="text-ink-deep font-bold text-xl">{job.role}</h3>
                  <span className="font-mono text-xs text-ink-soft">{job.period}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-forest font-mono text-sm font-bold">{job.company}</span>
                  {job.location && (
                    <>
                      <span className="text-ink-muted text-xs">·</span>
                      <span className="text-ink-soft text-sm">{job.location}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <ul className="space-y-1 mb-4">
              {job.bullets.map((b, j) => (
                <li key={j} className="text-ink-soft text-sm flex gap-2">
                  <span className="text-olive mt-0.5">▸</span> {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {job.stack.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────

function Projects() {
  return (
    <Section id="projects" label="Projects">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DATA.projects.map((p, i) => (
          <div
            key={i}
            className="flex flex-col p-6 bg-mint/30 border border-sage rounded-lg hover:border-olive transition-colors group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-ink-deep font-bold text-lg group-hover:text-forest transition-colors">
                {p.title}
              </h3>
              <div className="flex gap-3 text-ink-soft">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink-deep transition-colors">
                    <IconGitHub />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="hover:text-ink-deep transition-colors">
                    <IconExternal />
                  </a>
                )}
              </div>
            </div>
            <p className="text-ink-soft text-sm leading-relaxed flex-1 mb-4">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── EDUCATION ───────────────────────────────────────────────────────────────

function Education() {
  return (
    <Section id="education" label="Education">
      <div className="space-y-6">
        {DATA.education.map((e, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-mint/30 border border-sage rounded-lg hover:border-olive transition-colors"
          >
            <div>
              <h3 className="text-ink-deep font-bold text-xl mb-1">{e.school}</h3>
              <p className="text-forest font-mono text-sm">{e.degree}</p>
              {e.notes && <p className="text-ink-soft text-sm mt-1">{e.notes}</p>}
            </div>
            <div className="mt-4 md:mt-0 md:text-right">
              <p className="font-mono text-xs text-ink-soft">{e.period}</p>
              <p className="font-mono text-xs text-ink-muted">{e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <Section id="contact" label="Contact">
      <div className="text-center py-10">
        <p className="text-ink-soft max-w-md mx-auto mb-8 leading-relaxed">
          I'm currently open to new opportunities. Whether you have a question or just want to say hi — my inbox is open!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 border border-forest/50 text-forest rounded hover:border-forest hover:bg-mint/50 transition-colors"
          >
            <IconLinkedIn /> Connect on LinkedIn
          </a>
        </div>
        <div className="mt-12 flex justify-center gap-6 text-ink-muted text-sm font-mono">
          <a href={DATA.resume.en} className="hover:text-ink-deep transition-colors">Resume (EN)</a>
          <span>·</span>
          <a href={DATA.resume.fr} className="hover:text-ink-deep transition-colors">CV (FR)</a>
        </div>
      </div>
    </Section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-sage py-8 text-center">
      <p className="font-mono text-xs text-ink-muted">
        {DATA.name} © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [hash, setHash] = useState(window.location.hash);
  const onHobbies = hash === HOBBIES_HASH;

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Start the hobbies page at the top; restore the section when coming back.
  useEffect(() => {
    if (onHobbies) window.scrollTo(0, 0);
    else document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [onHobbies]);

  useEffect(() => {
    if (onHobbies) return;
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHobbies]);

  if (onHobbies) {
    return (
      <div className="bg-page text-ink-deep min-h-screen w-full selection:bg-mint selection:text-ink-deep">
        <Hobbies />
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-page text-ink-deep min-h-screen selection:bg-mint selection:text-ink-deep md:pl-24 lg:pr-48 max-w-[90rem] mx-auto">
      <NavBar active={activeSection} />
      <Hero />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
