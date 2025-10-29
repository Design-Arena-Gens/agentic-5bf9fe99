const looks = ["Modern", "Classic", "Industrial", "Minimal"];
const rooms = ["Kitchen", "Dining", "Utility", "Outdoor"];
const attributes = ["Material", "Finish", "Size", "Color"];

export default function ShopBySections() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <div className="rounded-[2.5rem] border border-base-200 bg-white/80 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Shop by look
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-base-500">
          {looks.map((item) => (
            <li key={item} className="flex justify-between">
              <span>{item}</span>
              <span className="text-emerald">→</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[2.5rem] border border-base-200 bg-white/80 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Shop by room
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-base-500">
          {rooms.map((item) => (
            <li key={item} className="flex justify-between">
              <span>{item}</span>
              <span className="text-emerald">→</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[2.5rem] border border-base-200 bg-white/80 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Shop by attribute
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-base-500">
          {attributes.map((item) => (
            <li key={item} className="flex justify-between">
              <span>{item}</span>
              <span className="text-emerald">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
