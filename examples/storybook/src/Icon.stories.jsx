import {
  ArrowCircleRight,
  Calendar,
  Camera,
  Chart,
  MessageCircle,
  DocumentText,
  Folder,
  Heart,
  Home,
  Location,
  Lock,
  Message,
  Microphone,
  Notification,
  Play,
  SearchNormal,
  Setting2,
  ShieldTick,
  Star,
  Trash,
  User,
  Video,
  Wallet,
  Warning2,
} from "fmicon-react";

// A curated subset for the catalogue; import any other icon the same way,
// by the PascalCase of its slug.
const icons = {
  ArrowCircleRight,
  Calendar,
  Camera,
  Chart,
  MessageCircle,
  DocumentText,
  Folder,
  Heart,
  Home,
  Location,
  Lock,
  Message,
  Microphone,
  Notification,
  Play,
  SearchNormal,
  Setting2,
  ShieldTick,
  Star,
  Trash,
  User,
  Video,
  Wallet,
  Warning2,
};

const styles = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];

function Icon({ name, variant, size, color }) {
  const Component = icons[name];
  return <Component size={size} variant={variant} color={color} title={name} />;
}

export default {
  title: "fmicon/Icon",
  component: Icon,
  argTypes: {
    name: { control: "select", options: Object.keys(icons) },
    variant: { control: "select", options: styles },
    size: { control: { type: "range", min: 16, max: 128, step: 4 } },
    color: { control: "color" },
  },
  args: {
    name: "Home",
    variant: "linear",
    size: 64,
    color: "#111827",
  },
};

// One icon, driven by the controls panel: change name, style, size or colour.
export const Playground = {};

// The whole curated set in a grid, so the story doubles as a picker.
export const Gallery = {
  args: { variant: "linear", size: 32, color: "#111827" },
  argTypes: { name: { control: false } },
  render: ({ variant, size, color }) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
        gap: 16,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {Object.entries(icons).map(([name, Component]) => (
        <figure
          key={name}
          style={{
            display: "grid",
            placeItems: "center",
            gap: 8,
            margin: 0,
            padding: 16,
            border: "1px solid #e5e7eb",
            borderRadius: 12,
          }}
        >
          <Component size={size} variant={variant} color={color} title={name} />
          <figcaption style={{ fontSize: 12, color: "#4b5563" }}>{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};
