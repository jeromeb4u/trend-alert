import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-muted">2,400+ trends detected today</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Trend alerts built for{" "}
          <span className="text-primary">your niche.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10">
          Stop filtering through global noise. Set your niche once and get a daily
          digest of what&apos;s actually trending in your category — with content
          angles and trend age indicators.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="bg-primary text-bg px-8 py-3.5 rounded-xl font-semibold text-lg hover:brightness-110 transition-all flex items-center gap-2">
            Start Free <ArrowRight className="w-5 h-5" />
          </button>
          <button className="text-text border border-border px-8 py-3.5 rounded-xl font-semibold text-lg hover:border-primary transition-all flex items-center gap-2">
            <Play className="w-4 h-4" /> See How It Works
          </button>
        </div>

        {/* Mock Dashboard Preview */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span className="text-sm font-medium">Live Niche Dashboard</span>
              </div>
              <span className="text-xs text-muted">Gaming niche</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "#Helldivers2 strategies", plat: "YT", vel: "+312%", age: "1h", angle: "Tutorial & loadout guides" },
                { name: "Retro gaming builds", plat: "TT", vel: "+89%", age: "4h", angle: "Nostalgia + build series" },
                { name: "Gaming chair reviews", plat: "YT", vel: "+156%", age: "6h", angle: "Comparison format" },
              ].map((t, i) => (
                <div
                  key={i}
                  className={`bg-bg border border-border rounded-xl p-4 ${i === 0 ? "border-l-2 border-l-primary" : ""}`}
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface text-muted">
                      {t.plat}
                    </span>
                    <span className="text-[10px] text-success font-medium">{t.vel}</span>
                  </div>
                  <p className="text-xs font-medium mb-2 leading-tight">{t.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted">{t.age} ago</span>
                    <span className="text-[10px] text-primary">Angle: {t.angle.split(" ")[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}