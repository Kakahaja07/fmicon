import { createSignal, For } from "solid-js";
// Named icon data from fmicon; toSvg() turns an icon into an SVG string.
import { heart, home, lock, searchNormal } from "fmicon";

import Icon from "./Icon";

const variants = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];
const sizes = [16, 24, 32, 48];
const colours = ["#2563eb", "#15803d", "#dc2626", "#9333ea"];

export default function App() {
  const [liked, setLiked] = createSignal(false);
  const [variant, setVariant] = createSignal("linear");

  return (
    <main>
      <h1>fmicon with SolidJS</h1>
      <p>
        Icons from <code>fmicon</code>, rendered with <code>toSvg()</code> in a Solid app.
      </p>

      <section>
        <h2>Basic icons</h2>
        <div class="row">
          <Icon icon={home} size={24} title="Home" />
          <Icon icon={lock} size={24} title="Lock" />
          <Icon icon={searchNormal} size={24} title="Search" />
        </div>
      </section>

      <section>
        <h2>Sizes and colours</h2>
        <div class="row">
          <Icon icon={heart} size={24} />
          <Icon icon={heart} size={32} color="#1265ec" />
          <Icon icon={heart} size={48} variant="bold" color="#e5484d" />
          <span class="muted">
            <Icon icon={heart} size={32} /> takes the text colour
          </span>
        </div>
      </section>

      <section>
        <h2>In a button</h2>
        <div class="row">
          <button type="button" aria-pressed={liked()} onClick={() => setLiked(!liked())}>
            <Icon icon={heart} size={20} variant={liked() ? "bold" : "linear"} color={liked() ? "#e5484d" : undefined} />
            {liked() ? "Liked" : "Like"}
          </button>
          <button type="button" aria-label="Settings">
            <Icon icon={lock} size={20} />
          </button>
        </div>
      </section>

      <section>
        <h2>Pick a style</h2>
        <div class="buttons" role="group" aria-label="Style">
          <For each={variants}>
            {(key) => (
              <button type="button" aria-pressed={key === variant()} onClick={() => setVariant(key)}>
                {key}
              </button>
            )}
          </For>
        </div>
        <div class="row preview">
          <For each={sizes}>
            {(size) => <Icon icon={lock} size={size} variant={variant()} title={`Lock ${size}`} />}
          </For>
        </div>
        <div class="row preview">
          <For each={colours}>
            {(colour) => <Icon icon={lock} size={32} variant={variant()} color={colour} />}
          </For>
        </div>
        <pre>
          <code>{`<Icon icon={lock} size={32} variant="${variant()}" />`}</code>
        </pre>
      </section>
    </main>
  );
}
