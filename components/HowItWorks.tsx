import { Target, Mail, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Target,
    title: "Set Your Niche",
    desc: "Choose your content categories — gaming, plant-based cooking, fitness, tech reviews. Pick up to your plan's limit.",
  },
  {
    num: "02",
    icon: Mail,
    title: "Receive Daily Alerts",
    desc: "Every morning at your chosen time, get a digest of what's trending in your niches — ranked by velocity and freshness.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Create First",
    desc: "Each alert includes a content angle suggestion. You create, publish, and ride the wave before it peaks.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Three steps to trend-first content.
          </h2>
        </div>

        <div className="relative flex flex-col md:flex-row items-start gap-8 md:gap-6">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+3rem)] right-[calc(16.67%+3rem)] h-px border-t-2 border-dashed border-border" />

          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center relative">
              <div className="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center mb-4 relative z-10">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-5xl font-bold text-surface line-clamp-none mb-3">
                {step.num}
              </span>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}