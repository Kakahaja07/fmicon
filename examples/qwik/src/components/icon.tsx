import { component$ } from "@builder.io/qwik";
import type { IconData, IconVariant } from "fmicon";
import { toSvg } from "fmicon";

export interface IconProps {
  icon: IconData;
  variant?: IconVariant;
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  title?: string;
}

// Qwik has no framework package for fmicon, so this wrapper renders the SVG
// string from toSvg() with dangerouslySetInnerHTML. The span uses display:
// contents so it does not take space in a flex layout.
export const Icon = component$<IconProps>((props) => {
  return (
    <span
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={toSvg(props.icon, {
        variant: props.variant,
        size: props.size,
        color: props.color,
        strokeWidth: props.strokeWidth,
        title: props.title,
      })}
    />
  );
});
