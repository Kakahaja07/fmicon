import type { IconBodyOptions, IconData } from "./render.js";

export interface SpriteOptions extends Pick<IconBodyOptions, "variant" | "color" | "strokeWidth"> {
  /** The full icon list, used to look up entries given as names. */
  icons?: IconData[];
  /** Prefix of every symbol id. Defaults to "fmicon". */
  prefix?: string;
}

export declare const spritePrefix: string;
export declare function symbolId(name: string, prefix?: string): string;
export declare function toSprite(list: Array<IconData | string>, options?: SpriteOptions): string;
