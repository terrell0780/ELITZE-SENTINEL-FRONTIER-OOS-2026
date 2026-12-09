/// <reference types="vite/client" />

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "3dmol" {
  const content: any;
  export default content;
  export const createViewer: any;
  export const rasmolElementColors: any;
  export const builtinColorSchemes: any;
}

declare module "smiles-drawer" {
  const SmilesDrawer: any;
  export default SmilesDrawer;
  export class Drawer {
    constructor(options?: any);
    draw(tree: any, target: any, theme?: string, weights?: boolean, infoOnly?: boolean): void;
  }
  export function parse(
    smiles: string,
    success: (tree: any) => void,
    error?: (err: any) => void
  ): void;
}
