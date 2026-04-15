import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

interface BookNowModalProps {
  isOpen: boolean;
  projectType: string;
  onClose: () => void;
  onSubmit: (data: {
    clientName: string;
    clientEmail: string;
    projectType: string;
    amount: number;
  }) => void;
  isLoading?: boolean;
}

export function BookNowModal({
  isOpen,
  projectType,
  onClose,
  onSubmit,
  isLoading = false,
}: BookNowModalProps) {
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [amount, setAmount] = useState<string>("100");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setClientName("");
      setClientEmail("");
      setAmount("100");
      setErrors({});
      setTimeout(() => firstInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const clearError = (field: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      next[field] = "";
      return next;
    });
  };

  const validate = () => {
    const next: Record<string, string> = {};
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      projectType,
      amount: Number(amount),
    });
  };

  const handleBackdropKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="book_now.dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={handleBackdropKey}
        role="button"
        tabIndex={-1}
        aria-label="Close modal"
      />

      {/* Modal panel — use native dialog semantics via role */}
      <dialog
        open
        aria-labelledby="book-now-title"
        aria-modal="true"
        className="relative z-10 w-full max-w-md bg-card border border-border rounded-2xl shadow-elevated overflow-hidden p-0 m-0"
      >
        {/* Gold top accent bar */}
        <div className="gradient-gold h-1 w-full" />

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-border">
          <div>
            <h2
              id="book-now-title"
              className="font-display text-xl font-semibold text-foreground"
            >
              Book a Project
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              <span className="text-primary font-semibold">{projectType}</span>{" "}
              — Starting at $100
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            data-ocid="book_now.close_button"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="px-6 py-5 space-y-4"
          noValidate
        >
          {/* Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="modal-name"
              className="text-sm font-medium text-foreground"
            >
              Your Name <span className="text-primary">*</span>
            </label>
            <input
              ref={firstInputRef}
              id="modal-name"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              onBlur={() => {
                if (!clientName.trim()) {
                  setErrors((p) => ({ ...p, clientName: "Name is required." }));
                } else {
                  clearError("clientName");
                }
              }}
              placeholder="Priya Mehta"
              autoComplete="name"
              data-ocid="book_now.name_input"
              className="w-full bg-background border border-input rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
            />
            {errors.clientName && (
              <p
                className="text-xs text-destructive"
                data-ocid="book_now.name_field_error"
              >
                {errors.clientName}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="modal-email"
              className="text-sm font-medium text-foreground"
            >
              Email Address <span className="text-primary">*</span>
            </label>
            <input
              id="modal-email"
              type="email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              onBlur={() => {
                if (!clientEmail.trim()) {
                  setErrors((p) => ({
                    ...p,
                    clientEmail: "Email is required.",
                  }));
                } else {
                  clearError("clientEmail");
                }
              }}
              placeholder="you@company.com"
              autoComplete="email"
              data-ocid="book_now.email_input"
              className="w-full bg-background border border-input rounded-lg px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
            />
            {errors.clientEmail && (
              <p
                className="text-xs text-destructive"
                data-ocid="book_now.email_field_error"
              >
                {errors.clientEmail}
              </p>
            )}
          </div>

          {/* Project type (readonly) */}
          <div className="space-y-1.5">
            <label
              htmlFor="modal-project"
              className="text-sm font-medium text-foreground"
            >
              Project Type
            </label>
            <input
              id="modal-project"
              type="text"
              value={projectType}
              readOnly
              data-ocid="book_now.project_type_input"
              className="w-full bg-muted border border-border rounded-lg px-3.5 py-2.5 text-sm text-muted-foreground cursor-default"
            />
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <label
              htmlFor="modal-amount"
              className="text-sm font-medium text-foreground"
            >
              Quote Amount (USD) <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-semibold pointer-events-none">
                $
              </span>
              <input
                id="modal-amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() => {
                  const amt = Number(amount);
                  if (Number.isNaN(amt) || amt < 100) {
                    setErrors((p) => ({ ...p, amount: "Minimum is $100." }));
                  } else {
                    clearError("amount");
                  }
                }}
                min={100}
                max={9999}
                placeholder="100"
                data-ocid="book_now.amount_input"
                className="w-full bg-background border border-input rounded-lg pl-7 pr-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Minimum $100 · Maximum $9,999 per project
            </p>
            {errors.amount && (
              <p
                className="text-xs text-destructive"
                data-ocid="book_now.amount_field_error"
              >
                {errors.amount}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
              className="flex-1"
              data-ocid="book_now.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="hire"
              size="md"
              disabled={isLoading}
              className="flex-1"
              data-ocid="book_now.submit_button"
            >
              {isLoading ? "Processing…" : "Proceed to Payment"}
            </Button>
          </div>

          {isLoading && (
            <p
              className="text-xs text-center text-muted-foreground"
              data-ocid="book_now.loading_state"
            >
              Connecting to secure payment…
            </p>
          )}
        </form>
      </dialog>
    </div>
  );
}
