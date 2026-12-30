export declare const CDN_BASE: string;
export declare const DEFAULT_TAG: string;

export declare class FmIcon extends HTMLElement {
  static readonly observedAttributes: readonly string[];
  connectedCallback(): void;
  disconnectedCallback(): void;
  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
  render(): Promise<void>;
}

export declare function defineFmIcon(tag?: string, registry?: CustomElementRegistry): boolean;
