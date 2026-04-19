import { j as jsxRuntimeExports } from "./index-DFALyPis.js";
function BottomSheet({
  children,
  hasHandle = true,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `bottom-sheet w-full ${className}`,
      "data-ocid": "bottom_sheet.panel",
      children: [
        hasHandle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-muted-foreground/30" }) }),
        children
      ]
    }
  );
}
export {
  BottomSheet as B
};
