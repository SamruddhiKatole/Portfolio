// @react-three/fiber v8 extends the global JSX namespace,
// but @types/react@19 moved JSX to React.JSX.
// This augments the React module so native Three.js elements are recognized.
import type { ThreeElements } from "@react-three/fiber";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {};
