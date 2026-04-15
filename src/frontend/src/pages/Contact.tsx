import {
  CheckCircle2,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Star,
  Twitter,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";
import { useSubmitContact } from "../hooks/useCaseStudies";
import type { ContactInput } from "../types";

const projectTypes = [
  "Blog Post",
  "YouTube Script",
  "Instagram Content",
  "Creative Fiction",
  "Case Study",
  "Other",
];

const budgetRanges = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Let's discuss",
];

const services = [
  "Creative Fiction",
  "Blog Posts & Articles",
  "YouTube Scripts",
  "Instagram Content",
  "Case Studies",
  "Brand Storytelling",
];

const testimonial = {
  quote:
    "Shukla transformed our brand voice completely. Our blog traffic tripled in 3 months, and our audience finally feels genuinely connected to our content.",
  author: "Priya Sharma",
  role: "Marketing Director, TechFlow",
};

interface FormState {
  name: string;
  email: string;
  projectType: string;
  projectDescription: string;
  budgetRange: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    projectType: "",
    projectDescription: "",
    budgetRange: "",
  });
  const [submittedName, setSubmittedName] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const { mutateAsync: submitContact } = useSubmitContact();

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email address";
    if (!form.projectDescription.trim())
      newErrors.projectDescription = "Please tell me about your project";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const input: ContactInput = {
        name: form.name,
        email: form.email,
        projectDescription: `[${form.projectType || "General"}]${form.budgetRange ? ` [Budget: ${form.budgetRange}]` : ""} ${form.projectDescription}`,
      };
      await submitContact(input);
      setSubmittedName(form.name);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        projectType: "",
        projectDescription: "",
        budgetRange: "",
      });
    } catch {
      setStatus("error");
    }
  };

  const inputBase =
    "w-full px-3.5 py-2.5 text-sm rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth";
  const inputError = "border-destructive focus:ring-destructive/40";
  const inputNormal = "border-input";

  return (
    <div className="bg-background min-h-screen" data-ocid="contact.page">
      {/* Hero */}
      <section
        className="gradient-dark py-16 md:py-20 border-b border-border"
        data-ocid="contact.hero_section"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              eyebrow="Let's Collaborate"
              title="Let's Work Together"
              subtitle="Tell me about your project and I'll get back to you within 24 hours with a tailored proposal."
              align="center"
            />
          </motion.div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-14 md:py-20" data-ocid="contact.form_section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
            {/* Contact Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Tell Me About Your Project
                </h2>

                {status === "success" ? (
                  <motion.div
                    className="flex flex-col items-center text-center py-10 gap-5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    data-ocid="contact.form.success_state"
                  >
                    <div className="w-16 h-16 gradient-gold rounded-full flex items-center justify-center shadow-gold-glow">
                      <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
                        Thank you{" "}
                        <span className="font-semibold text-foreground">
                          {submittedName}
                        </span>
                        ! I'll be in touch within 24 hours with a personalized
                        proposal.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-medium text-primary">
                        Typical reply: under 24 hours
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      onClick={() => setStatus("idle")}
                      data-ocid="contact.form.send_another_button"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    {/* Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Full Name{" "}
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Priya Mehta"
                          className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                          data-ocid="contact.form.name_input"
                        />
                        {errors.name && (
                          <p
                            id="name-error"
                            className="mt-1 text-xs text-destructive"
                            data-ocid="contact.form.name_field_error"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Email Address{" "}
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="priya@company.com"
                          className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          data-ocid="contact.form.email_input"
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-1 text-xs text-destructive"
                            data-ocid="contact.form.email_field_error"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project Type + Budget */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="projectType"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={form.projectType}
                          onChange={handleChange}
                          className={`${inputBase} border-input`}
                          data-ocid="contact.form.project_type_select"
                        >
                          <option value="">Select a service…</option>
                          {projectTypes.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="budgetRange"
                          className="block text-sm font-medium text-foreground mb-1.5"
                        >
                          Budget Range{" "}
                          <span className="text-muted-foreground font-normal">
                            (optional)
                          </span>
                        </label>
                        <select
                          id="budgetRange"
                          name="budgetRange"
                          value={form.budgetRange}
                          onChange={handleChange}
                          className={`${inputBase} border-input`}
                          data-ocid="contact.form.budget_range_select"
                        >
                          <option value="">Select a range…</option>
                          {budgetRanges.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div>
                      <label
                        htmlFor="projectDescription"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Project Description{" "}
                        <span className="text-primary" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <textarea
                        id="projectDescription"
                        name="projectDescription"
                        rows={5}
                        value={form.projectDescription}
                        onChange={handleChange}
                        placeholder="Describe your brand, target audience, goals, and what you need. The more detail you share, the better I can tailor my proposal for you."
                        className={`${inputBase} resize-none ${errors.projectDescription ? inputError : inputNormal}`}
                        aria-invalid={!!errors.projectDescription}
                        aria-describedby={
                          errors.projectDescription
                            ? "description-error"
                            : undefined
                        }
                        data-ocid="contact.form.project_description_textarea"
                      />
                      {errors.projectDescription && (
                        <p
                          id="description-error"
                          className="mt-1 text-xs text-destructive"
                          data-ocid="contact.form.description_field_error"
                        >
                          {errors.projectDescription}
                        </p>
                      )}
                    </div>

                    {/* Error banner */}
                    {status === "error" && (
                      <div
                        className="bg-destructive/8 border border-destructive/20 rounded-lg px-4 py-3 text-sm text-destructive"
                        data-ocid="contact.form.error_state"
                      >
                        Something went wrong. Please try again or reach out
                        directly by email.
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="hire"
                      size="lg"
                      disabled={status === "loading"}
                      className="w-full mt-1"
                      data-ocid="contact.form.submit_button"
                    >
                      {status === "loading" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send My Project Details
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      I'll reply within 24 hours with a personalized proposal.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-2 flex flex-col gap-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Quick info */}
              <div
                className="bg-card rounded-2xl border border-border shadow-card p-6"
                data-ocid="contact.details_card"
              >
                <h3 className="font-display font-semibold text-foreground mb-4">
                  Shukla Rana
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Premium content writer helping brands tell compelling stories,
                  engage audiences, and drive measurable growth.
                </p>
                <a
                  href="mailto:shukla@rana.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors-smooth group mb-1"
                  data-ocid="contact.email_link"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth flex-shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <span>shukla@rana.com</span>
                </a>

                {/* Social */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                  {[
                    {
                      icon: Linkedin,
                      href: "https://linkedin.com",
                      label: "LinkedIn",
                    },
                    {
                      icon: Twitter,
                      href: "https://twitter.com",
                      label: "Twitter",
                    },
                    {
                      icon: Instagram,
                      href: "https://instagram.com",
                      label: "Instagram",
                    },
                    {
                      icon: Youtube,
                      href: "https://youtube.com",
                      label: "YouTube",
                    },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-muted hover:bg-primary/10 hover:text-primary text-muted-foreground transition-smooth"
                      data-ocid={`contact.social.${label.toLowerCase()}_link`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div
                className="bg-card rounded-2xl border border-border shadow-card p-6"
                data-ocid="contact.services_card"
              >
                <h3 className="font-display font-semibold text-foreground mb-3">
                  Services Offered
                </h3>
                <ul className="flex flex-col gap-2">
                  {services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Response time badge */}
              <div className="bg-primary/8 border border-primary/20 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 gradient-gold rounded-lg flex items-center justify-center flex-shrink-0 shadow-gold-glow">
                    <Clock className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      24-Hour Response Guarantee
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Every inquiry gets a personalized reply with a custom
                      content strategy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div
                className="bg-card rounded-2xl border border-border shadow-card p-6"
                data-ocid="contact.testimonial_card"
              >
                <div className="flex gap-0.5 mb-3">
                  {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                    <Star
                      key={k}
                      className="w-3.5 h-3.5 fill-primary text-primary"
                    />
                  ))}
                </div>
                <blockquote className="text-sm text-muted-foreground leading-relaxed italic mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
