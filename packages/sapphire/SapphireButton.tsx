import * as React from "react";
import "./sapphire.css";

export const SapphireButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button">
>(function SapphireButton({ className, type = "button", ...props }, ref) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={className ? `hd-sapphire ${className}` : "hd-sapphire"}
    />
  );
});
