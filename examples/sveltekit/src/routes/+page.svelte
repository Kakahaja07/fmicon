<script>
  import { Icon } from "fmicon-svelte";
  // Icon data comes from the fmicon package. Named imports keep only these icons in the bundle.
  import { heart, home, lock, notification, searchNormal, setting2 } from "fmicon";

  const variants = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];
  const sizes = [16, 24, 32, 48];
  const colours = ["#2563eb", "#15803d", "#dc2626", "#9333ea"];

  let liked = $state(false);
  let variant = $state("linear");
</script>

<main>
  <h1>fmicon with SvelteKit</h1>
  <p>Icons from <code>fmicon-svelte</code>, rendered on the server and in the browser.</p>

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
      <span class="muted"><Icon icon={heart} size={32} /> takes the text colour</span>
    </div>
  </section>

  <section>
    <h2>In a button</h2>
    <div class="row">
      <button type="button" aria-pressed={liked} onclick={() => (liked = !liked)}>
        <Icon icon={heart} size={20} variant={liked ? "bold" : "linear"} color={liked ? "#e5484d" : undefined} />
        {liked ? "Liked" : "Like"}
      </button>
      <button type="button" aria-label="Settings">
        <Icon icon={setting2} size={20} />
      </button>
    </div>
  </section>

  <section>
    <h2>Pick a style</h2>
    <div class="buttons" role="group" aria-label="Style">
      {#each variants as key (key)}
        <button type="button" aria-pressed={key === variant} onclick={() => (variant = key)}>{key}</button>
      {/each}
    </div>
    <div class="row preview">
      {#each sizes as size (size)}
        <Icon icon={notification} size={size} variant={variant} title={`Notification ${size}`} />
      {/each}
    </div>
    <div class="row preview">
      {#each colours as colour (colour)}
        <Icon icon={notification} size={32} variant={variant} color={colour} />
      {/each}
    </div>
  </section>
</main>

<style>
  :global(body) {
    font-family: system-ui, -apple-system, sans-serif;
    max-width: 640px;
    margin: 40px auto;
    padding: 0 16px;
    color: #111827;
    line-height: 1.5;
  }

  h1 { font-size: 1.5rem; margin-bottom: 0.25rem; }
  h2 { font-size: 1.1rem; margin-top: 2rem; }
  p { color: #4b5563; }

  .row,
  .buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    background: white;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  button[aria-pressed="true"] {
    border-color: #1265ec;
    background: #eff5ff;
    color: #1265ec;
  }

  .preview {
    margin-top: 12px;
    padding: 16px;
    border-radius: 12px;
    background: #f3f4f6;
  }
</style>
