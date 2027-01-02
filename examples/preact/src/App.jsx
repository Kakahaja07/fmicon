import { useState } from "preact/hooks";
// Named imports: the bundle keeps only these icons, not the whole set.
// fmicon-react targets React; the preact/compat aliases in vite.config.js
// let the same components run on Preact unchanged.
import { Heart, Home, Notification, Setting2, Trash, Wallet } from "fmicon-react";

const icons = { Home, Heart, Notification, Setting2, Wallet };
const styles = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];

export default function App() {
  const [name, setName] = useState("Home");
  const [style, setStyle] = useState("linear");
  const [liked, setLiked] = useState(false);
  const Icon = icons[name];

  return (
    <main>
      <h1>fmicon with Preact</h1>
      <p>
        Icons from <code>fmicon-react</code>, running on Preact through the{" "}
        <code>preact/compat</code> aliases in <code>vite.config.js</code>.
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
        {/* The icon is decoration here: the button's text names it,
            and the icon itself is aria-hidden. */}
        <button type="button" onClick={() => setLiked(!liked)} aria-pressed={liked}>
          <Heart size={20} variant={liked ? "bold" : "linear"} color={liked ? "#e5484d" : undefined} />
          {liked ? "Liked" : "Like"}
        </button>
        {/* An icon-only button: the button gets the name, and the icon stays hidden. */}
        <button type="button" aria-label="Delete">
          <Trash size={20} />
        </button>
      </div>

      <h2>Pick an icon and a style</h2>
      <div className="buttons" role="group" aria-label="Icon">
        {Object.entries(icons).map(([key, Item]) => (
          <button key={key} type="button" aria-pressed={key === name} onClick={() => setName(key)}>
            <Item size={20} />
            {key}
          </button>
        ))}
      </div>
      <div className="buttons" role="group" aria-label="Style">
        {styles.map((key) => (
          <button key={key} type="button" aria-pressed={key === style} onClick={() => setStyle(key)}>
            {key}
          </button>
        ))}
      </div>
      <div className="preview">
        {/* title gives this meaningful icon its accessible name. */}
        <Icon size={96} variant={style} title={name} />
      </div>
      <pre>
        <code>{`<${name} size={96} variant="${style}" />`}</code>
      </pre>
    </main>
  );
}
