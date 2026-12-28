/**
 * Maps zod validation messages (authored in English in lib/forms/schemas.ts)
 * to the active locale for display. The schema layer stays English on both
 * client and server; client forms run the parsed/returned field errors through
 * this map before showing them, so French users see French validation copy
 * while the server keeps canonical English messages.
 *
 * `map` comes from the dictionary (`t.forms.errors`). For English it is an
 * empty object, so this is an identity pass. Any unmapped string falls through
 * unchanged, which keeps behaviour safe if a schema message changes.
 */
export function localizeErrors(
  map: Record<string, string>,
  errors: Record<string, string>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(errors)) {
    out[key] = map[value] ?? value;
  }
  return out;
}
