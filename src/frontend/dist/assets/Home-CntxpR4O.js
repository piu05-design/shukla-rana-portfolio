import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, r as reactExports, X, B as Button, L as Link, Y as Youtube, I as Instagram } from "./index-1C2OYTDk.js";
import { S as SectionHeading } from "./SectionHeading-DRiTcmIN.js";
import { u as useCreatePaymentIntent } from "./usePayments-C-cDsBF6.js";
import { C as CircleCheck } from "./backend-CQ4vI7g1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode);
const CATEGORY_LABELS = {
  creativeFiction: "Creative Fiction",
  blog: "Blog Posts",
  youtube: "YouTube Scripts",
  instagram: "Instagram Content",
  caseStudy: "Case Studies"
};
const CATEGORY_COLORS = {
  creativeFiction: "bg-primary/10 text-primary border-primary/20",
  blog: "bg-accent/10 text-accent border-accent/20",
  youtube: "bg-destructive/10 text-destructive border-destructive/20",
  instagram: "bg-secondary text-secondary-foreground border-border",
  caseStudy: "bg-muted text-muted-foreground border-border"
};
function Badge({
  children,
  category,
  variant = "default",
  className
}) {
  if (category) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
          CATEGORY_COLORS[category],
          className
        ),
        children: CATEGORY_LABELS[category]
      }
    );
  }
  const variantClasses = {
    default: "bg-muted text-muted-foreground border-border",
    outline: "bg-transparent text-foreground border-border",
    accent: "bg-primary/15 text-primary border-primary/30",
    primary: "bg-primary/15 text-primary border-primary/30"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantClasses[variant],
        className
      ),
      children
    }
  );
}
function BookNowModal({
  isOpen,
  projectType,
  onClose,
  onSubmit,
  isLoading = false
}) {
  const [clientName, setClientName] = reactExports.useState("");
  const [clientEmail, setClientEmail] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("100");
  const [errors, setErrors] = reactExports.useState({});
  const firstInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (isOpen) {
      setClientName("");
      setClientEmail("");
      setAmount("100");
      setErrors({});
      setTimeout(() => {
        var _a;
        return (_a = firstInputRef.current) == null ? void 0 : _a.focus();
      }, 50);
    }
  }, [isOpen]);
  reactExports.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const clearError = (field) => {
    setErrors((prev) => {
      const next = { ...prev };
      next[field] = "";
      return next;
    });
  };
  const validate = () => {
    const next = {};
    if (!clientName.trim()) next.clientName = "Name is required.";
    if (!clientEmail.trim()) {
      next.clientEmail = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
      next.clientEmail = "Please enter a valid email address.";
    }
    const amt = Number(amount);
    if (!amount || Number.isNaN(amt)) {
      next.amount = "Please enter a quote amount.";
    } else if (amt < 100) {
      next.amount = "Minimum project quote is $100.";
    } else if (amt > 9999) {
      next.amount = "Maximum quote amount is $9,999.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      projectType,
      amount: Number(amount)
    });
  };
  const handleBackdropKey = (e) => {
    if (e.key === "Enter" || e.key === " ") onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      "data-ocid": "book_now.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-background/80 backdrop-blur-sm",
            onClick: onClose,
            onKeyDown: handleBackdropKey,
            role: "button",
            tabIndex: -1,
            "aria-label": "Close modal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "dialog",
          {
            open: true,
            "aria-labelledby": "book-now-title",
            "aria-modal": "true",
            className: "relative z-10 w-full max-w-md bg-card border border-border rounded-2xl shadow-elevated overflow-hidden p-0 m-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gradient-gold h-1 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between px-6 pt-5 pb-4 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      id: "book-now-title",
                      className: "font-display text-xl font-semibold text-foreground",
                      children: "Book a Project"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: projectType }),
                    " ",
                    "— Starting at $100"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    "aria-label": "Close booking modal",
                    "data-ocid": "book_now.close_button",
                    className: "w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: handleSubmit,
                  className: "px-6 py-5 space-y-4",
                  noValidate: true,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "modal-name",
                          className: "text-sm font-medium text-foreground",
                          children: [
                            "Your Name ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: firstInputRef,
                          id: "modal-name",
                          type: "text",
                          value: clientName,
                          onChange: (e) => setClientName(e.target.value),
                          onBlur: () => {
                            if (!clientName.trim()) {
                              setErrors((p) => ({ ...p, clientName: "Name is required." }));
                            } else {
                              clearError("clientName");
                            }
                          },
                          placeholder: "Priya Mehta",
                          autoComplete: "name",
                          "data-ocid": "book_now.name_input",
                          className: "w-full bg-background border border-input rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                        }
                      ),
                      errors.clientName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "book_now.name_field_error",
                          children: errors.clientName
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "modal-email",
                          className: "text-sm font-medium text-foreground",
                          children: [
                            "Email Address ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "modal-email",
                          type: "email",
                          value: clientEmail,
                          onChange: (e) => setClientEmail(e.target.value),
                          onBlur: () => {
                            if (!clientEmail.trim()) {
                              setErrors((p) => ({
                                ...p,
                                clientEmail: "Email is required."
                              }));
                            } else {
                              clearError("clientEmail");
                            }
                          },
                          placeholder: "you@company.com",
                          autoComplete: "email",
                          "data-ocid": "book_now.email_input",
                          className: "w-full bg-background border border-input rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                        }
                      ),
                      errors.clientEmail && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "book_now.email_field_error",
                          children: errors.clientEmail
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "modal-project",
                          className: "text-sm font-medium text-foreground",
                          children: "Project Type"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "modal-project",
                          type: "text",
                          value: projectType,
                          readOnly: true,
                          "data-ocid": "book_now.project_type_input",
                          className: "w-full bg-muted border border-border rounded-lg px-3.5 py-2.5 text-sm text-muted-foreground cursor-default"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "modal-amount",
                          className: "text-sm font-medium text-foreground",
                          children: [
                            "Quote Amount (USD) ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-semibold pointer-events-none", children: "$" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "modal-amount",
                            type: "number",
                            value: amount,
                            onChange: (e) => setAmount(e.target.value),
                            onBlur: () => {
                              const amt = Number(amount);
                              if (Number.isNaN(amt) || amt < 100) {
                                setErrors((p) => ({ ...p, amount: "Minimum is $100." }));
                              } else {
                                clearError("amount");
                              }
                            },
                            min: 100,
                            max: 9999,
                            placeholder: "100",
                            "data-ocid": "book_now.amount_input",
                            className: "w-full bg-background border border-input rounded-lg pl-7 pr-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Minimum $100 · Maximum $9,999 per project" }),
                      errors.amount && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "book_now.amount_field_error",
                          children: errors.amount
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          size: "md",
                          onClick: onClose,
                          className: "flex-1",
                          "data-ocid": "book_now.cancel_button",
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          variant: "hire",
                          size: "md",
                          disabled: isLoading,
                          className: "flex-1",
                          "data-ocid": "book_now.submit_button",
                          children: isLoading ? "Processing…" : "Proceed to Payment"
                        }
                      )
                    ] }),
                    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-center text-muted-foreground",
                        "data-ocid": "book_now.loading_state",
                        children: "Connecting to secure payment…"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const specializations = [
  {
    icon: BookOpen,
    key: "creativeFiction",
    title: "Creative Fiction",
    sampleTitle: "The Brand Myth",
    description: "Emotionally resonant narratives that build brand identity and captivate readers who never forget your story."
  },
  {
    icon: FileText,
    key: "blog",
    title: "Blog Posts",
    sampleTitle: "10x Your Organic Traffic",
    description: "SEO-optimized articles that educate, engage, and convert your target audience into loyal readers."
  },
  {
    icon: Youtube,
    key: "youtube",
    title: "YouTube Scripts",
    sampleTitle: "Hook-Driven Video Scripts",
    description: "Watch-worthy scripts that keep viewers engaged from the first second and drive channel growth."
  },
  {
    icon: Instagram,
    key: "instagram",
    title: "Instagram Content",
    sampleTitle: "30-Day Content Calendar",
    description: "Scroll-stopping captions and content strategies that build loyal communities and generate saves."
  },
  {
    icon: ChartNoAxesColumn,
    key: "caseStudy",
    title: "Case Studies",
    sampleTitle: "From Zero to $1M ARR",
    description: "Data-driven success stories that prove ROI and convert skeptical enterprise buyers into paying clients."
  }
];
const caseStudies = [
  {
    id: 1,
    tag: "SaaS Blog Strategy",
    title: "How I Took a Startup's Blog from Ghost Town to Lead Machine",
    challenge: "A promising SaaS tool had zero organic presence. Their in-house blog posts read like engineering documentation — dry, keyword-stuffed, and completely unshared. Monthly sessions: 200.",
    steps: [
      {
        label: "Research",
        detail: "Audience persona mapping, competitor gap analysis, 40-keyword cluster built around buyer intent."
      },
      {
        label: "Draft",
        detail: "Human-first editorial voice, storytelling intros, strategic internal linking, and conversion CTAs at each stage of the funnel."
      },
      {
        label: "Refine",
        detail: "Two revision rounds with SEO tooling, readability scoring, and client feedback loops before publish."
      }
    ],
    before: "200 monthly sessions. 0 backlinks. Blog posts sitting at page 8 of Google with no shares and a 91% bounce rate.",
    after: "6-month content transformation with SEO-optimized editorial calendar, human-first storytelling, and strategic CTAs across every piece.",
    metrics: [
      { value: "+125%", label: "Traffic Increase" },
      { value: "+74%", label: "Lead Generation" },
      { value: "14K", label: "Monthly Sessions" }
    ],
    testimonial: {
      quote: "Shukla transformed our blog from a dead page to our #1 lead source. We went from 0 to 12,000 monthly readers in 6 months.",
      author: "Priya Mehta",
      role: "Founder, GrowthStack"
    }
  },
  {
    id: 2,
    tag: "YouTube Scripting",
    title: "Scripting a Creator to 50K Subscribers Ahead of Schedule",
    challenge: "A tech YouTube channel with great ideas but poor retention. Average watch time was 2.1 minutes on 12-minute videos — viewers were dropping off at the intro.",
    steps: [
      {
        label: "Research",
        detail: "Retention curve analysis, competitor video audit, and identifying the 3 hook structures that perform best in the tech niche."
      },
      {
        label: "Draft",
        detail: "Tight 30-second hooks, pattern-interrupt story beats every 90 seconds, and momentum-building cliffhangers before ad breaks."
      },
      {
        label: "Refine",
        detail: "Script read-throughs for cadence, pacing annotations for the editor, and A/B testing two thumbnail concepts per video."
      }
    ],
    before: "2.1-min average watch time. 12% click-through rate. Subscriber growth stalled at 18K for 5 consecutive months.",
    after: "New scripting formula applied to 8 videos over 3 months, combining story arcs with information delivery and strategic retention hooks.",
    metrics: [
      { value: "2×", label: "Watch Time" },
      { value: "50K", label: "Subscribers" },
      { value: "+31%", label: "CTR Uplift" }
    ],
    testimonial: {
      quote: "Her YouTube scripts doubled our watch time and we crossed 50K subscribers ahead of schedule. Incredible storytelling instincts.",
      author: "Rahul Sharma",
      role: "Creator, TechTalks India"
    }
  },
  {
    id: 3,
    tag: "B2B Case Study",
    title: "One Case Study That Closed 3 Enterprise Deals",
    challenge: "A B2B SaaS company was losing late-stage deals because prospects couldn't see the concrete ROI. Their existing case study was a 2-page PDF with no data and a generic testimonial.",
    steps: [
      {
        label: "Research",
        detail: "Deep-dive interviews with customer success team, 12-month performance data extraction, and competitor case study benchmarking."
      },
      {
        label: "Draft",
        detail: "Narrative-first structure: emotional challenge → strategic partnership → data-backed transformation → future vision."
      },
      {
        label: "Refine",
        detail: "Legal review, pull-quote optimization, and design-ready formatting with callout boxes for key metrics."
      }
    ],
    before: "A thin 2-page PDF with vague language, no quantified results, and a generic quote. Closed 0 enterprise deals attributable to content in Q1.",
    after: "A 6-page narrative case study with rich data, executive quotes, timeline infographic, and ROI calculator — used in every enterprise pitch.",
    metrics: [
      { value: "3", label: "Deals Closed" },
      { value: "+200%", label: "Deal Velocity" },
      { value: "₹2.4Cr", label: "Pipeline Value" }
    ],
    testimonial: {
      quote: "The case study she wrote for us closed 3 enterprise deals. The ROI narrative was spot-on and deeply researched.",
      author: "Ananya Iyer",
      role: "Head of Marketing, B2B SaaS Co."
    }
  }
];
const skills = [
  "Brand Storytelling",
  "SEO Blog Writing",
  "YouTube Scripting",
  "Instagram Copy",
  "Case Study Writing",
  "Conversion Copywriting",
  "Content Strategy",
  "Research & Interviews"
];
const testimonials = [
  {
    quote: "Shukla transformed our blog from a dead page to our #1 lead source. We went from 0 to 12,000 monthly readers in 6 months.",
    author: "Priya Mehta",
    role: "Founder, GrowthStack",
    metric: "+12K readers"
  },
  {
    quote: "Her YouTube scripts doubled our watch time and we crossed 50K subscribers ahead of schedule. Incredible storytelling instincts.",
    author: "Rahul Sharma",
    role: "Creator, TechTalks India",
    metric: "2× watch time"
  },
  {
    quote: "The case study she wrote for us closed 3 enterprise deals. The ROI narrative was spot-on and deeply researched.",
    author: "Ananya Iyer",
    role: "Head of Marketing, B2B SaaS Co.",
    metric: "3 deals closed"
  }
];
function Home() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [selectedProjectType, setSelectedProjectType] = reactExports.useState("");
  const createPaymentIntent = useCreatePaymentIntent();
  const openBookNow = (projectType) => {
    setSelectedProjectType(projectType);
    setModalOpen(true);
  };
  const handleBookNowSubmit = async (data) => {
    try {
      const checkoutUrl = await createPaymentIntent.mutateAsync(data);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "hero",
        className: "relative overflow-hidden bg-background",
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "pointer-events-none absolute inset-0 opacity-10",
              "aria-hidden": "true",
              style: {
                background: "radial-gradient(ellipse 60% 50% at 70% 40%, oklch(0.75 0.16 85), transparent)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-28 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-eyebrow mb-4", children: "Premium Content Writer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-foreground leading-tight text-balance mb-6", children: [
                "Words That",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary italic", children: "Win Clients," }),
                " Grow Brands & Spark Ideas."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed mb-8", children: "Helping brands tell compelling stories, engage audiences, and drive measurable growth — through creative fiction, blog posts, YouTube scripts, Instagram content & case studies." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "hire",
                    size: "lg",
                    "data-ocid": "home.hero_hire_button",
                    children: [
                      "Hire Me & Start Growing",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#portfolio", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "lg",
                    "data-ocid": "home.hero_portfolio_button",
                    children: "View My Work"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap gap-6 pt-8 border-t border-border", children: [
                { value: "50+", label: "Brands Served" },
                { value: "500+", label: "Articles Written" },
                { value: "3M+", label: "Words Published" }
              ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: stat.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
              ] }, stat.label)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex justify-center lg:justify-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-80 h-96 md:w-[22rem] md:h-[28rem] rounded-2xl overflow-hidden shadow-elevated bg-secondary border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/hero-portrait.dim_640x800.jpg",
                    alt: "Shukla Rana — Content Writer",
                    className: "w-full h-full object-cover object-top"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-end p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card/92 backdrop-blur-sm rounded-xl p-4 shadow-card w-full border border-primary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground leading-snug", children: '"Words that work, stories that sell."' }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "— Shukla Rana" })
                ] }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-3 -right-3 w-20 h-20 gradient-gold rounded-full flex flex-col items-center justify-center text-primary-foreground shadow-gold-glow", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg leading-none", children: "5★" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs opacity-80 mt-0.5", children: "Rated" })
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-px bg-border" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "portfolio",
        className: "gradient-dark-section py-16 md:py-24",
        "data-ocid": "home.specializations_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              eyebrow: "Specializations",
              title: "Content That Drives Real Results",
              subtitle: "Five high-demand formats — each chosen because they generate measurable ROI for the brands that invest in them."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4", children: specializations.map(
            ({ icon: Icon, key, title, sampleTitle, description }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl p-5 border border-border shadow-card hover:shadow-card-hover transition-smooth hover:-translate-y-0.5 hover:border-primary/30 group flex flex-col",
                "data-ocid": `home.specialization.${key}_card`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-smooth flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { category: key, className: "mb-3 self-start" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground mb-1", children: "Sample:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm mb-2 leading-snug", children: sampleTitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mb-4 flex-1", children: description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 mt-auto", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: "#case-studies",
                        className: "text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1",
                        "data-ocid": `home.specialization.${key}_link`,
                        children: [
                          "See samples ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => openBookNow(title),
                        "data-ocid": `home.specialization.${key}_book_button`,
                        className: "w-full gradient-gold text-primary-foreground text-xs font-semibold rounded-lg py-2 px-3 transition-smooth hover:opacity-90 active:scale-[0.97] shadow-gold-glow",
                        children: "Book Now"
                      }
                    )
                  ] })
                ]
              },
              key
            )
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "case-studies",
        className: "bg-background py-16 md:py-24",
        "data-ocid": "home.case_studies_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              eyebrow: "The Case Study Workflow",
              title: "How We Achieved Results:",
              accent: "Step-by-Step",
              subtitle: "A proven 3-step process that transforms brand challenges into compelling content victories with measurable results."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-20", children: caseStudies.map((cs, csIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl border border-border bg-card shadow-card overflow-hidden hover:border-primary/20 transition-smooth",
              "data-ocid": `home.case_study.item.${csIdx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 md:px-8 py-6 border-b border-border bg-muted/30 flex flex-col sm:flex-row sm:items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "accent", className: "self-start", children: cs.tag }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl md:text-2xl font-semibold text-foreground leading-snug", children: cs.title })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 md:px-8 py-8 grid md:grid-cols-2 gap-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3", children: "The Challenge" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: cs.challenge })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4", children: "Shukla's Writing Process" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: cs.steps.map((step, sIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex gap-3",
                          "data-ocid": `home.case_study.${csIdx + 1}.step.${sIdx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 gradient-purple rounded-full flex items-center justify-center text-accent-foreground font-bold text-xs flex-shrink-0 mt-0.5 shadow-subtle", children: sIdx + 1 }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: step.label }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mt-0.5", children: step.detail })
                            ] })
                          ]
                        },
                        step.label
                      )) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-widest uppercase text-muted-foreground", children: "Before & After" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-xl p-4 border border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider", children: "Before" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: cs.before })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-xl p-4 border border-primary/20", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-primary mb-3 uppercase tracking-wider", children: "The Impact" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-4", children: cs.after }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: cs.metrics.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "bg-primary/10 rounded-lg p-3 text-center border border-primary/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold text-primary leading-none", children: m.value }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-tight", children: m.label })
                          ]
                        },
                        m.label
                      )) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 rounded-xl p-4 border border-primary/15", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "w-4 h-4 text-primary/40 mb-2" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground italic leading-relaxed mb-3", children: [
                        '"',
                        cs.testimonial.quote,
                        '"'
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-bold text-xs flex-shrink-0", children: cs.testimonial.author[0] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: cs.testimonial.author }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: cs.testimonial.role })
                        ] })
                      ] })
                    ] })
                  ] })
                ] })
              ]
            },
            cs.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "about",
        className: "gradient-dark-section py-16 md:py-24",
        "data-ocid": "home.about_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 md:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeading,
              {
                eyebrow: "About Shukla",
                title: "A Writer Who Thinks Like a Marketer",
                align: "left"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-muted-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I'm Shukla Rana — a content writer obsessed with one thing: words that move people to action. With 7+ years crafting content across industries, I bridge the gap between creative excellence and commercial results." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I don't just write — I engineer content built on audience psychology, SEO principles, and conversion strategy. Whether it's a brand fiction piece that goes viral or a case study that closes a million-rupee deal, every word serves a purpose." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "mt-8 border-l-4 border-primary pl-5 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-medium text-foreground italic leading-relaxed", children: `"Great content doesn't just inform — it transforms. Every sentence should earn its place on the page."` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("cite", { className: "text-sm text-muted-foreground mt-2 block not-italic font-semibold", children: "— Shukla Rana" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
              { value: "7+", label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "50+", label: "Brands Served" }
            ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl p-4 border border-border shadow-card text-center hover:border-primary/30 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: s.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-tight", children: s.label })
                ]
              },
              s.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-6 border border-border shadow-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4", children: "Key Skills" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2.5", children: skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 text-sm text-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: skill })
                  ]
                },
                skill
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "hire",
                size: "lg",
                className: "w-full justify-center",
                "data-ocid": "home.about_hire_button",
                children: [
                  "Work with Shukla",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            ) })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-16 md:py-24",
        "data-ocid": "home.testimonials_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeading,
            {
              eyebrow: "What Clients Say",
              title: "Results Speak Louder Than Words"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl p-6 border border-border shadow-card hover:border-primary/30 hover:shadow-card-hover flex flex-col gap-4 transition-smooth",
              "data-ocid": `home.testimonial.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary/10 rounded-lg px-3 py-1.5 inline-flex items-center self-start border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-sm", children: t.metric }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-sm text-foreground leading-relaxed italic flex-1", children: [
                  '"',
                  t.quote,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-display font-bold text-xs flex-shrink-0", children: t.author[0] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: t.author }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.role })
                  ] })
                ] })
              ]
            },
            t.author
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-gold py-14 md:py-20",
        "data-ocid": "home.cta_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-4", children: "Ready to grow with content that converts?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed", children: "Let's build your content strategy together. No fluff, no filler — just stories that drive real business results." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "secondary",
              size: "xl",
              className: "bg-card text-primary hover:bg-card/90 border border-primary/20 shadow-elevated",
              "data-ocid": "home.cta_hire_button",
              children: [
                "Let's Work Together",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
              ]
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookNowModal,
      {
        isOpen: modalOpen,
        projectType: selectedProjectType,
        onClose: () => setModalOpen(false),
        onSubmit: handleBookNowSubmit,
        isLoading: createPaymentIntent.isPending
      }
    )
  ] });
}
export {
  Home as default
};
