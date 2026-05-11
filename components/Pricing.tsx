import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "Dip your toes in. Test your niche.",
    features: ["1 niche", "Weekly digest", "Basic trend data", "Email support"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Starter",
    price: "$9",
    period: "/month",
    desc: "For creators building momentum.",
    features: [
      "3 niches",
      "Daily alerts",
      "Trend age indicators",
      "Content angle suggestions",
      "Email support",
    ],
    cta: "Get Starter",
    popular: true,
  },
  {
    name: "Growth",
    price: "$19",
    period: "/month",
    desc: "For creators who treat content like a business.",
    features: [
      "Unlimited niches",
      "Daily alerts",
      "Historical trend data",
      "Content angle suggestions",
      "API access",
      "Priority support",
    ],
    cta: "Get Growth",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Start free. Scale when ready.
          </h2>
          <p className="text-muted max-w-md mx-auto">
            No hidden fees. No surprise charges. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`bg-surface border rounded-xl p-6 flex flex-col gap-5 transition-all ${
                tier.popular
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border hover:border-primary/40"
              }`}
            >
              {tier.popular && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold bg-primary text-bg px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              {!tier.popular && i === 2 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold bg-success/20 text-success px-3 py-1 rounded-full border border-success/30">
                    Best Value
                  </span>
                </div>
              )}

              <div>
                <div className="text-2xl font-bold">{tier.price}</div>
                <div className="text-sm text-muted">{tier.period}</div>
                <div className="text-sm text-muted mt-1">{tier.desc}</div>
              </div>

              <ul className="space-y-2.5 flex-1">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  tier.popular
                    ? "bg-primary text-bg hover:brightness-110"
                    : "bg-bg border border-border text-text hover:border-primary"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}