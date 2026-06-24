import { EarthScene } from "./EarthScene";
import { EarthControls } from "./EarthControls";

export function EarthContainer() {
  return (
    <section className="relative h-full w-full overflow-hidden">
      <EarthScene />
      <EarthControls />
    </section>
  );
}
