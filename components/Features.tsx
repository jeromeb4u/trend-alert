import { Crosshair, Mail, Clock, Lightbulb, Globe, History } from "lucide-react";

const features = [
  {
    icon: Crosshair,
    title: "Niche-First Trends",
    desc: "No global noise — only trends relevant to your specific content category.",
  },
  {
    icon: Mail,
    title: "Daily Alert Digest",
    desc: "One clean email per day with everything you need to act, nothing you don't.",
  },
  {
    icon: Clock,
    title: "Trend Age Indicator",
    desc: "See exactly how old a trend is. Catch ones that are rising, not already saturated.",
  },
  {
    icon: Lightbulb,
    title: "Content Angle Suggestions",
    desc: "AI-generated content angles for each trend — so you're not just aware, you're ready.",
  },
  {
    icon: Globe,
    title: "Multi-Platform Coverage",
    desc: "YouTube and TikTok tracked together. No switching tabs, no missing half the picture.",
  },
  {
    icon: History,
    title: "Historical Trend Data",
    desc: "See how trends behaved over time. Know the difference between a spike and a wave.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Built for creators who want an edge — not a firehose of data they have to filter themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}