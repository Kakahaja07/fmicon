# Icon styles glossary

Every fmicon icon has the same shape in all 9 styles. Only the look changes. This page shows the same four icons in every style so you can compare them fairly, with guidance on when to use each style, the smallest size that stays readable, and background and contrast cautions.

Not sure where to start? Pick **linear** for everyday UI, **bold** for selected states, and **color** or **glass** when an icon needs to be the hero.

## All 9 styles side by side

| Style | Home | Heart | Calendar | Settings |
|---|---|---|---|---|
| **Linear** | <img src="../packages/svg/icons/linear/home.svg" width="36" alt="Home in the linear style"> | <img src="../packages/svg/icons/linear/heart.svg" width="36" alt="Heart in the linear style"> | <img src="../packages/svg/icons/linear/calendar.svg" width="36" alt="Calendar in the linear style"> | <img src="../packages/svg/icons/linear/settings.svg" width="36" alt="Settings in the linear style"> |
| **Outline** | <img src="../packages/svg/icons/outline/home.svg" width="36" alt="Home in the outline style"> | <img src="../packages/svg/icons/outline/heart.svg" width="36" alt="Heart in the outline style"> | <img src="../packages/svg/icons/outline/calendar.svg" width="36" alt="Calendar in the outline style"> | <img src="../packages/svg/icons/outline/settings.svg" width="36" alt="Settings in the outline style"> |
| **Bold** | <img src="../packages/svg/icons/bold/home.svg" width="36" alt="Home in the bold style"> | <img src="../packages/svg/icons/bold/heart.svg" width="36" alt="Heart in the bold style"> | <img src="../packages/svg/icons/bold/calendar.svg" width="36" alt="Calendar in the bold style"> | <img src="../packages/svg/icons/bold/settings.svg" width="36" alt="Settings in the bold style"> |
| **Bulk** | <img src="../packages/svg/icons/bulk/home.svg" width="36" alt="Home in the bulk style"> | <img src="../packages/svg/icons/bulk/heart.svg" width="36" alt="Heart in the bulk style"> | <img src="../packages/svg/icons/bulk/calendar.svg" width="36" alt="Calendar in the bulk style"> | <img src="../packages/svg/icons/bulk/settings.svg" width="36" alt="Settings in the bulk style"> |
| **Twotone** | <img src="../packages/svg/icons/twotone/home.svg" width="36" alt="Home in the twotone style"> | <img src="../packages/svg/icons/twotone/heart.svg" width="36" alt="Heart in the twotone style"> | <img src="../packages/svg/icons/twotone/calendar.svg" width="36" alt="Calendar in the twotone style"> | <img src="../packages/svg/icons/twotone/settings.svg" width="36" alt="Settings in the twotone style"> |
| **Broken** | <img src="../packages/svg/icons/broken/home.svg" width="36" alt="Home in the broken style"> | <img src="../packages/svg/icons/broken/heart.svg" width="36" alt="Heart in the broken style"> | <img src="../packages/svg/icons/broken/calendar.svg" width="36" alt="Calendar in the broken style"> | <img src="../packages/svg/icons/broken/settings.svg" width="36" alt="Settings in the broken style"> |
| **Glass** | <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/home.svg"><img src="../packages/svg/icons/glass-light/home.svg" width="36" alt="Home in the glass style"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/heart.svg"><img src="../packages/svg/icons/glass-light/heart.svg" width="36" alt="Heart in the glass style"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/calendar.svg"><img src="../packages/svg/icons/glass-light/calendar.svg" width="36" alt="Calendar in the glass style"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/settings.svg"><img src="../packages/svg/icons/glass-light/settings.svg" width="36" alt="Settings in the glass style"></picture> |
| **Duotone** | <img src="../packages/svg/icons/duotone/home.svg" width="36" alt="Home in the duotone style"> | <img src="../packages/svg/icons/duotone/heart.svg" width="36" alt="Heart in the duotone style"> | <img src="../packages/svg/icons/duotone/calendar.svg" width="36" alt="Calendar in the duotone style"> | <img src="../packages/svg/icons/duotone/settings.svg" width="36" alt="Settings in the duotone style"> |
| **Color** | <img src="../packages/svg/icons/color/home.svg" width="36" alt="Home in the color style"> | <img src="../packages/svg/icons/color/heart.svg" width="36" alt="Heart in the color style"> | <img src="../packages/svg/icons/color/calendar.svg" width="36" alt="Calendar in the color style"> | <img src="../packages/svg/icons/color/settings.svg" width="36" alt="Settings in the color style"> |

The glass row uses `glass-light` on light backgrounds and `glass` on dark backgrounds, which is how glass icons should be used in a real interface. See [Dark mode](../README.md#dark-mode) in the README for the theme-switching snippet.

## Which style should I pick?

| Style | What it looks like | Good for | Minimum readable size |
|---|---|---|---|
| **Linear** | Thin, clean lines | Menus, buttons and everyday UI | 20px (16px for very simple icons) |
| **Outline** | Lines that stay the same thickness when resized | Design files, print and large sizes | 16px |
| **Bold** | Solid and filled in | Selected states, active tabs and emphasis | 16px |
| **Bulk** | Solid with a soft second layer | Feature lists and highlighted actions | 20px |
| **Twotone** | Main lines dark, small details light | Dashboards and data-heavy screens | 20px |
| **Broken** | Lines with small gaps, like a sketch | Fun, friendly brands and empty states | 24px |
| **Glass** | Shiny and 3D | App tiles, big headers and hero sections | 32px |
| **Duotone** | A line with a soft colour inside | Adding a little colour without going full colour | 20px |
| **Color** | Bright layers in six hues | Playful apps, feature cards and onboarding | 24px |

Minimum sizes are guidance, not hard rules. Simple shapes survive smaller sizes than detailed ones, so check the actual icon at the actual size before shipping.

## Style by style

### Linear

<img src="../packages/svg/icons/linear/home.svg" width="36" alt="Home in the linear style"> <img src="../packages/svg/icons/linear/heart.svg" width="36" alt="Heart in the linear style"> <img src="../packages/svg/icons/linear/calendar.svg" width="36" alt="Calendar in the linear style"> <img src="../packages/svg/icons/linear/settings.svg" width="36" alt="Settings in the linear style">

**What it looks like:** Thin, clean lines. **Good for:** menus, buttons and everyday ui.

- **Minimum readable size:** 20px (16px for very simple icons).
- **Background and contrast:** Follows `currentColor`, so it works on light and dark backgrounds as long as the text colour has enough contrast.
- **Try it:** [browse linear icons](https://fmicon.dev/icons/) or pass `variant="linear"`.

### Outline

<img src="../packages/svg/icons/outline/home.svg" width="36" alt="Home in the outline style"> <img src="../packages/svg/icons/outline/heart.svg" width="36" alt="Heart in the outline style"> <img src="../packages/svg/icons/outline/calendar.svg" width="36" alt="Calendar in the outline style"> <img src="../packages/svg/icons/outline/settings.svg" width="36" alt="Settings in the outline style">

**What it looks like:** Lines that stay the same thickness when resized. **Good for:** design files, print and large sizes.

- **Minimum readable size:** 16px.
- **Background and contrast:** Follows `currentColor`. Thin lines can disappear on busy or low-contrast backgrounds, so give them a plain background.
- **Try it:** [browse outline icons](https://fmicon.dev/icons/outline) or pass `variant="outline"`.

### Bold

<img src="../packages/svg/icons/bold/home.svg" width="36" alt="Home in the bold style"> <img src="../packages/svg/icons/bold/heart.svg" width="36" alt="Heart in the bold style"> <img src="../packages/svg/icons/bold/calendar.svg" width="36" alt="Calendar in the bold style"> <img src="../packages/svg/icons/bold/settings.svg" width="36" alt="Settings in the bold style">

**What it looks like:** Solid and filled in. **Good for:** selected states, active tabs and emphasis.

- **Minimum readable size:** 16px.
- **Background and contrast:** Follows `currentColor`. Its solid shapes stay readable at small sizes and on most backgrounds.
- **Try it:** [browse bold icons](https://fmicon.dev/icons/bold) or pass `variant="bold"`.

### Bulk

<img src="../packages/svg/icons/bulk/home.svg" width="36" alt="Home in the bulk style"> <img src="../packages/svg/icons/bulk/heart.svg" width="36" alt="Heart in the bulk style"> <img src="../packages/svg/icons/bulk/calendar.svg" width="36" alt="Calendar in the bulk style"> <img src="../packages/svg/icons/bulk/settings.svg" width="36" alt="Settings in the bulk style">

**What it looks like:** Solid with a soft second layer. **Good for:** feature lists and highlighted actions.

- **Minimum readable size:** 20px.
- **Background and contrast:** Follows `currentColor`. The soft layer needs a little contrast against the background or it can look washed out.
- **Try it:** [browse bulk icons](https://fmicon.dev/icons/bulk) or pass `variant="bulk"`.

### Twotone

<img src="../packages/svg/icons/twotone/home.svg" width="36" alt="Home in the twotone style"> <img src="../packages/svg/icons/twotone/heart.svg" width="36" alt="Heart in the twotone style"> <img src="../packages/svg/icons/twotone/calendar.svg" width="36" alt="Calendar in the twotone style"> <img src="../packages/svg/icons/twotone/settings.svg" width="36" alt="Settings in the twotone style">

**What it looks like:** Main lines dark, small details light. **Good for:** dashboards and data-heavy screens.

- **Minimum readable size:** 20px.
- **Background and contrast:** Follows `currentColor`. The light details are the first thing to vanish on low-contrast backgrounds.
- **Try it:** [browse twotone icons](https://fmicon.dev/icons/twotone) or pass `variant="twotone"`.

### Broken

<img src="../packages/svg/icons/broken/home.svg" width="36" alt="Home in the broken style"> <img src="../packages/svg/icons/broken/heart.svg" width="36" alt="Heart in the broken style"> <img src="../packages/svg/icons/broken/calendar.svg" width="36" alt="Calendar in the broken style"> <img src="../packages/svg/icons/broken/settings.svg" width="36" alt="Settings in the broken style">

**What it looks like:** Lines with small gaps, like a sketch. **Good for:** fun, friendly brands and empty states.

- **Minimum readable size:** 24px.
- **Background and contrast:** Follows `currentColor`. The gaps read as damage at small sizes, so keep it larger and on plain backgrounds.
- **Try it:** [browse broken icons](https://fmicon.dev/icons/broken) or pass `variant="broken"`.

### Glass

<picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/home.svg"><img src="../packages/svg/icons/glass-light/home.svg" width="36" alt="Home in the glass style"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/heart.svg"><img src="../packages/svg/icons/glass-light/heart.svg" width="36" alt="Heart in the glass style"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/calendar.svg"><img src="../packages/svg/icons/glass-light/calendar.svg" width="36" alt="Calendar in the glass style"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="../packages/svg/icons/glass/settings.svg"><img src="../packages/svg/icons/glass-light/settings.svg" width="36" alt="Settings in the glass style"></picture>

**What it looks like:** Shiny and 3D. **Good for:** app tiles, big headers and hero sections.

- **Minimum readable size:** 32px.
- **Background and contrast:** Made for dark backgrounds. On light backgrounds use the `glass-light` variant instead, and switch with the theme.
- **Try it:** [browse glass icons](https://fmicon.dev/icons/glass) or pass `variant="glass"`.

### Duotone

<img src="../packages/svg/icons/duotone/home.svg" width="36" alt="Home in the duotone style"> <img src="../packages/svg/icons/duotone/heart.svg" width="36" alt="Heart in the duotone style"> <img src="../packages/svg/icons/duotone/calendar.svg" width="36" alt="Calendar in the duotone style"> <img src="../packages/svg/icons/duotone/settings.svg" width="36" alt="Settings in the duotone style">

**What it looks like:** A line with a soft colour inside. **Good for:** adding a little colour without going full colour.

- **Minimum readable size:** 20px.
- **Background and contrast:** Follows `currentColor`, with a soft see-through fill. The fill can disappear on backgrounds close to the line colour.
- **Try it:** [browse duotone icons](https://fmicon.dev/icons/duotone) or pass `variant="duotone"`.

### Color

<img src="../packages/svg/icons/color/home.svg" width="36" alt="Home in the color style"> <img src="../packages/svg/icons/color/heart.svg" width="36" alt="Heart in the color style"> <img src="../packages/svg/icons/color/calendar.svg" width="36" alt="Calendar in the color style"> <img src="../packages/svg/icons/color/settings.svg" width="36" alt="Settings in the color style">

**What it looks like:** Bright layers in six hues. **Good for:** playful apps, feature cards and onboarding.

- **Minimum readable size:** 24px.
- **Background and contrast:** Keeps its own colours and ignores `color`. Check it against your background colour, especially saturated brand backgrounds.
- **Try it:** [browse color icons](https://fmicon.dev/icons/color) or pass `variant="color"`.

## Quick picker

| If you are building... | Start with |
|---|---|
| Menus, toolbars and buttons | Linear |
| A selected tab or active state | Bold |
| A dashboard with lots of small icons | Twotone or linear |
| A feature list or pricing page | Bulk or duotone |
| A playful consumer app | Color or broken |
| App tiles or a big marketing header | Glass (dark) or glass-light (light) |
| Design files or print | Outline |

## Mixing styles

Mixing two styles in one interface usually works when each style has a job, for example linear for navigation and bold for the selected item, or linear everywhere with color reserved for feature cards. Mixing three or more styles in the same view tends to look accidental, so keep one main style and use the others as accents.

See also [The 9 styles](../README.md#the-9-styles) and [Dark mode](../README.md#dark-mode) in the README, and the [accessible icons guide](accessibility.md) for naming icons for screen readers.
