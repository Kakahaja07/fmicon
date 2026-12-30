import { toSvg } from "fmicon";

// Solid has no Preact-style forks of the icon packages, so this small wrapper
// renders the icon's SVG string with toSvg(). The span uses display: contents
// so it does not take space in a flex layout.
export default function Icon(props) {
  return (
    <span
      style={{ display: "contents" }}
      innerHTML={toSvg(props.icon, {
        variant: props.variant,
        size: props.size,
        color: props.color,
        strokeWidth: props.strokeWidth,
        title: props.title,
        attrs: props.attrs,
      })}
    />
  );
}
