import { assistantConfig } from "../config";
import { groq } from "./groq";
import type { Provider } from "./types";

const providers: Record<typeof assistantConfig.provider, Provider> = { groq };

/** The provider chosen in config. */
export function getProvider(): Provider {
  return providers[assistantConfig.provider];
}

export type { FailureKind, Provider } from "./types";
