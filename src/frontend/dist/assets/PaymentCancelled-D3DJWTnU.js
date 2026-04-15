import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button } from "./index-1C2OYTDk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function PaymentCancelled() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "bg-background min-h-[calc(100vh-8rem)] flex items-center justify-center py-16 px-4",
      "data-ocid": "payment_cancelled.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-elevated", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full bg-muted" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 md:p-10 flex flex-col items-center text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-10 h-10 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-eyebrow mb-3", children: "Payment Cancelled" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance", children: "No Worries!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8 max-w-sm", children: "Payment was cancelled. You can try again anytime — your project details haven't been saved." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full bg-background border border-border rounded-xl p-5 mb-8",
              "data-ocid": "payment_cancelled.info_panel",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
                "If you ran into any issues or have questions about pricing, feel free to reach out through the",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/contact",
                    className: "text-primary hover:underline font-semibold",
                    "data-ocid": "payment_cancelled.contact_link",
                    children: "Contact page"
                  }
                ),
                ". Shukla is happy to help."
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "/#portfolio",
                "data-ocid": "payment_cancelled.portfolio_link",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "lg", children: "Browse Services" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "payment_cancelled.home_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "hire", size: "lg", children: "Back to Home" }) })
          ] })
        ] })
      ] }) })
    }
  );
}
export {
  PaymentCancelled as default
};
