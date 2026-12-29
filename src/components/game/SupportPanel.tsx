import { ArrowRight, LifeBuoy } from "lucide-react";
import { panel, primaryButton, secondaryButton } from "@/components/game/ui";

export function SupportPanel() {
  return (
    <section aria-labelledby="support-heading" className={`${panel("bg-soft-pink")} pov-rise-in space-y-4`}>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-cream">
          <LifeBuoy className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 id="support-heading" className="text-xl font-extrabold">
          Need someone to talk to?
        </h2>
      </div>
      <p className="font-semibold leading-relaxed">
        Your game results and answers stay private on this device. They are not shown to peers, doctors, or the
        analytics dashboard.
      </p>
      <p className="font-semibold leading-relaxed">
        You can continue anonymously without sharing your name or email. If you choose support, SHY will show you
        exactly what would be shared and ask for your consent first. Nothing is sent automatically.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href="/support/case?role=peer" className={primaryButton}>
          Talk to a peer advocate <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
        <a href="/support/case?role=doctor" className={secondaryButton}>
          Talk to a doctor <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
      <div className="flex flex-wrap gap-3 pt-1">
        <a href="/games" className={secondaryButton}>Continue privately</a>
        <a href="/games" className={secondaryButton}>Back to Games Hub</a>
      </div>
    </section>
  );
}
