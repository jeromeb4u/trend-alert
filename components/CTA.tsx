import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to catch trends before they catch you?
        </h2>
        <p className="text-muted mb-8 max-w-lg mx-auto">
          Join 12,000+ creators who get niche-specific trend alerts every morning.
          Free to start. No credit card required.
        </p>
        <button className="bg-primary text-bg px-8 py-3.5 rounded-xl font-semibold text-lg hover:brightness-110 transition-all flex items-center gap-2 mx-auto">
          Get Started Free <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}