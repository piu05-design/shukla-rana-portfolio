import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  CheckCircle2,
  FileText,
  Instagram,
  Quote,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "../components/Badge";
import { BookNowModal } from "../components/BookNowModal";
import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";
import { useCreatePaymentIntent } from "../hooks/usePayments";

/* ─── Static data ─────────────────────────────────────────── */

const specializations = [
  {
    icon: BookOpen,
    key: "creativeFiction" as const,
    title: "Creative Fiction",
    sampleTitle: "The Brand Myth",
    description:
      "Emotionally resonant narratives that build brand identity and captivate readers who never forget your story.",
  },
  {
    icon: FileText,
    key: "blog" as const,
    title: "Blog Posts",
    sampleTitle: "10x Your Organic Traffic",
    description:
      "SEO-optimized articles that educate, engage, and convert your target audience into loyal readers.",
  },
  {
    icon: Youtube,
    key: "youtube" as const,
    title: "YouTube Scripts",
    sampleTitle: "Hook-Driven Video Scripts",
    description:
      "Watch-worthy scripts that keep viewers engaged from the first second and drive channel growth.",
  },
  {
    icon: Instagram,
    key: "instagram" as const,
    title: "Instagram Content",
    sampleTitle: "30-Day Content Calendar",
    description:
      "Scroll-stopping captions and content strategies that build loyal communities and generate saves.",
  },
  {
    icon: BarChart2,
    key: "caseStudy" as const,
    title: "Case Studies",
    sampleTitle: "From Zero to $1M ARR",
    description:
      "Data-driven success stories that prove ROI and convert skeptical enterprise buyers into paying clients.",
  },
];

const caseStudies = [
  {
    id: 1,
    tag: "SaaS Blog Strategy",
    title: "How I Took a Startup's Blog from Ghost Town to Lead Machine",
    challenge:
      "A promising SaaS tool had zero organic presence. Their in-house blog posts read like engineering documentation — dry, keyword-stuffed, and completely unshared. Monthly sessions: 200.",
    steps: [
      {
        label: "Research",
        detail:
          "Audience persona mapping, competitor gap analysis, 40-keyword cluster built around buyer intent.",
      },
      {
        label: "Draft",
        detail:
          "Human-first editorial voice, storytelling intros, strategic internal linking, and conversion CTAs at each stage of the funnel.",
      },
      {
        label: "Refine",
        detail:
          "Two revision rounds with SEO tooling, readability scoring, and client feedback loops before publish.",
      },
    ],
    before:
      "200 monthly sessions. 0 backlinks. Blog posts sitting at page 8 of Google with no shares and a 91% bounce rate.",
    after:
      "6-month content transformation with SEO-optimized editorial calendar, human-first storytelling, and strategic CTAs across every piece.",
    metrics: [
      { value: "+125%", label: "Traffic Increase" },
      { value: "+74%", label: "Lead Generation" },
      { value: "14K", label: "Monthly Sessions" },
    ],
    testimonial: {
      quote:
        "Shukla transformed our blog from a dead page to our #1 lead source. We went from 0 to 12,000 monthly readers in 6 months.",
      author: "Priya Mehta",
      role: "Founder, GrowthStack",
    },
  },
  {
    id: 2,
    tag: "YouTube Scripting",
    title: "Scripting a Creator to 50K Subscribers Ahead of Schedule",
    challenge:
      "A tech YouTube channel with great ideas but poor retention. Average watch time was 2.1 minutes on 12-minute videos — viewers were dropping off at the intro.",
    steps: [
      {
        label: "Research",
        detail:
          "Retention curve analysis, competitor video audit, and identifying the 3 hook structures that perform best in the tech niche.",
      },
      {
        label: "Draft",
        detail:
          "Tight 30-second hooks, pattern-interrupt story beats every 90 seconds, and momentum-building cliffhangers before ad breaks.",
      },
      {
        label: "Refine",
        detail:
          "Script read-throughs for cadence, pacing annotations for the editor, and A/B testing two thumbnail concepts per video.",
      },
    ],
    before:
      "2.1-min average watch time. 12% click-through rate. Subscriber growth stalled at 18K for 5 consecutive months.",
    after:
      "New scripting formula applied to 8 videos over 3 months, combining story arcs with information delivery and strategic retention hooks.",
    metrics: [
      { value: "2×", label: "Watch Time" },
      { value: "50K", label: "Subscribers" },
      { value: "+31%", label: "CTR Uplift" },
    ],
    testimonial: {
      quote:
        "Her YouTube scripts doubled our watch time and we crossed 50K subscribers ahead of schedule. Incredible storytelling instincts.",
      author: "Rahul Sharma",
      role: "Creator, TechTalks India",
    },
  },
  {
    id: 3,
    tag: "B2B Case Study",
    title: "One Case Study That Closed 3 Enterprise Deals",
    challenge:
      "A B2B SaaS company was losing late-stage deals because prospects couldn't see the concrete ROI. Their existing case study was a 2-page PDF with no data and a generic testimonial.",
    steps: [
      {
        label: "Research",
        detail:
          "Deep-dive interviews with customer success team, 12-month performance data extraction, and competitor case study benchmarking.",
      },
      {
        label: "Draft",
        detail:
          "Narrative-first structure: emotional challenge → strategic partnership → data-backed transformation → future vision.",
      },
      {
        label: "Refine",
        detail:
          "Legal review, pull-quote optimization, and design-ready formatting with callout boxes for key metrics.",
      },
    ],
    before:
      "A thin 2-page PDF with vague language, no quantified results, and a generic quote. Closed 0 enterprise deals attributable to content in Q1.",
    after:
      "A 6-page narrative case study with rich data, executive quotes, timeline infographic, and ROI calculator — used in every enterprise pitch.",
    metrics: [
      { value: "3", label: "Deals Closed" },
      { value: "+200%", label: "Deal Velocity" },
      { value: "₹2.4Cr", label: "Pipeline Value" },
    ],
    testimonial: {
      quote:
        "The case study she wrote for us closed 3 enterprise deals. The ROI narrative was spot-on and deeply researched.",
      author: "Ananya Iyer",
      role: "Head of Marketing, B2B SaaS Co.",
    },
  },
];

const skills = [
  "Brand Storytelling",
  "SEO Blog Writing",
  "YouTube Scripting",
  "Instagram Copy",
  "Case Study Writing",
  "Conversion Copywriting",
  "Content Strategy",
  "Research & Interviews",
];

const testimonials = [
  {
    quote:
      "Shukla transformed our blog from a dead page to our #1 lead source. We went from 0 to 12,000 monthly readers in 6 months.",
    author: "Priya Mehta",
    role: "Founder, GrowthStack",
    metric: "+12K readers",
  },
  {
    quote:
      "Her YouTube scripts doubled our watch time and we crossed 50K subscribers ahead of schedule. Incredible storytelling instincts.",
    author: "Rahul Sharma",
    role: "Creator, TechTalks India",
    metric: "2× watch time",
  },
  {
    quote:
      "The case study she wrote for us closed 3 enterprise deals. The ROI narrative was spot-on and deeply researched.",
    author: "Ananya Iyer",
    role: "Head of Marketing, B2B SaaS Co.",
    metric: "3 deals closed",
  },
];

/* ─── Component ───────────────────────────────────────────── */

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState("");
  const createPaymentIntent = useCreatePaymentIntent();

  const openBookNow = (projectType: string) => {
    setSelectedProjectType(projectType);
    setModalOpen(true);
  };

  const handleBookNowSubmit = async (data: {
    clientName: string;
    clientEmail: string;
    projectType: string;
    amount: number;
  }) => {
    try {
      const checkoutUrl = await createPaymentIntent.mutateAsync(data);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch {
      // Error handled by mutation state
    }
  };

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative overflow-hidden bg-background"
        data-ocid="home.hero_section"
      >
        {/* Subtle gold radial glow behind hero */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 70% 40%, oklch(0.75 0.16 85), transparent)",
          }}
        />
        <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left copy */}
            <div className="max-w-xl">
              <p className="sr-eyebrow mb-4">Premium Content Writer</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-foreground leading-tight text-balance mb-6">
                Words That{" "}
                <span className="text-primary italic">Win Clients,</span> Grow
                Brands &amp; Spark Ideas.
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Helping brands tell compelling stories, engage audiences, and
                drive measurable growth — through creative fiction, blog posts,
                YouTube scripts, Instagram content &amp; case studies.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button
                    variant="hire"
                    size="lg"
                    data-ocid="home.hero_hire_button"
                  >
                    Hire Me &amp; Start Growing
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <a href="#portfolio">
                  <Button
                    variant="outline"
                    size="lg"
                    data-ocid="home.hero_portfolio_button"
                  >
                    View My Work
                  </Button>
                </a>
              </div>

              {/* Stats row */}
              <div className="mt-10 flex flex-wrap gap-6 pt-8 border-t border-border">
                {[
                  { value: "50+", label: "Brands Served" },
                  { value: "500+", label: "Articles Written" },
                  { value: "3M+", label: "Words Published" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-80 h-96 md:w-[22rem] md:h-[28rem] rounded-2xl overflow-hidden shadow-elevated bg-secondary border border-border">
                <img
                  src="/assets/generated/hero-portrait.dim_640x800.jpg"
                  alt="Shukla Rana — Content Writer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="bg-card/92 backdrop-blur-sm rounded-xl p-4 shadow-card w-full border border-primary/20">
                    <p className="font-display text-sm font-semibold text-foreground leading-snug">
                      "Words that work, stories that sell."
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      — Shukla Rana
                    </p>
                  </div>
                </div>
              </div>
              {/* Rated badge */}
              <div className="absolute -top-3 -right-3 w-20 h-20 gradient-gold rounded-full flex flex-col items-center justify-center text-primary-foreground shadow-gold-glow">
                <span className="font-display font-bold text-lg leading-none">
                  5★
                </span>
                <span className="text-xs opacity-80 mt-0.5">Rated</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
      </section>

      {/* ── Specializations / Portfolio ───────────────────────── */}
      <section
        id="portfolio"
        className="gradient-dark-section py-16 md:py-24"
        data-ocid="home.specializations_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="Specializations"
            title="Content That Drives Real Results"
            subtitle="Five high-demand formats — each chosen because they generate measurable ROI for the brands that invest in them."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {specializations.map(
              ({ icon: Icon, key, title, sampleTitle, description }) => (
                <div
                  key={key}
                  className="bg-card rounded-xl p-5 border border-border shadow-card hover:shadow-card-hover transition-smooth hover:-translate-y-0.5 hover:border-primary/30 group flex flex-col"
                  data-ocid={`home.specialization.${key}_card`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-smooth flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <Badge category={key} className="mb-3 self-start" />
                  <p className="text-xs font-semibold text-muted-foreground mb-1">
                    Sample:
                  </p>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-2 leading-snug">
                    {sampleTitle}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                    {description}
                  </p>
                  <div className="flex flex-col gap-2 mt-auto">
                    <a
                      href="#case-studies"
                      className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                      data-ocid={`home.specialization.${key}_link`}
                    >
                      See samples <ArrowRight className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openBookNow(title)}
                      data-ocid={`home.specialization.${key}_book_button`}
                      className="w-full gradient-gold text-primary-foreground text-xs font-semibold rounded-lg py-2 px-3 transition-smooth hover:opacity-90 active:scale-[0.97] shadow-gold-glow"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Case Studies ──────────────────────────────────────── */}
      <section
        id="case-studies"
        className="bg-background py-16 md:py-24"
        data-ocid="home.case_studies_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="The Case Study Workflow"
            title="How We Achieved Results:"
            accent="Step-by-Step"
            subtitle="A proven 3-step process that transforms brand challenges into compelling content victories with measurable results."
          />

          <div className="space-y-20">
            {caseStudies.map((cs, csIdx) => (
              <div
                key={cs.id}
                className="rounded-2xl border border-border bg-card shadow-card overflow-hidden hover:border-primary/20 transition-smooth"
                data-ocid={`home.case_study.item.${csIdx + 1}`}
              >
                {/* Header */}
                <div className="px-6 md:px-8 py-6 border-b border-border bg-muted/30 flex flex-col sm:flex-row sm:items-center gap-3">
                  <Badge variant="accent" className="self-start">
                    {cs.tag}
                  </Badge>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground leading-snug">
                    {cs.title}
                  </h3>
                </div>

                <div className="px-6 md:px-8 py-8 grid md:grid-cols-2 gap-8">
                  {/* Left: Challenge + Process */}
                  <div className="space-y-6">
                    {/* Client challenge */}
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3">
                        The Challenge
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cs.challenge}
                      </p>
                    </div>

                    {/* 3-step process */}
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
                        Shukla's Writing Process
                      </p>
                      <div className="space-y-3">
                        {cs.steps.map((step, sIdx) => (
                          <div
                            key={step.label}
                            className="flex gap-3"
                            data-ocid={`home.case_study.${csIdx + 1}.step.${sIdx + 1}`}
                          >
                            <div className="w-7 h-7 gradient-purple rounded-full flex items-center justify-center text-accent-foreground font-bold text-xs flex-shrink-0 mt-0.5 shadow-subtle">
                              {sIdx + 1}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">
                                {step.label}
                              </p>
                              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                                {step.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Before/After + Metrics + Quote */}
                  <div className="space-y-5">
                    <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                      Before &amp; After
                    </p>

                    {/* Before */}
                    <div className="bg-background rounded-xl p-4 border border-border">
                      <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
                        Before
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cs.before}
                      </p>
                    </div>

                    {/* After / metrics */}
                    <div className="bg-background rounded-xl p-4 border border-primary/20">
                      <p className="text-xs font-bold text-primary mb-3 uppercase tracking-wider">
                        The Impact
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {cs.after}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {cs.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="bg-primary/10 rounded-lg p-3 text-center border border-primary/20"
                          >
                            <p className="font-display text-xl font-bold text-primary leading-none">
                              {m.value}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 leading-tight">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-primary/5 rounded-xl p-4 border border-primary/15">
                      <Quote className="w-4 h-4 text-primary/40 mb-2" />
                      <p className="text-sm text-foreground italic leading-relaxed mb-3">
                        "{cs.testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-bold text-xs flex-shrink-0">
                          {cs.testimonial.author[0]}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {cs.testimonial.author}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {cs.testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────────── */}
      <section
        id="about"
        className="gradient-dark-section py-16 md:py-24"
        data-ocid="home.about_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            {/* Bio */}
            <div>
              <SectionHeading
                eyebrow="About Shukla"
                title="A Writer Who Thinks Like a Marketer"
                align="left"
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm Shukla Rana — a content writer obsessed with one thing:
                  words that move people to action. With 7+ years crafting
                  content across industries, I bridge the gap between creative
                  excellence and commercial results.
                </p>
                <p>
                  I don't just write — I engineer content built on audience
                  psychology, SEO principles, and conversion strategy. Whether
                  it's a brand fiction piece that goes viral or a case study
                  that closes a million-rupee deal, every word serves a purpose.
                </p>
              </div>

              {/* Philosophy quote */}
              <blockquote className="mt-8 border-l-4 border-primary pl-5 py-2">
                <p className="font-display text-lg font-medium text-foreground italic leading-relaxed">
                  "Great content doesn't just inform — it transforms. Every
                  sentence should earn its place on the page."
                </p>
                <cite className="text-sm text-muted-foreground mt-2 block not-italic font-semibold">
                  — Shukla Rana
                </cite>
              </blockquote>
            </div>

            {/* Skills + stats */}
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "7+", label: "Years Experience" },
                  { value: "98%", label: "Client Satisfaction" },
                  { value: "50+", label: "Brands Served" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-card rounded-xl p-4 border border-border shadow-card text-center hover:border-primary/30 transition-smooth"
                  >
                    <p className="font-display text-2xl font-bold text-primary">
                      {s.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 leading-tight">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skills list */}
              <div className="bg-card rounded-xl p-6 border border-border shadow-card">
                <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
                  Key Skills
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link to="/contact">
                <Button
                  variant="hire"
                  size="lg"
                  className="w-full justify-center"
                  data-ocid="home.about_hire_button"
                >
                  Work with Shukla
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section
        className="bg-background py-16 md:py-24"
        data-ocid="home.testimonials_section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="What Clients Say"
            title="Results Speak Louder Than Words"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.author}
                className="bg-card rounded-2xl p-6 border border-border shadow-card hover:border-primary/30 hover:shadow-card-hover flex flex-col gap-4 transition-smooth"
                data-ocid={`home.testimonial.item.${i + 1}`}
              >
                <div className="bg-primary/10 rounded-lg px-3 py-1.5 inline-flex items-center self-start border border-primary/20">
                  <span className="font-display font-bold text-primary text-sm">
                    {t.metric}
                  </span>
                </div>
                <blockquote className="text-sm text-foreground leading-relaxed italic flex-1">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-display font-bold text-xs flex-shrink-0">
                    {t.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.author}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section
        className="gradient-gold py-14 md:py-20"
        data-ocid="home.cta_section"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-4">
            Ready to grow with content that converts?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Let's build your content strategy together. No fluff, no filler —
            just stories that drive real business results.
          </p>
          <Link to="/contact">
            <Button
              variant="secondary"
              size="xl"
              className="bg-card text-primary hover:bg-card/90 border border-primary/20 shadow-elevated"
              data-ocid="home.cta_hire_button"
            >
              Let's Work Together
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Book Now Modal ────────────────────────────────────── */}
      <BookNowModal
        isOpen={modalOpen}
        projectType={selectedProjectType}
        onClose={() => setModalOpen(false)}
        onSubmit={handleBookNowSubmit}
        isLoading={createPaymentIntent.isPending}
      />
    </>
  );
}
