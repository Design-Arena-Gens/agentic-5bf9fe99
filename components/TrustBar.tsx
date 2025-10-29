import {
  MicroscopeIcon,
  ShieldIcon,
  TruckIcon,
  WrenchIcon
} from "./icons";

const items = [
  {
    title: "Sample Delivery",
    description: "24h dispatch with tracking",
    icon: TruckIcon
  },
  {
    title: "25-Year Warranty",
    description: "Material + finishing coverage",
    icon: ShieldIcon
  },
  {
    title: "Anti-slip Certified",
    description: "R9–R13 laboratory tested",
    icon: MicroscopeIcon
  },
  {
    title: "Installation Services",
    description: "Network of accredited installers",
    icon: WrenchIcon
  }
];

export default function TrustBar() {
  return (
    <section className="rounded-3xl border border-base-200 bg-base/40 p-6 backdrop-blur dark:border-base-700">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.title}
            className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm dark:bg-base-900"
          >
            <item.icon className="h-8 w-8 rounded-full border border-emerald/30 p-1.5 text-emerald" />
            <div>
              <p className="text-sm font-semibold text-base-900 dark:text-white">
                {item.title}
              </p>
              <p className="text-xs text-base-400">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
