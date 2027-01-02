import DefaultTheme from "vitepress/theme";
// Register the icons used in Markdown globally, so pages can drop them in
// without an import. Only these icons are bundled.
import { Heart, Home, Notification, SearchNormal, Setting2, Star } from "fmicon-vue";
import "./style.css";

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("FmHome", Home);
    app.component("FmHeart", Heart);
    app.component("FmNotification", Notification);
    app.component("FmSearch", SearchNormal);
    app.component("FmSetting", Setting2);
    app.component("FmStar", Star);
  },
};
