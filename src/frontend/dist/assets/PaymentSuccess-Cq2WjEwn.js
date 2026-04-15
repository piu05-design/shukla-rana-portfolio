import { d as useSearch, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button } from "./index-1C2OYTDk.js";
import { a as useConfirmPayment } from "./usePayments-C-cDsBF6.js";
import { C as CircleCheck } from "./backend-CQ4vI7g1.js";
function PaymentSuccess() {
  const search = useSearch({ strict: false });
  const orderId = search.orderId ?? "N/A";
  const projectType = search.projectType ?? "Content Writing";
  const amountRaw = Number(search.amount ?? "0");
  const amountFormatted = Number.isNaN(amountRaw) ? "$0.00" : `$${amountRaw.toFixed(2)}`;
  const clientName = search.clientName ?? "Valued Client";
  const clientEmail = search.clientEmail ?? "";
  const confirmPayment = useConfirmPayment();
  const confirmedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!confirmedRef.current && orderId !== "N/A") {
      confirmedRef.current = true;
      confirmPayment.mutate({
        orderId,
        clientName,
        clientEmail,
        projectType,
        amountPaid: Number.isNaN(amountRaw) ? 0 : Math.round(amountRaw * 100)
      });
    }
  }, [
    orderId,
    clientName,
    clientEmail,
    projectType,
    amountRaw,
    confirmPayment
  ]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "bg-background min-h-[calc(100vh-8rem)] flex items-center justify-center py-16 px-4",
      "data-ocid": "payment_success.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-elevated", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gradient-gold h-1.5 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 md:p-10 flex flex-col items-center text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 gradient-gold rounded-full flex items-center justify-center shadow-gold-glow mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-eyebrow mb-3", children: "Payment Confirmed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance", children: [
            "Thank You, ",
            clientName,
            "!"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8 max-w-sm", children: "Your payment was received successfully. Shukla will review your project details and be in touch within 24 hours to get started." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full bg-background border border-primary/20 rounded-xl p-5 mb-8 text-left space-y-3",
              "data-ocid": "payment_success.order_summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Project Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: projectType })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Amount Paid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg font-bold text-primary", children: amountFormatted })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Order ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground bg-muted rounded px-2 py-0.5", children: orderId })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-8", children: "A confirmation email has been sent to your inbox. Keep your Order ID safe for reference." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "payment_success.home_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hire", size: "lg", children: "Back to Portfolio" }) })
        ] })
      ] }) })
    }
  );
}
export {
  PaymentSuccess as default
};
