import Link from "next/link";
import { SectionIntro, StatCard, TimelineCard } from "@/components/ui/primitives";
import {
  howStats,
  coreFeatureBlocks,
  sevenStepFlow,
  advancedStacks,
  integrations,
} from "@/data/howItWorks";

export default function HowItWorksPage() {
  return (
    <div className="space-y-24">
      <Hero />
      <CoreFeatures />
      <SevenSteps />
      <AdvancedStack />
      <Integrations />
      <BottomCta />
    </div>
  );
}

function Hero() {
  return (
    <section className="rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-10">
      <SectionIntro
        eyebrow="Platform Features"
        title="Everything you need to scale creator marketing"
        description="AI discovery, automated workflows, and real-time analytics engineered to run creator programs at enterprise scale."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {howStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

function CoreFeatures() {
  return (
    <section className="space-y-10">
      <SectionIntro
        eyebrow="Core Features"
        title="Powerful capabilities for every stage"
        description="Microlect covers discovery, risk mitigation, and budget intelligence out of the box."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {coreFeatureBlocks.map((feature) => (
          <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-2xl text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {feature.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function SevenSteps() {
  return (
    <section className="space-y-10">
      <SectionIntro
        eyebrow="How It Works"
        title="From setup to success in 7 steps"
        description="A streamlined process that takes you from kickoff to performance optimization with minimal lift."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {sevenStepFlow.map((step) => (
          <TimelineCard
            key={step.title}
            step={step.step}
            duration={step.duration}
            title={step.title}
            description={step.description}
            bullets={step.bullets}
          />
        ))}
      </div>
    </section>
  );
}

function AdvancedStack() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-slate-950/60 p-10 space-y-10">
      <SectionIntro
        eyebrow="Advanced Capabilities"
        title="Engineered for maximum scale"
        description="Unlock predictive analytics, automation, and intelligence built for enterprise teams."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {advancedStacks.map((stack) => (
          <div key={stack.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stack.capsule}</p>
            <h3 className="mt-3 font-display text-2xl text-white">{stack.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {stack.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center">
      <SectionIntro
        eyebrow="Platform Support"
        title="Seamless integrations"
        description="Connect and manage campaigns across the platforms that matter most."
        align="center"
      />
      <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-semibold text-white">
        {integrations.map((platform) => (
          <span key={platform} className="rounded-full border border-white/15 px-5 py-2">
            {platform}
          </span>
        ))}
      </div>
    </section>
  );
}

function BottomCta() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-brand to-indigo-500 p-10 text-center text-white">
      <p className="text-sm uppercase tracking-[0.3em]">Ready to transform?</p>
      <h2 className="mt-3 font-display text-4xl">Run your first Microlect campaign</h2>
      <p className="mt-2 text-base text-white/80">
        Performance guaranteed • Setup in 5 minutes • Cancel anytime
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-900">
          Start Campaign
        </Link>
        <Link href="https://cal.com/team/microlect/microlect-demo" className="rounded-full border border-white/70 px-6 py-3 text-base font-semibold">
          Book a Demo
        </Link>
      </div>
    </section>
  );
}
