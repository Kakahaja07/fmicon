import { escapeAttr, iconBody, toSvg, variants } from "../../packages/core/runtime/render.js";
import type {
  IconBodyOptions,
  IconData,
  IconVariant,
  ToSvgOptions,
} from "../../packages/core/runtime/render.js";

const icon: IconData = {
  name: "arrow-circle-right",
  category: "arrows",
  variants: {
    linear: "<path />",
    outline: "<path />",
    bold: "<path />",
    bulk: "<path />",
    twotone: "<path />",
    broken: "<path />",
    glass: "<path />",
    "glass-light": "<path />",
    duotone: "<path />",
    color: "<path />",
  },
};

// Valid usage compiles.
const variant: IconVariant = "bold";
const bodyOptions: IconBodyOptions = {
  variant,
  color: "red",
  strokeWidth: 2,
  title: "Arrow",
};
const svgOptions: ToSvgOptions = {
  ...bodyOptions,
  size: 32,
  attrs: { class: "icon", "aria-hidden": true },
};
const body: string = iconBody(icon, bodyOptions);
const svg: string = toSvg(icon, svgOptions);
const escaped: string = escapeAttr('a"b');
const firstVariant: IconVariant = variants[0];

// Invalid usage is a type error.
// @ts-expect-error "neon" is not an icon variant
const badVariant: IconVariant = "neon";

// @ts-expect-error strokeWidth must be a number or string
const badBodyOptions: IconBodyOptions = { strokeWidth: true };

// @ts-expect-error unknown options are not allowed
const badSvgOptions: ToSvgOptions = { colour: "red" };

// @ts-expect-error size must be a number or string
toSvg(icon, { size: true });

// @ts-expect-error an icon is required
toSvg();

// @ts-expect-error name must be a string
const badIcon: IconData = { ...icon, name: 123 };

// @ts-expect-error variants are required
const incompleteIcon: IconData = { name: "x", category: "y" };

// @ts-expect-error escapeAttr returns a string
const escapedNumber: number = escapeAttr("x");

// @ts-expect-error variants is readonly
variants.push("linear");

export {
  badBodyOptions,
  badIcon,
  badSvgOptions,
  badVariant,
  body,
  escaped,
  escapedNumber,
  firstVariant,
  incompleteIcon,
  svg,
};
