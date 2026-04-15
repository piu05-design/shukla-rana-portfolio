import { j as jsxRuntimeExports, a as cn } from "./index-1C2OYTDk.js";
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  accent,
  align = "center",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className
      ),
      children: [
        eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-eyebrow mb-3", children: eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance", children: title }),
        accent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block mt-1 font-display text-2xl md:text-3xl text-accent italic font-light", children: accent }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed", children: subtitle })
      ]
    }
  );
}
export {
  SectionHeading as S
};
