<script setup lang="ts">
import { computed, ref } from "vue";
// Named imports from fmicon-vue: each icon is a Vue component.
import { Heart, Home, Lock, SearchNormal, Setting2 } from "fmicon-vue";
import type { IconVariant } from "fmicon-vue";

const variants: IconVariant[] = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone", "glass-light", "color"];
const sizes = [16, 24, 32, 48];
const colours = ["#2563eb", "#15803d", "#dc2626", "#9333ea"];

const liked = ref(false);
const variant = ref<IconVariant>("linear");
const previewSize = computed(() => sizes[2]);
</script>

<template>
  <div class="page">
    <h1>fmicon with Nuxt</h1>
    <p>Using fmicon icons as Vue components in a Nuxt app, rendered on the server and in the browser.</p>

    <section>
      <h2>Basic icons</h2>
      <div class="row">
        <Home title="Home" />
        <Lock title="Lock" />
        <SearchNormal title="Search" />
      </div>
    </section>

    <section>
      <h2>Sizes and colours</h2>
      <div class="row">
        <Heart :size="24" />
        <Heart :size="32" color="#1265ec" />
        <Heart :size="48" variant="bold" color="#e5484d" />
        <span class="muted"><Heart :size="32" /> takes the text colour</span>
      </div>
    </section>

    <section>
      <h2>In a button</h2>
      <div class="row">
        <button type="button" :aria-pressed="liked" @click="liked = !liked">
          <Heart :size="20" :variant="liked ? 'bold' : 'linear'" :color="liked ? '#e5484d' : undefined" />
          {{ liked ? "Liked" : "Like" }}
        </button>
        <button type="button" aria-label="Settings">
          <Setting2 :size="20" />
        </button>
      </div>
    </section>

    <section>
      <h2>Pick a style</h2>
      <div class="buttons" role="group" aria-label="Style">
        <button
          v-for="key in variants"
          :key="key"
          type="button"
          :aria-pressed="key === variant"
          @click="variant = key"
        >
          {{ key }}
        </button>
      </div>
      <div class="row preview">
        <Lock v-for="size in sizes" :key="size" :size="size" :variant="variant" :title="`Lock ${size}`" />
      </div>
      <div class="row preview">
        <Lock v-for="colour in colours" :key="colour" :size="previewSize" :variant="variant" :color="colour" />
      </div>
      <pre><code>{{ `<Lock :size="32" variant="${variant}" />` }}</code></pre>
    </section>
  </div>
</template>

<style>
body {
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

pre {
  overflow-x: auto;
  padding: 12px;
  border-radius: 8px;
  background: #111827;
  color: #f9fafb;
}
</style>
