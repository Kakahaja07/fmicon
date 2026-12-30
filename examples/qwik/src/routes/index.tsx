import { component$, useSignal } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import type { IconVariant } from "fmicon";
import { heart, home, lock, searchNormal } from "fmicon";

import { Icon } from "../components/icon";

const variants: IconVariant[] = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];
const sizes = [16, 24, 32, 48];
const colours = ["#2563eb", "#15803d", "#dc2626", "#9333ea"];

export default component$(() => {
  const liked = useSignal(false);
  const variant = useSignal<IconVariant>("linear");

  return (
    <main>
      <h1>fmicon with Qwik</h1>
      <p>
        Icons from <code>fmicon</code>, rendered with <code>toSvg()</code> in a Qwik City app.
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
          <button type="button" aria-pressed={liked.value} onClick$={() => (liked.value = !liked.value)}>
            <Icon
              icon={heart}
              size={20}
              variant={liked.value ? "bold" : "linear"}
              color={liked.value ? "#e5484d" : undefined}
            />
            {liked.value ? "Liked" : "Like"}
          </button>
          <button type="button" aria-label="Settings">
            <Icon icon={lock} size={20} />
          </button>
        </div>
      </section>

      <section>
        <h2>Pick a style</h2>
        <div class="buttons" role="group" aria-label="Style">
          {variants.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === variant.value}
              onClick$={() => (variant.value = key)}
            >
              {key}
            </button>
          ))}
        </div>
        <div class="row preview">
          {sizes.map((size) => (
            <Icon key={size} icon={lock} size={size} variant={variant.value} title={`Lock ${size}`} />
          ))}
        </div>
        <div class="row preview">
          {colours.map((colour) => (
            <Icon key={colour} icon={lock} size={32} variant={variant.value} color={colour} />
          ))}
        </div>
        <pre>
          <code>{`<Icon icon={lock} size={32} variant="${variant.value}" />`}</code>
        </pre>
      </section>
    </main>
  );
});

export const head: DocumentHead = {
  title: "fmicon: Qwik example",
};
