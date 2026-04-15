import { Link } from "@tanstack/react-router";
import { XCircle } from "lucide-react";
import { Button } from "../components/Button";

export default function PaymentCancelled() {
  return (
    <section
      className="bg-background min-h-[calc(100vh-8rem)] flex items-center justify-center py-16 px-4"
      data-ocid="payment_cancelled.page"
    >
      <div className="w-full max-w-lg">
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-elevated">
          {/* Subtle muted accent bar */}
          <div className="h-1.5 w-full bg-muted" />

          <div className="p-8 md:p-10 flex flex-col items-center text-center">
            {/* Cancel icon */}
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6 border border-border">
              <XCircle className="w-10 h-10 text-muted-foreground" />
            </div>

            <p className="sr-eyebrow mb-3">Payment Cancelled</p>

            <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
              No Worries!
            </h1>

            <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Payment was cancelled. You can try again anytime — your project
              details haven't been saved.
            </p>

            <div
              className="w-full bg-background border border-border rounded-xl p-5 mb-8"
              data-ocid="payment_cancelled.info_panel"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                If you ran into any issues or have questions about pricing, feel
                free to reach out through the{" "}
                <Link
                  to="/contact"
                  className="text-primary hover:underline font-semibold"
                  data-ocid="payment_cancelled.contact_link"
                >
                  Contact page
                </Link>
                . Shukla is happy to help.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="/#portfolio"
                data-ocid="payment_cancelled.portfolio_link"
              >
                <Button variant="outline" size="lg">
                  Browse Services
                </Button>
              </a>
              <Link to="/" data-ocid="payment_cancelled.home_link">
                <Button variant="hire" size="lg">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
