import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Phone, c as Mail, d as Download, f as ChevronRight, i as Play, l as Linkedin, o as Pause, p as ChevronLeft, r as RotateCcw, s as MapPin, t as X, u as Github } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DwAAivq-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var chapters = [
	{
		id: "home",
		label: "Home",
		kicker: "01",
		line: "This is the front door. I build and deploy containerized applications on AWS and Kubernetes."
	},
	{
		id: "about",
		label: "About",
		kicker: "02",
		line: "I'm an entry-level cloud and DevOps engineer, finishing my MCA and a six-month internship in Bangalore."
	},
	{
		id: "skills",
		label: "Skills",
		kicker: "03",
		line: "Day to day that means AWS, Docker, Kubernetes, Jenkins, GitHub Actions, Terraform, and Ansible."
	},
	{
		id: "experience",
		label: "Experience",
		kicker: "04",
		line: "At BDreamz I work the full path: cloud, CI, containers, infrastructure, and monitoring."
	},
	{
		id: "projects",
		label: "Projects",
		kicker: "05",
		line: "Two things I shipped: a Java book store on Kubernetes, and Django with Postgres on EC2."
	},
	{
		id: "study",
		label: "Study",
		kicker: "06",
		line: "MCA at 8.37, BCA at 8.1, plus a cloud certification and HackerRank SQL and Java."
	},
	{
		id: "contact",
		label: "Contact",
		kicker: "07",
		line: "That's the tour. I'm in Bangalore — email, phone, LinkedIn, and GitHub are all here."
	}
];
var skillGroups = [
	{
		title: "Cloud",
		items: [
			"AWS EC2",
			"S3",
			"IAM",
			"VPC",
			"RDS",
			"CloudWatch",
			"Lambda",
			"SNS"
		]
	},
	{
		title: "DevOps & CI/CD",
		items: [
			"Docker",
			"Docker Compose",
			"Kubernetes",
			"Jenkins",
			"GitHub Actions",
			"Maven",
			"SonarQube",
			"Git",
			"GitHub"
		]
	},
	{
		title: "Infrastructure",
		items: [
			"Terraform",
			"Ansible",
			"Prometheus",
			"Grafana"
		]
	},
	{
		title: "Systems & scripting",
		items: [
			"Linux",
			"Ubuntu",
			"Windows",
			"Bash",
			"Python"
		]
	},
	{
		title: "Programming & web",
		items: [
			"Python",
			"Java",
			"C",
			"R",
			"Flask",
			"HTML",
			"CSS",
			"JavaScript"
		]
	},
	{
		title: "Data & fundamentals",
		items: [
			"PostgreSQL",
			"MySQL",
			"SQL",
			"Networking",
			"TCP/IP",
			"SDLC",
			"OOPs"
		]
	}
];
var links = {
	email: "tejeshg92@gmail.com",
	phoneDisplay: "+91 87901 64356",
	phoneHref: "tel:+918790164356",
	linkedin: "https://linkedin.com/in/tejesh-gandla-1951b1236",
	github: "https://github.com/Tejesh00318",
	resume: "/resume.pdf",
	location: "Bangalore, Karnataka"
};
function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function scrollToChapter(id) {
	document.getElementById(id)?.scrollIntoView({
		behavior: prefersReducedMotion() ? "auto" : "smooth",
		block: "start"
	});
}
function Portfolio() {
	const [phase, setPhase] = (0, import_react.useState)("cover");
	const [coverOn, setCoverOn] = (0, import_react.useState)(true);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const chapter = chapters[index] ?? chapters[0];
	const touring = phase === "tour";
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = coverOn ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [coverOn]);
	(0, import_react.useEffect)(() => {
		if (!touring || paused || prefersReducedMotion()) return;
		const timer = window.setTimeout(() => {
			if (index >= chapters.length - 1) {
				setPhase("done");
				return;
			}
			const next = index + 1;
			setIndex(next);
			scrollToChapter(chapters[next].id);
		}, 7e3);
		return () => window.clearTimeout(timer);
	}, [
		touring,
		paused,
		index
	]);
	(0, import_react.useEffect)(() => {
		if (!touring) return;
		function onKey(event) {
			const target = event.target;
			if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
			if (event.key === "ArrowRight") {
				event.preventDefault();
				step(1);
			} else if (event.key === "ArrowLeft") {
				event.preventDefault();
				step(-1);
			} else if (event.key === "Escape") setPhase("done");
		}
		function step(delta) {
			const next = Math.max(0, Math.min(chapters.length - 1, index + delta));
			setIndex(next);
			scrollToChapter(chapters[next].id);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [touring, index]);
	function go(nextIndex) {
		const clamped = Math.max(0, Math.min(chapters.length - 1, nextIndex));
		setIndex(clamped);
		if (phase === "cover") {
			setCoverOn(false);
			setPhase("tour");
		}
		scrollToChapter(chapters[clamped].id);
	}
	function openSite(withTour) {
		setCoverOn(false);
		setPaused(false);
		setIndex(0);
		setPhase(withTour ? "tour" : "done");
		if (withTour) window.setTimeout(() => scrollToChapter("home"), 80);
	}
	function replay() {
		setPaused(false);
		setIndex(0);
		setPhase("cover");
		setCoverOn(true);
		window.scrollTo({
			top: 0,
			behavior: "auto"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#home",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go(0),
						className: "font-display text-lg text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
						children: "Gandla Tejesh"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: links.resume,
						download: true,
						className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "size-4",
							"aria-hidden": "true"
						}), "Resume"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Sections",
					className: "mx-auto flex max-w-3xl gap-1 overflow-x-auto px-5 pb-3",
					children: chapters.map((item, itemIndex) => {
						const current = touring && itemIndex === index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => go(itemIndex),
							"aria-current": current ? "true" : void 0,
							className: `shrink-0 rounded-full px-3 py-2 text-sm transition-colors duration-150 ${current ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"}`,
							children: item.label
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-5 pt-8 pb-52",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
						active: touring && chapter.id === "home",
						onWalk: () => openSite(true)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, { active: touring && chapter.id === "about" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, { active: touring && chapter.id === "skills" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, { active: touring && chapter.id === "experience" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, { active: touring && chapter.id === "projects" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Study, { active: touring && chapter.id === "study" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, { active: touring && chapter.id === "contact" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "mt-6 border-t border-line pt-6 text-sm text-muted",
						children: "Gandla Tejesh · Bangalore · English, Hindi, Telugu"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface transition-transform duration-500 ${phase === "cover" ? "translate-y-full" : "translate-y-0"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-3xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/portrait.jpg",
							alt: "",
							className: "size-12 shrink-0 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-wide text-accent",
								children: touring ? `${chapter.kicker} · ${chapter.label}` : "Walkthrough finished"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"aria-live": "polite",
								className: "mt-1 text-sm text-fg",
								children: touring ? chapter.line : "Replay the intro if you want me to walk the page again."
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex shrink-0 items-center justify-end gap-1",
						children: touring ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "Previous section",
								onClick: () => go(index - 1),
								disabled: index === 0,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: paused ? "Resume walkthrough" : "Pause walkthrough",
								onClick: () => setPaused((value) => !value),
								children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: index === chapters.length - 1 ? "Finish walkthrough" : "Next section",
								onClick: () => {
									if (index >= chapters.length - 1) setPhase("done");
									else go(index + 1);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: "End walkthrough",
								onClick: () => setPhase("done"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Replay introduction",
							onClick: replay,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-5" })
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "intro-title",
				className: `fixed inset-0 z-40 overflow-y-auto bg-bg transition-transform duration-700 ${coverOn ? "translate-y-0" : "-translate-y-full"}`,
				"aria-hidden": !coverOn,
				inert: coverOn ? void 0 : true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex min-h-full max-w-3xl flex-col justify-center gap-8 px-5 py-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/portrait.jpg",
								alt: "Portrait of Gandla Tejesh",
								className: "size-20 rounded-full object-cover ring-2 ring-accent ring-offset-2 ring-offset-bg md:size-28"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium tracking-widest text-accent uppercase",
								children: "Portfolio walkthrough"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									id: "intro-title",
									className: "font-display text-5xl text-fg md:text-6xl",
									children: "I'm Tejesh."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-lg text-fg",
									children: "DevOps and cloud engineer in Bangalore. I containerize applications, automate delivery, and run them on AWS and Kubernetes."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-muted",
									children: "I'll open the site and move through every section with you — about, skills, internship, projects, study, then how to reach me."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								autoFocus: true,
								onClick: () => openSite(true),
								className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Open the site"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openSite(false),
								className: "inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: "Skip the walkthrough"
							})]
						})
					]
				})
			})
		]
	});
}
function IconButton({ label, onClick, disabled, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		disabled,
		className: "inline-flex size-11 items-center justify-center rounded-full text-fg transition-transform duration-150 ease-out hover:bg-bg disabled:opacity-40 active:scale-[0.96]",
		children
	});
}
function Hero({ active, onWalk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		"aria-labelledby": "home-title",
		className: "scroll-mt-28 pb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium tracking-widest text-accent uppercase",
			children: "DevOps & Cloud Engineer"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-8 md:flex-row md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						id: "home-title",
						className: "font-display text-5xl leading-none text-fg md:text-6xl",
						children: "Gandla Tejesh"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-lg text-fg",
						children: "Entry-level cloud and DevOps engineer with a Master of Computer Applications (2024–2026), currently in a six-month internship at BDreamz Global Solution, Bangalore."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex items-center gap-2 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								className: "size-4 shrink-0",
								"aria-hidden": "true"
							}),
							links.location,
							" · Open to cloud and DevOps roles"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `mailto:${links.email}`,
								className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Email"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: links.github,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {
									className: "size-4",
									"aria-hidden": "true"
								}), "GitHub"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onWalk,
								className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Walk the page"]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/portrait.jpg",
				alt: "Gandla Tejesh",
				className: `aspect-3/4 w-44 shrink-0 rounded-2xl object-cover md:w-60 ${active ? "ring-2 ring-accent ring-offset-4 ring-offset-bg" : ""}`
			})]
		})]
	});
}
function About({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionShell, {
		id: "about",
		kicker: "02 — About",
		title: "What I do",
		active,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-2xl text-fg",
			children: "Hands-on with AWS (EC2, S3, IAM, VPC), Linux, Docker, Kubernetes, Jenkins, GitHub Actions, Terraform, and Ansible. I have containerized applications and deployed them on Kubernetes and AWS EC2, and I write Python and Bash for automation. I also work with SQL and networking fundamentals."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-6 grid grid-cols-3 gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					value: "8.37",
					label: "MCA CGPA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					value: "8.1",
					label: "BCA CGPA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					value: "6 mo",
					label: "Internship"
				})
			]
		})]
	});
}
function Stat({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-line bg-surface px-3 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-display text-2xl text-fg tabular-nums",
			children: value
		})]
	});
}
function Skills({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
		id: "skills",
		kicker: "03 — Skills",
		title: "Toolkit",
		active,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2",
			children: skillGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-medium text-accent",
				children: group.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex flex-wrap gap-2",
				children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg",
					children: item
				}, `${group.title}-${item}`))
			})] }, group.title))
		})
	});
}
function Experience({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
		id: "experience",
		kicker: "04 — Experience",
		title: "Internship",
		active,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-2xl border border-line bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl text-fg",
					children: "Cloud & DevOps Intern"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-fg",
					children: "BDreamz Global Solution Pvt Ltd, Bangalore"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "May 2026 – Present · 6 months, ongoing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm font-medium text-accent",
					children: "End-to-End DevOps Automation and Kubernetes Deployment"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 text-fg marker:text-accent",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Hands-on AWS infrastructure: EC2, VPC, IAM, and S3." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Linux commands and system administration for troubleshooting." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "CI/CD with Jenkins, Maven, and GitHub, plus SonarQube for code quality." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Containerized applications with Docker and orchestration on Kubernetes." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Infrastructure with Terraform and configuration with Ansible." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Python and Bash automation; monitoring with Prometheus and Grafana." })
					]
				})
			]
		})
	});
}
function Projects({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
		id: "projects",
		kicker: "05 — Projects",
		title: "Shipped work",
		active,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl text-fg",
						children: "Online Book Store"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Containerization and Kubernetes deployment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 list-disc space-y-2 pl-5 marker:text-accent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Containerized a Java application with Docker and Docker Compose, and published images to Docker Hub." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Deployed on Kubernetes with Deployments, Pods, and Services." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GitHub Actions pipeline builds, pushes the image, and deploys the latest version after code changes." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "Docker · Docker Compose · Kubernetes · GitHub Actions · Java · Docker Hub"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl text-fg",
						children: "Django on AWS EC2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "June 2026 · Containerized deployment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 list-disc space-y-2 pl-5 marker:text-accent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Django and PostgreSQL with Docker Compose, app and database containers." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Secrets and settings kept in a .env file. Custom images pushed to Docker Hub." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Deployed on AWS EC2, including port conflicts and Compose installation, then verified live on the public IP." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "Docker · Docker Compose · Django · PostgreSQL · AWS EC2 · GitHub · Docker Hub"
					})
				]
			})]
		})
	});
}
function Study({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionShell, {
		id: "study",
		kicker: "06 — Study",
		title: "Education",
		active,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-line bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl text-fg",
							children: "Master of Computer Applications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-fg",
							children: "Annamacharya Institute of Science and Technology, Tirupati"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted tabular-nums",
							children: "2024–2026 · CGPA 8.37"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-line bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl text-fg",
							children: "Bachelor of Computer Applications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-fg",
							children: "Mother Theresa Degree College, Palamaner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted tabular-nums",
							children: "2021–2024 · CGPA 8.1"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-line bg-surface p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl text-fg",
						children: "Certifications"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-3 text-fg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cloud Computing — Besant Technologies. AWS, Linux, Docker, Kubernetes, Jenkins, Terraform, Ansible, Python, SQL, and networking fundamentals." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "SQL (Intermediate) — HackerRank. Java (Basic) — HackerRank." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "break-all",
								children: "MongoDB Overview: Core Concepts and Architecture. Credential 81f3e10e-5a62-4509-b102e550ae5364dd."
							})
						]
					})]
				})
			]
		})
	});
}
function Contact({ active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionShell, {
		id: "contact",
		kicker: "07 — Contact",
		title: "Say hello",
		active,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-fg",
				children: "Based in Bangalore. English at a professional level, Hindi fluent, Telugu native."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-6 grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLink, {
						href: `mailto:${links.email}`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }),
						label: "Email",
						value: links.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLink, {
						href: links.phoneHref,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }),
						label: "Phone",
						value: links.phoneDisplay
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLink, {
						href: links.linkedin,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { className: "size-4" }),
						label: "LinkedIn",
						value: "tejesh-gandla",
						external: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactLink, {
						href: links.github,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "size-4" }),
						label: "GitHub",
						value: "Tejesh00318",
						external: true
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: links.resume,
				download: true,
				className: "mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-accent-fg transition-transform duration-150 ease-out active:scale-[0.96]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
					className: "size-4",
					"aria-hidden": "true"
				}), "Download resume"]
			})
		]
	});
}
function ContactLink({ href, icon, label, value, external }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		target: external ? "_blank" : void 0,
		rel: external ? "noreferrer" : void 0,
		className: "flex min-h-11 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-transform duration-150 ease-out active:scale-[0.96]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-accent",
			"aria-hidden": "true",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm text-fg",
				children: value
			})]
		})]
	}) });
}
function SectionShell({ id, kicker, title, active, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		"aria-labelledby": `${id}-title`,
		className: `scroll-mt-28 border-l-2 py-10 pl-5 transition-colors duration-300 ${active ? "border-accent" : "border-line"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-accent",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex items-center gap-3",
				children: [active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/portrait.jpg",
					alt: "",
					className: "arrive size-10 shrink-0 rounded-full object-cover md:size-12"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: `${id}-title`,
					className: "font-display text-3xl text-fg md:text-4xl",
					children: title
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children
			})
		]
	});
}
var SplitComponent = Portfolio;
export { SplitComponent as component };
