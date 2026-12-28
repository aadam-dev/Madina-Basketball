import en, { type Messages } from "./en";
import fr from "./fr";
import type { Locale } from "../config";

export const dictionaries: Record<Locale, Messages> = { en, fr };
export type { Messages };
