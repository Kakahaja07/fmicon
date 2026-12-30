export interface CliOptions {
  variant?: string;
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  title?: string;
  output?: string;
}

export interface CliIO {
  icons?: Array<{ name: string; [key: string]: unknown }>;
  stdout?: (text: string) => void;
  stderr?: (text: string) => void;
  writeFile?: (path: string, content: string) => void;
}

export declare const helpText: string;
export declare function parseArgs(argv: string[]): { help: true } | { command?: string; name?: string; options: CliOptions };
export declare function suggestNames(name: string, icons: Array<{ name: string }>, limit?: number): string[];
export declare function run(argv: string[], io?: CliIO): number;
