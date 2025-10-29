import Visualizer from "@/components/Visualizer";
import { products } from "@/lib/data";

export default function VisualizerPage() {
  const product = products[0];

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-base-200 bg-white/70 p-8 shadow-sm dark:border-base-700 dark:bg-base-900">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Visualizer
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-base-900 dark:text-white">
          Replace tiles in your room with WebXR and pattern controls.
        </h1>
        <p className="mt-3 text-sm text-base-500">
          Upload a floor plan or scan your space to preview finish, grout and
          lighting conditions. Works with iOS RoomPlan, Android depth APIs or
          manual layout input.
        </p>
      </header>
      <Visualizer product={product} />
    </div>
  );
}
