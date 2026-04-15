import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "../components/Button";
import { useConfirmPayment } from "../hooks/usePayments";

export default function PaymentSuccess() {
  const search = useSearch({ strict: false }) as {
    orderId?: string;
    projectType?: string;
    amount?: string;
    clientName?: string;
    clientEmail?: string;
  };

  const orderId = search.orderId ?? "N/A";
  const projectType = search.projectType ?? "Content Writing";
  const amountRaw = Number(search.amount ?? "0");
  const amountFormatted = Number.isNaN(amountRaw)
    ? "$0.00"
    : `$${amountRaw.toFixed(2)}`;
  const clientName = search.clientName ?? "Valued Client";
  const clientEmail = search.clientEmail ?? "";

  const confirmPayment = useConfirmPayment();
  const confirmedRef = useRef(false);

  useEffect(() => {
    if (!confirmedRef.current && orderId !== "N/A") {
      confirmedRef.current = true;
      confirmPayment.mutate({
        orderId,
        clientName,
        clientEmail,
        projectType,
        amountPaid: Number.isNaN(amountRaw) ? 0 : Math.round(amountRaw * 100),
      });
    }
  }, [
    orderId,
    clientName,
    clientEmail,
    projectType,
    amountRaw,
    confirmPayment,
  ]);

  return (
    <section
      className="bg-background min-h-[calc(100vh-8rem)] flex items-center justify-center py-16 px-4"
      data-ocid="payment_success.page"
    >
      <div className="w-full max-w-lg">
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-elevated">
          {/* Gold accent bar */}
          <div className="gradient-gold h-1.5 w-full" />

          <div className="p-8 md:p-10 flex flex-col items-center text-center">
            {/* Success icon */}
            <div className="w-20 h-20 gradient-gold rounded-full flex items-center justify-center shadow-gold-glow mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
            </div>

            <p className="sr-eyebrow mb-3">Payment Confirmed</p>

            <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
              Thank You, {clientName}!
            </h1>

            <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Your payment was received successfully. Shukla will review your
              project details and be in touch within 24 hours to get started.
            </p>

            {/* Order summary card */}
            <div
              className="w-full bg-background border border-primary/20 rounded-xl p-5 mb-8 text-left space-y-3"
              data-ocid="payment_success.order_summary"
            >
              <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
                Order Summary
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Project Type
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {projectType}
                </span>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Amount Paid
                </span>
                <span className="font-display text-lg font-bold text-primary">
                  {amountFormatted}
                </span>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Order ID</span>
                <span className="text-xs font-mono text-muted-foreground bg-muted rounded px-2 py-0.5">
                  {orderId}
                </span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-8">
              A confirmation email has been sent to your inbox. Keep your Order
              ID safe for reference.
            </p>

            <Link to="/" data-ocid="payment_success.home_link">
              <Button variant="hire" size="lg">
                Back to Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
