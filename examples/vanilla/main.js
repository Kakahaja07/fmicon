// Named imports: the bundler keeps only these icons, not the whole set.
import { toSvg, home, heart, notification, setting2, wallet } from "fmicon";

const icons = { home, heart, notification, setting2, wallet };
const styles = ["linear", "bold", "bulk", "twotone", "duotone", "glass-light", "color"];

// 1. The same icon at three sizes and colours. With no color, it takes the text colour.
document.querySelector("#sizes").innerHTML = [
  toSvg(heart, { size: 24 }),
  toSvg(heart, { size: 32, color: "#1265ec" }),
  toSvg(heart, { size: 48, variant: "bold", color: "#e5484d" }),
].join("");

// 2. Swap the icon and the style on click.
let current = { icon: "home", style: "linear" };

function render() {
  const icon = icons[current.icon];
  document.querySelector("#preview").innerHTML = toSvg(icon, { size: 96, variant: current.style, title: current.icon });
  document.querySelector("#code").textContent = `toSvg(${current.icon}, { size: 96, variant: "${current.style}" })`;
  for (const button of document.querySelectorAll("[data-icon], [data-style]")) {
    const selected = button.dataset.icon === current.icon || button.dataset.style === current.style;
    button.setAttribute("aria-pressed", String(selected));
  }
}

function addButtons(container, names, key) {
  for (const name of names) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset[key] = name;
    if (key === "icon") {
      // The name is written on the button, so the icon is decoration (toSvg hides it from screen readers).
      button.innerHTML = `${toSvg(icons[name], { size: 20 })}<span>${name}</span>`;
    } else {
      button.textContent = name;
    }
    button.addEventListener("click", () => {
      current = { ...current, [key]: name };
      render();
    });
    container.append(button);
  }
}

addButtons(document.querySelector("#icon-buttons"), Object.keys(icons), "icon");
addButtons(document.querySelector("#style-buttons"), styles, "style");
render();
