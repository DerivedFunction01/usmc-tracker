/** The shared no-pack empty state. One form for every
 * pack-gated surface: it names its own surface and its own
 * state, nothing else. Home: home-defect-register.md Lane D
 * (class E2's cure). */
export function PackGateNotice({
  surface,
  action = "open",
}: {
  surface: string;
  action?: string;
}) {
  return <p>Import a records pack to {action} {surface}.</p>;
}
