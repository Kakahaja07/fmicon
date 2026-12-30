import { useState } from "react";
// Named imports: the bundle keeps only these icons, not the whole set.
import { Heart, Home, Notification, Setting2, Trash, Wallet } from "fmicon-react";
import type { FMIcon, IconVariant } from "fmicon-react";

// Record<string, FMIcon> keeps the icon list typed, so every entry is a component.
const icons: Record<string, FMIcon> = { Home, Heart, Notification, Setting2, Wallet };
const iconNames = Object.keys(icons) as (keyof typeof icons)[];

const variants: IconVariant[] = [
  "linear",
  "outline",
  "bold",
  "bulk",
  "twotone",
  "broken",
  "glass",
  "glass-light",
  "duotone",
];

export default function App() {
  const [name, setName] = useState<keyof typeof icons>("Home");
  const [variant, setVariant] = useState<IconVariant>("linear");
  const [liked, setLiked] = useState(false);

  const Icon = icons[name];

  return (
    <main>
      <h1>fmicon with React and TypeScript</h1>
      <p>
        Typed icons from <code>fmicon-react</code>, bundled with Vite.
      </p>

      <h2>Sizes and colours</h2>
      <div className="row">
        <Heart size={24} />
        <Heart size={32} color="#1265ec" />
        <Heart size={48} variant="bold" color="#e5484d" />
        <span className="muted">
          <Heart size={32} /> takes the text colour
        </span>
      </div>

      <h2>In a button</h2>
      <div className="row">
        {/* The icon is decoration here: the button's text names it. */}
        <button type="button" onClick={() => setLiked(!liked)} aria-pressed={liked}>
          <Heart
            size={20}
            variant={liked ? "bold" : "linear"}
            color={liked ? "#e5484d" : undefined}
          />
          {liked ? "Liked" : "Like"}
        </button>
        {/* An icon-only button: the button gets the name, and the icon stays hidden. */}
        <button type="button" aria-label="Delete">
          <Trash size={20} />
        </button>
      </div>

      <h2>Pick an icon and a style</h2>
      <div className="buttons" role="group" aria-label="Icon">
        {iconNames.map((key) => {
          const Item = icons[key];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={key === name}
              onClick={() => setName(key)}
            >
              <Item size={20} />
              {key}
            </button>
          );
        })}
      </div>
      <div className="buttons" role="group" aria-label="Style">
        {variants.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === variant}
            onClick={() => setVariant(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="preview">
        <Icon size={96} variant={variant} title={name} />
      </div>
      <pre>
        <code>{`<${name} size={96} variant="${variant}" />`}</code>
      </pre>
    </main>
  );
}
