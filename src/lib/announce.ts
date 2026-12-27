/** The hidden status line in __root.tsx that `announce` writes to. */
export const ANNOUNCER_ID = "announcer";

let timer = 0;

/** Tells screen reader users something that is otherwise only shown, like a tick on a copy button. */
export function announce(message: string) {
  const region = document.getElementById(ANNOUNCER_ID);
  if (!region) return;
  window.clearTimeout(timer);
  // Emptied first, so that the same message twice in a row is read twice
  region.textContent = "";
  timer = window.setTimeout(() => {
    region.textContent = message;
    // Not left behind for someone reading through the page later
    timer = window.setTimeout(() => (region.textContent = ""), 4000);
  }, 100);
}

/** Copies `text` and announces the result, e.g. "Copied command". False when the browser blocks it. */
export async function copyText(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    announce("Copy blocked by the browser");
    return false;
  }
  announce(`Copied ${what}`);
  return true;
}
