import { TrendingUp, Clock, Lightbulb, Youtube, Clock3 } from "lucide-react";

const mockTrends = [
  {
    platform: "YouTube",
    name: "#PlantBasedProtein revolution",
    velocity: "+418%",
    age: "2h ago",
    angle: "Compare plant vs whey — controversy angle wins",
    hot: true,
  },
  {
    platform: "TikTok",
    name: "Studio Ghibli food aesthetic",
    velocity: "+267%",
    age: "5h ago",
    angle: "Wholesome cooking meets anime art style",
    hot: false,
  },
  {
    platform: "YouTube",
    name: "Budget mechanical keyboards",
    velocity: "+184%",
    age: "8h ago",
    angle: "Under $50 challenge format",
    hot: false,
  },
  {
    platform: "TikTok",
    name: "Miserable luxury aesthetic",
    velocity: "+142%",
    age: "12h ago",
    angle: "Irony + fashion unboxing combo",
    hot: false,
  },
];

export default function AlertPreview() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Alert Preview
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Your daily digest, decoded.
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Every alert includes the trend, how fast it&apos;s moving, how fresh it
            is, and a content angle to ride it.
          </p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Today&apos;s Niche Trends</h3>
              <p className="text-sm text-muted">Plant-based cooking &bull; 4 new trends</p>
            </div>
          </div>

          <div className="space-y-3">
            {mockTrends.map((trend, i) => (
              <div
                key={i}
                className={`bg-bg border rounded-xl p-4 flex flex-col md:flex-row md:items-center gap-4 transition-all hover:brightness-105 ${
                  trend.hot ? "border-l-4 border-l-primary" : "border-border"
                }`}
              >
                <div className="flex items-center gap-3 md:w-40 shrink-0">
                  <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                    {trend.platform === "YouTube" ? (
                      <span className="text-xs font-bold text-secondary">YT</span>
                    ) : (
                      <span className="text-xs font-bold text-primary">TT</span>
                    )}
                  </div>
                  <span className="text-xs text-muted">{trend.platform}</span>
                  {trend.hot && (
                    <span className="text-[10px] font-bold bg-secondary/20 text-secondary px-2 py-0.5 rounded-full">
                      HOT
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm mb-1">{trend.name}</p>
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      {trend.velocity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock3 className="w-3 h-3" />
                      {trend.age}
                    </span>
                  </div>
                </div>

                <div className="md:w-64 shrink-0">
                  <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/30 rounded-lg px-3 py-2">
                    <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0" />
                    <p className="text-xs text-primary leading-tight">{trend.angle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted">Digest sent 6:00 AM today</span>
            <button className="text-xs text-primary font-medium hover:underline">
              View full digest →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}