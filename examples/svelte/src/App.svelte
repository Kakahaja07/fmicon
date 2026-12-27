<script>
  import { Icon } from "fmicon-svelte";
  // Icon data comes from the fmicon package. Named imports keep only these icons in the bundle.
  import { heart, home, notification, setting2, trash, wallet } from "fmicon";

  const icons = { home, heart, notification, setting2, wallet };
  const styles = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];

  let name = $state("home");
  let style = $state("linear");
  let liked = $state(false);
</script>

<main>
  <h1>fmicon with Svelte</h1>
  <p>Icons from <code>fmicon-svelte</code>, bundled with Vite.</p>

  <h2>Sizes and colours</h2>
  <div class="row">
    <Icon icon={heart} size={24} />
    <Icon icon={heart} size={32} color="#1265ec" />
    <Icon icon={heart} size={48} variant="bold" color="#e5484d" />
    <span class="muted"><Icon icon={heart} size={32} /> takes the text colour</span>
  </div>

  <h2>In a button</h2>
  <div class="row">
    <!-- The icon is decoration here: the button's text names it. -->
    <button type="button" aria-pressed={liked} onclick={() => (liked = !liked)}>
      <Icon icon={heart} size={20} variant={liked ? "bold" : "linear"} color={liked ? "#e5484d" : undefined} />
      {liked ? "Liked" : "Like"}
    </button>
    <!-- An icon-only button: the button gets the name, and the icon stays hidden. -->
    <button type="button" aria-label="Delete">
      <Icon icon={trash} size={20} />
    </button>
  </div>

  <h2>Pick an icon and a style</h2>
  <div class="buttons" role="group" aria-label="Icon">
    {#each Object.entries(icons) as [key, data] (key)}
      <button type="button" aria-pressed={key === name} onclick={() => (name = key)}>
        <Icon icon={data} size={20} />
        {key}
      </button>
    {/each}
  </div>
  <div class="buttons" role="group" aria-label="Style">
    {#each styles as key (key)}
      <button type="button" aria-pressed={key === style} onclick={() => (style = key)}>{key}</button>
    {/each}
  </div>
  <div class="preview">
    <Icon icon={icons[name]} size={96} variant={style} title={name} />
  </div>
  <pre><code>{`<Icon icon={${name}} size={96} variant="${style}" />`}</code></pre>
</main>
