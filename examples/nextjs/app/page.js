import { Home, Lock, SearchNormal } from 'fmicon-react'

import FavouriteButton from './FavouriteButton'

const variants = ['linear', 'outline', 'bold', 'twotone', 'broken', 'duotone']
const sizes = [16, 24, 32, 48]
const colours = ['#2563eb', '#15803d', '#dc2626', '#9333ea']
const widths = [1, 1.5, 2, 3]

export default function Page() {
  return (
    <main>
      <h1>fmicon — Next.js Example</h1>
      <p>Using fmicon icons in server and client components.</p>

      <section>
        <h2>1. Basic icons</h2>
        <div className="row">
          <Home title="Home" />
          <Lock title="Lock" />
          <SearchNormal title="Search" />
        </div>
      </section>

      <section>
        <h2>2. Variants</h2>
        <div className="row">
          {variants.map((variant) => (
            <div key={variant} className="sample">
              <Lock variant={variant} size={32} />
              <span>{variant}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>3. Sizes</h2>
        <div className="row">
          {sizes.map((size) => (
            <div key={size} className="sample">
              <Home size={size} />
              <span>{size}px</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>4. Colours</h2>
        <div className="row">
          {colours.map((colour) => (
            <div key={colour} className="sample">
              <Home size={32} color={colour} />
              <span>{colour}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>5. Stroke widths</h2>
        <div className="row">
          {widths.map((width) => (
            <div key={width} className="sample">
              <Home variant="linear" size={32} strokeWidth={width} />
              <span>{width}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>6. Client component</h2>
        <FavouriteButton />
      </section>
    </main>
  )
}
