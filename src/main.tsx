import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";
// The one typeface, self-hosted (hebrew + latin subsets, all weights in one
// file per subset, loaded by unicode-range). No Google Fonts request.
import "@fontsource-variable/heebo";
import "./index.css";

export const createRoot = ViteReactSSG({ routes });
