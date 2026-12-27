import { Heart, Home, Notification, Setting2, Trash, Wallet } from "fmicon-react";

const nav = [
  { label: "Home", Icon: Home },
  { label: "Notifications", Icon: Notification },
  { label: "Wallet", Icon: Wallet },
  { label: "Settings", Icon: Setting2 },
];

export default function App() {
  return (
    <main className="mx-auto max-w-2xl space-y-10 px-4 py-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">fmicon with Tailwind CSS</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Icons draw with <code>currentColor</code>, so Tailwind's text colour classes colour them, and size classes
          size them.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Size with classes</h2>
        {/* A size class wins over the width and height that the component sets. */}
        <div className="flex items-end gap-4">
          <Home className="size-4" />
          <Home className="size-6" />
          <Home className="size-8" />
          <Home className="size-12" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Colour with text classes</h2>
        <div className="flex items-center gap-4">
          <Heart className="size-8 text-rose-600" variant="bold" />
          <Heart className="size-8 text-sky-600" />
          <Heart className="size-8 text-emerald-600" variant="bulk" />
          {/* No class: the icon takes the text colour of the page, light or dark. */}
          <Heart className="size-8" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Hover and selected states</h2>
        <nav className="flex flex-wrap gap-2" aria-label="Example">
          {nav.map(({ label, Icon }, i) => (
            <a
              key={label}
              href="#"
              aria-current={i === 0 ? "page" : undefined}
              className="group flex items-center gap-2 rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white dark:aria-[current=page]:bg-blue-950 dark:aria-[current=page]:text-blue-300"
            >
              {/* The icon follows the link's colour. It turns bold on hover and when selected. */}
              <Icon className="size-5 group-hover:hidden group-aria-[current=page]:hidden" />
              <Icon className="hidden size-5 group-hover:block group-aria-[current=page]:block" variant="bold" />
              {label}
            </a>
          ))}
        </nav>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Dark mode</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Switch your system to dark mode. The icons follow the text colour, and <code>dark:</code> classes can set
          another colour.
        </p>
        <div className="flex items-center gap-4">
          <Notification className="size-8 text-gray-900 dark:text-gray-100" />
          <Notification className="size-8 text-amber-600 dark:text-amber-400" variant="bulk" />
          <button
            type="button"
            aria-label="Delete"
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
          >
            <Trash className="size-5" />
          </button>
        </div>
      </section>
    </main>
  );
}
