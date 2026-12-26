import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { chapters, links, skillGroups } from "@/lib/profile";

type Phase = "cover" | "tour" | "done";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToChapter(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

const STEP_MS = 2400;

export function Portfolio() {
  const [phase, setPhase] = useState<Phase>("cover");
  const [coverOn, setCoverOn] = useState(true);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const drivingRef = useRef(false);
  pausedRef.current = paused;

  const chapter = chapters[index] ?? chapters[0];
  const touring = phase === "tour";

  function moveTo(id: string) {
    drivingRef.current = true;
    scrollToChapter(id);
    window.setTimeout(() => {
      drivingRef.current = false;
    }, prefersReducedMotion() ? 50 : 800);
  }

  useEffect(() => {
    document.body.style.overflow = coverOn ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [coverOn]);

  useEffect(() => {
    if (!touring || paused || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => {
      if (index >= chapters.length - 1) {
        setPhase("done");
        return;
      }
      const next = index + 1;
      setIndex(next);
      drivingRef.current = true;
      scrollToChapter(chapters[next].id);
      window.setTimeout(() => {
        drivingRef.current = false;
      }, prefersReducedMotion() ? 50 : 800);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [touring, paused, index]);

  useEffect(() => {
    if (phase === "cover") return;

    function handOff() {
      if (drivingRef.current) {
        drivingRef.current = false;
        window.scrollTo({ top: window.scrollY, behavior: "auto" });
      }
      if (!pausedRef.current) {
        pausedRef.current = true;
        setPaused(true);
      }
    }

    function onWheel() {
      handOff();
    }

    function onTouch() {
      handOff();
    }

    function onKey(event: KeyboardEvent) {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Escape") {
        setPhase("done");
      } else if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "PageDown" ||
        event.key === "PageUp" ||
        event.key === "Home" ||
        event.key === "End" ||
        event.key === " "
      ) {
        handOff();
      }
    }

    function step(delta: number) {
      pausedRef.current = true;
      setPaused(true);
      const next = Math.max(0, Math.min(chapters.length - 1, index + delta));
      setIndex(next);
      moveTo(chapters[next].id);
    }

    function onScroll() {
      if (drivingRef.current || !pausedRef.current) return;
      const line = window.innerHeight * 0.28;
      let current = 0;
      for (let i = 0; i < chapters.length; i++) {
        const el = document.getElementById(chapters[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = i;
      }
      setIndex((prev) => (prev === current ? prev : current));
    }

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [phase, index]);

  function go(nextIndex: number) {
    const clamped = Math.max(0, Math.min(chapters.length - 1, nextIndex));
    pausedRef.current = true;
    setPaused(true);
    setIndex(clamped);
    if (phase === "cover") {
      setCoverOn(false);
      setPhase("tour");
    }
    moveTo(chapters[clamped].id);
  }

  function openSite(withTour: boolean) {
    setCoverOn(false);
    setPaused(false);
    setIndex(0);
    setPhase(withTour ? "tour" : "done");
    if (withTour) window.setTimeout(() => moveTo("home"), 80);
  }

  function replay() {
    setPaused(false);
    setIndex(0);
    setPhase("cover");
    setCoverOn(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 py-3">
          <button
            type="button"
            onClick={() => go(0)}
            className="font-display text-lg text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            Gandla Tejesh
          </button>
          <a
            href={links.resume}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </div>
        <nav aria-label="Sections" className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-5 pb-3">
          {chapters.map((item, itemIndex) => {
            const current = touring && itemIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(itemIndex)}
                aria-current={current ? "true" : undefined}
                className={`shrink-0 rounded-full px-3 py-2 text-sm transition-colors duration-150 ${
                  current ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-5 pt-8 pb-52">
        <Hero active={touring && chapter.id === "home"} onWalk={() => openSite(true)} />
        <About active={touring && chapter.id === "about"} />
        <Skills active={touring && chapter.id === "skills"} />
        <Experience active={touring && chapter.id === "experience"} />
        <Projects active={touring && chapter.id === "projects"} />
        <Study active={touring && chapter.id === "study"} />
        <Contact active={touring && chapter.id === "contact"} />
        <footer className="mt-6 border-t border-line pt-6 text-sm text-muted">
          Gandla Tejesh · Bangalore · English, Hindi, Telugu
        </footer>
      </main>

      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface transition-transform duration-500 ${
          phase === "cover" ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <img src="/portrait.jpg" alt="" className="size-12 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium tracking-wide text-accent">
                {touring
                  ? paused
                    ? `${chapter.kicker} · ${chapter.label} · with you`
                    : `${chapter.kicker} · ${chapter.label}`
                  : "Walkthrough finished"}
              </p>
              <p aria-live="polite" className="mt-1 text-sm text-fg">
                {touring
                  ? chapter.line
                  : "Replay the intro if you want me to walk the page again."}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center justify-end gap-1">
            {touring ? (
              <>
                <IconButton label="Previous section" onClick={() => go(index - 1)} disabled={index === 0}>
                  <ChevronLeft className="size-5" />
                </IconButton>
                <IconButton
                  label={paused ? "Resume walkthrough" : "Pause walkthrough"}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
                </IconButton>
                <IconButton
                  label={index === chapters.length - 1 ? "Finish walkthrough" : "Next section"}
                  onClick={() => {
                    if (index >= chapters.length - 1) setPhase("done");
                    else go(index + 1);
                  }}
                >
                  <ChevronRight className="size-5" />
                </IconButton>
                <IconButton label="End walkthrough" onClick={() => setPhase("done")}>
                  <X className="size-5" />
                </IconButton>
              </>
            ) : (
              <IconButton label="Replay introduction" onClick={replay}>
                <RotateCcw className="size-5" />
              </IconButton>
            )}
          </div>
        </div>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-title"
        className={`fixed inset-0 z-40 overflow-y-auto bg-bg transition-transform duration-700 ${
          coverOn ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!coverOn}
        inert={coverOn ? undefined : true}
      >
        <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center gap-8 px-5 py-16">
          <div className="flex items-center gap-4">
            <img
              src="/portrait.jpg"
              alt="Portrait of Gandla Tejesh"
              className="size-20 rounded-full object-cover ring-2 ring-accent ring-offset-2 ring-offset-bg md:size-28"
            />
            <p className="text-sm font-medium tracking-widest text-accent uppercase">
              Portfolio walkthrough
            </p>
          </div>
          <div className="max-w-xl">
            <p id="intro-title" className="font-display text-5xl text-fg md:text-6xl">
              I'm Tejesh.
            </p>
            <p className="mt-4 text-lg text-fg">
              DevOps and cloud engineer in Bangalore. I containerize applications, automate
              delivery, and run them on AWS and Kubernetes.
            </p>
            <p className="mt-3 text-muted">
              I'll move through the sections quickly. Scroll whenever you want to read — I
              follow you, and I won't pull the page back.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              autoFocus
              onClick={() => openSite(true)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Play className="size-4" aria-hidden="true" />
              Open the site
            </button>
            <button
              type="button"
              onClick={() => openSite(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              Skip the walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex size-11 items-center justify-center rounded-full text-fg transition-transform duration-150 ease-out hover:bg-bg disabled:opacity-40 active:scale-[0.96]"
    >
      {children}
    </button>
  );
}

function Hero({ active, onWalk }: { active: boolean; onWalk: () => void }) {
  return (
    <section id="home" aria-labelledby="home-title" className="scroll-mt-28 pb-6">
      <p className="text-sm font-medium tracking-widest text-accent uppercase">
        DevOps & Cloud Engineer
      </p>
      <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end">
        <div className="min-w-0 flex-1">
          <h1 id="home-title" className="font-display text-5xl leading-none text-fg md:text-6xl">
            Gandla Tejesh
          </h1>
          <p className="mt-4 max-w-xl text-lg text-fg">
            Entry-level cloud and DevOps engineer with a Master of Computer Applications
            (2024–2026), currently in a six-month internship at BDreamz Global Solution,
            Bangalore.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {links.location} · Open to cloud and DevOps roles
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Github className="size-4" aria-hidden="true" />
              GitHub
            </a>
            <button
              type="button"
              onClick={onWalk}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Play className="size-4" aria-hidden="true" />
              Walk the page
            </button>
          </div>
        </div>
        <img
          src="/portrait.jpg"
          alt="Gandla Tejesh"
          className={`aspect-3/4 w-44 shrink-0 rounded-2xl object-cover md:w-60 ${
            active ? "ring-2 ring-accent ring-offset-4 ring-offset-bg" : ""
          }`}
        />
      </div>
    </section>
  );
}

function About({ active }: { active: boolean }) {
  return (
    <SectionShell id="about" kicker="02 — About" title="What I do" active={active}>
      <p className="max-w-2xl text-fg">
        Hands-on with AWS (EC2, S3, IAM, VPC), Linux, Docker, Kubernetes, Jenkins, GitHub
        Actions, Terraform, and Ansible. I have containerized applications and deployed them
        on Kubernetes and AWS EC2, and I write Python and Bash for automation. I also work
        with SQL and networking fundamentals.
      </p>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        <Stat value="8.37" label="MCA CGPA" />
        <Stat value="8.1" label="BCA CGPA" />
        <Stat value="6 mo" label="Internship" />
      </dl>
    </SectionShell>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-3 py-4">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl text-fg tabular-nums">{value}</dd>
    </div>
  );
}

function Skills({ active }: { active: boolean }) {
  return (
    <SectionShell id="skills" kicker="03 — Skills" title="Toolkit" active={active}>
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-medium text-accent">{group.title}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={`${group.title}-${item}`}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function Experience({ active }: { active: boolean }) {
  return (
    <SectionShell id="experience" kicker="04 — Experience" title="Internship" active={active}>
      <article className="rounded-2xl border border-line bg-surface p-5">
        <h3 className="font-display text-2xl text-fg">Cloud & DevOps Intern</h3>
        <p className="mt-1 text-fg">BDreamz Global Solution Pvt Ltd, Bangalore</p>
        <p className="mt-1 text-sm text-muted">May 2026 – Present · 6 months, ongoing</p>
        <p className="mt-4 text-sm font-medium text-accent">
          End-to-End DevOps Automation and Kubernetes Deployment
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-fg marker:text-accent">
          <li>Hands-on AWS infrastructure: EC2, VPC, IAM, and S3.</li>
          <li>Linux commands and system administration for troubleshooting.</li>
          <li>CI/CD with Jenkins, Maven, and GitHub, plus SonarQube for code quality.</li>
          <li>Containerized applications with Docker and orchestration on Kubernetes.</li>
          <li>Infrastructure with Terraform and configuration with Ansible.</li>
          <li>Python and Bash automation; monitoring with Prometheus and Grafana.</li>
        </ul>
      </article>
    </SectionShell>
  );
}

function Projects({ active }: { active: boolean }) {
  return (
    <SectionShell id="projects" kicker="05 — Projects" title="Shipped work" active={active}>
      <div className="grid gap-4">
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="font-display text-2xl text-fg">Online Book Store</h3>
          <p className="mt-1 text-sm text-muted">Containerization and Kubernetes deployment</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              Containerized a Java application with Docker and Docker Compose, and published
              images to Docker Hub.
            </li>
            <li>Deployed on Kubernetes with Deployments, Pods, and Services.</li>
            <li>
              GitHub Actions pipeline builds, pushes the image, and deploys the latest version
              after code changes.
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            Docker · Docker Compose · Kubernetes · GitHub Actions · Java · Docker Hub
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="font-display text-2xl text-fg">Django on AWS EC2</h3>
          <p className="mt-1 text-sm text-muted">June 2026 · Containerized deployment</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
            <li>Django and PostgreSQL with Docker Compose, app and database containers.</li>
            <li>Secrets and settings kept in a .env file. Custom images pushed to Docker Hub.</li>
            <li>
              Deployed on AWS EC2, including port conflicts and Compose installation, then
              verified live on the public IP.
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            Docker · Docker Compose · Django · PostgreSQL · AWS EC2 · GitHub · Docker Hub
          </p>
        </article>
      </div>
    </SectionShell>
  );
}

function Study({ active }: { active: boolean }) {
  return (
    <SectionShell id="study" kicker="06 — Study" title="Education" active={active}>
      <div className="grid gap-4">
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="font-display text-2xl text-fg">Master of Computer Applications</h3>
          <p className="mt-1 text-fg">Annamacharya Institute of Science and Technology, Tirupati</p>
          <p className="mt-1 text-sm text-muted tabular-nums">2024–2026 · CGPA 8.37</p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="font-display text-2xl text-fg">Bachelor of Computer Applications</h3>
          <p className="mt-1 text-fg">Mother Theresa Degree College, Palamaner</p>
          <p className="mt-1 text-sm text-muted tabular-nums">2021–2024 · CGPA 8.1</p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="font-display text-2xl text-fg">Certifications</h3>
          <ul className="mt-3 space-y-3 text-fg">
            <li>
              Cloud Computing — Besant Technologies. AWS, Linux, Docker, Kubernetes, Jenkins,
              Terraform, Ansible, Python, SQL, and networking fundamentals.
            </li>
            <li>SQL (Intermediate) — HackerRank. Java (Basic) — HackerRank.</li>
            <li className="break-all">
              MongoDB Overview: Core Concepts and Architecture. Credential
              81f3e10e-5a62-4509-b102e550ae5364dd.
            </li>
          </ul>
        </article>
      </div>
    </SectionShell>
  );
}

function Contact({ active }: { active: boolean }) {
  return (
    <SectionShell id="contact" kicker="07 — Contact" title="Say hello" active={active}>
      <p className="max-w-xl text-fg">
        Based in Bangalore. English at a professional level, Hindi fluent, Telugu native.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <ContactLink href={`mailto:${links.email}`} icon={<Mail className="size-4" />} label="Email" value={links.email} />
        <ContactLink href={links.phoneHref} icon={<Phone className="size-4" />} label="Phone" value={links.phoneDisplay} />
        <ContactLink href={links.linkedin} icon={<Linkedin className="size-4" />} label="LinkedIn" value="tejesh-gandla" external />
        <ContactLink href={links.github} icon={<Github className="size-4" />} label="GitHub" value="Tejesh00318" external />
      </ul>
      <a
        href={links.resume}
        download
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]"
      >
        <Download className="size-4" aria-hidden="true" />
        Download resume
      </a>
    </SectionShell>
  );
}

function ContactLink({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="flex min-h-11 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-transform duration-150 ease-out active:scale-[0.96]"
      >
        <span className="text-accent" aria-hidden="true">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-muted">{label}</span>
          <span className="block truncate text-sm text-fg">{value}</span>
        </span>
      </a>
    </li>
  );
}

function SectionShell({
  id,
  kicker,
  title,
  active,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-28 border-l-2 py-10 pl-5 transition-colors duration-300 ${
        active ? "border-accent" : "border-line"
      }`}
    >
      <p className="text-sm font-medium text-accent">{kicker}</p>
      <div className="mt-2 flex items-center gap-3">
        {active ? (
          <img
            src="/portrait.jpg"
            alt=""
            className="arrive size-10 shrink-0 rounded-full object-cover md:size-12"
          />
        ) : null}
        <h2 id={`${id}-title`} className="font-display text-3xl text-fg md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
