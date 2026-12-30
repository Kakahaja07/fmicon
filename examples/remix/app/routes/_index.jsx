import { useState } from "react";
// Named imports from fmicon-react: each icon is a plain SVG component that renders on the server too.
import { Heart, Home, Lock, SearchNormal } from "fmicon-react";

const variants = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];
const sizes = [16, 24, 32, 48];
const colours = ["#2563eb", "#15803d", "#dc2626", "#9333ea"];

export const meta = () => [{ title: "fmicon: Remix example" }];

export default function Index() {
  const [liked, setLiked] = useState(false);
  const [variant, setVariant] = useState("linear");

  return (
    <main>
      <h1>fmicon with Remix</h1>
      <p>Icons from fmicon-react, rendered on the server and in the browser.</p>

      <section>
        <h2>Basic icons</h2>
        <div className="row">
          <Home title="Home" />
          <Lock title="Lock" />
          <SearchNormal title="Search" />
        </div>
      </section>

      <section>
        <h2>Sizes and colours</h2>
        <div className="row">
          <Heart size={24} />
          <Heart size={32} color="#1265ec" />
          <Heart size={48} variant="bold" color="#e5484d" />
          <span className="muted">
            <Heart size={32} /> takes the text colour
          </span>
        </div>
      </section>

      <section>
        <h2>In a button</h2>
        <div className="row">
          <button type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}>
            <Heart size={20} variant={liked ? "bold" : "linear"} color={liked ? "#e5484d" : undefined} />
            {liked ? "Liked" : "Like"}
          </button>
          <button type="button" aria-label="Settings">
            <Lock size={20} />
          </button>
        </div>
      </section>

      <section>
        <h2>Pick a style</h2>
        <div className="buttons" role="group" aria-label="Style">
          {variants.map((key) => (
            <button key={key} type="button" aria-pressed={key === variant} onClick={() => setVariant(key)}>
              {key}
            </button>
          ))}
        </div>
        <div className="row preview">
          {sizes.map((size) => (
            <Lock key={size} size={size} variant={variant} title={`Lock ${size}`} />
          ))}
        </div>
        <div className="row preview">
          {colours.map((colour) => (
            <Lock key={colour} size={32} variant={variant} color={colour} />
          ))}
        </div>
        <pre>
          <code>{`<Lock size={32} variant="${variant}" />`}</code>
        </pre>
      </section>
    </main>
  );
}
