<script setup>
import { Home, Lock, SearchNormal } from 'fmicon-vue'

const variants = ['linear', 'outline', 'bold', 'twotone', 'broken', 'duotone']
const sizes = [16, 24, 32, 48]
const colours = ['#2563eb', '#15803d', '#dc2626', '#9333ea']
const widths = [1, 1.5, 2, 3]
</script>

<template>
  <main>
    <h1>fmicon — Vue 3 Example</h1>
    <p>Using fmicon icons as Vue components.</p>

    <section>
      <h2>1. Basic icons</h2>
      <div class="row">
        <Home title="Home" />
        <Lock title="Lock" />
        <SearchNormal title="Search" />
      </div>
    </section>

    <section>
      <h2>2. Variants</h2>
      <div class="row">
        <div v-for="variant in variants" :key="variant" class="sample">
          <Lock :variant="variant" :size="32" />
          <span>{{ variant }}</span>
        </div>
      </div>
    </section>

    <section>
      <h2>3. Sizes</h2>
      <div class="row">
        <div v-for="size in sizes" :key="size" class="sample">
          <Home :size="size" />
          <span>{{ size }}px</span>
        </div>
      </div>
    </section>

    <section>
      <h2>4. Colours</h2>
      <div class="row">
        <div v-for="colour in colours" :key="colour" class="sample">
          <Home :size="32" :color="colour" />
          <span>{{ colour }}</span>
        </div>
      </div>
    </section>

    <section>
      <h2>5. Stroke widths</h2>
      <div class="row">
        <div v-for="width in widths" :key="width" class="sample">
          <Home variant="linear" :size="32" :stroke-width="width" />
          <span>{{ width }}</span>
        </div>
      </div>
    </section>
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #111827;
  background: #fff;
  line-height: 1.5;
}

main {
  max-width: 640px;
  margin: 40px auto;
  padding: 0 16px;
}

h1 { font-size: 1.5rem; }
h2 { font-size: 1.1rem; }
p, .sample span { color: #4b5563; }
section { margin-top: 2rem; }

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}

.sample {
  display: grid;
  grid-template-rows: 48px auto;
  justify-items: center;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
}
</style>