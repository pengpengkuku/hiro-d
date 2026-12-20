import * as React from "react";
import "./awake.js";

export const AwakeButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button">
>(function AwakeButton({ type = "button", ...props }, ref) {
  return React.createElement(
    "hd-awake",
    null,
    <button {...props} type={type} ref={ref} />,
  );
});
