import Image from "next/image";
import Link from "next/link";
import {
  SectionIntro,
  StatCard,
  PillTag,
  TimelineCard,
} from "@/components/ui/primitives";
import {
  heroStats,
  trustBadges,
  creatorShowcase,
  autopilotHighlights,
  discoveryCreators,
  discoveryMetrics,
  processSteps,
  successHighlight,
  successLogos,
  featureBlocks,
  industryPerformance,
  scheduleSlots,
} from "@/data/home";

export default function Home() {
  return (
    <div className="space-y-24">
      <HeroSection />
      <DemoScheduler />
      <TrustedBy />
      <CreatorShowcase />
      <AutopilotHighlights />
      <DiscoverySection />
      <ProcessSection />
      <SuccessStories />
      <PlatformFeatures />
      <IndustryInsights />
      <FinalCta />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10 shadow-[0_25px_80px_rgba(15,23,42,0.45)]">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
        <PillTag>0 Subscription Fee</PillTag>
        <PillTag variant="muted">Pay for Performance</PillTag>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-base font-semibold uppercase tracking-[0.35em] text-slate-300">
              Scale instantly
            </p>
            <h1 className="font-display text-5xl leading-tight text-white sm:text-6xl">
              Grow with 100M+ Micro-Creators on Microlect
            </h1>
            <p className="text-lg text-slate-300">
              Performance guaranteed, no hassle. Launch campaigns, match creators, and only pay when verified results come in.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Create brand campaigns
            </Link>
            <Link
              href="https://cal.com/team/microlect/microlect-demo"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white hover:border-white/60"
            >
              Book a Demo
            </Link>
          </div>
        </div>
        <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-slate-900/60 p-4 text-sm text-slate-200">
              Performance guaranteed. No hassle.
            </div>
            <div className="rounded-2xl bg-emerald-400/20 p-4 text-emerald-200">
              Pay only for verified results.
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(130,145,255,0.35),transparent_55%)]" />
    </section>
  );
}

function DemoScheduler() {
  return (
    <section className="grid gap-8 rounded-[32px] border border-white/10 bg-slate-950/60 p-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <SectionIntro
          eyebrow="Schedule Your Demo"
          title="Choose a time that works for you"
          description="Speak with Steven from Microlect to see how to scale with micro-creators while only paying for delivered results."
        />
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <Image
            src="https://eu.ui-avatars.com/api/?background=000000&color=f9f9f9&bold=true&name=Microlect"
            alt="Microlect host"
            width={64}
            height={64}
            className="rounded-2xl"
          />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Microlect Demo</p>
            <p className="font-display text-2xl text-white">30 min with Steven</p>
            <p className="text-sm text-slate-400">
              wechat: shdeve36 • whatsapp: +1-617-671-9090 • steven@microlect.ai
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Duration" value="30 min" detail="Live walkthrough" />
          <StatCard label="Format" value="Cal Video" detail="Secure link" />
          <StatCard label="Response" value="Under 10m" detail="Weekdays" />
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="mb-4 flex items-center gap-3 text-sm text-slate-300">
          <Image
            src="https://app.cal.com/app-store/dailyvideo/icon.svg"
            alt="Cal"
            width={32}
            height={32}
          />
          December 2025
        </div>
        <div className="grid grid-cols-2 gap-3">
          {scheduleSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40"
            >
              {slot}
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-400">Performance guaranteed • No upfront fees • Cancel anytime</p>
      </div>
    </section>
  );
}

function TrustedBy() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-8">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Trusted by 300+ businesses
          </p>
          <p className="font-display text-3xl text-white">Of all types and sizes</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {trustBadges.map((badge) => (
            <span key={badge} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreatorShowcase() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="Active Campaigns"
        title="2,847 campaigns scaling right now"
        description="Preview of the micro-creators delivering results for Microlect brands this week."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {creatorShowcase.map((creator) => (
          <article key={creator.name} className="grid gap-4 rounded-[32px] border border-white/10 bg-white/5 p-6 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <Image
                src={creator.avatar}
                alt={creator.name}
                width={180}
                height={180}
                className="h-36 w-full rounded-3xl object-cover"
              />
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{creator.role}</p>
                <h3 className="font-display text-2xl text-white">{creator.name}</h3>
                <p className="text-sm text-slate-400">{creator.niche}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm text-slate-300">
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-slate-500">Followers</dt>
                  <dd className="text-lg text-white">{creator.followers}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-slate-500">Collabs</dt>
                  <dd className="text-lg text-white">{creator.collaborations}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-slate-500">Engagement</dt>
                  <dd className="text-lg text-emerald-300">{creator.engagement}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-slate-500">Platform</dt>
                  <dd className="text-lg text-white">{creator.platform}</dd>
                </div>
              </dl>
            </div>
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <Image
                src={creator.preview}
                alt={`${creator.name} preview`}
                width={640}
                height={360}
                className="rounded-2xl"
              />
              <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                <span>{creator.platform}</span>
                <span className="text-emerald-300">{creator.views}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AutopilotHighlights() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-slate-950/60 p-8 md:grid-cols-3">
      {autopilotHighlights.map((item) => (
        <div key={item.title} className="rounded-3xl border border-white/5 bg-white/5 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            {item.title}
          </p>
          <p className="mt-3 text-base text-slate-200">{item.description}</p>
        </div>
      ))}
    </section>
  );
}

function DiscoverySection() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8">
        <SectionIntro
          eyebrow="Creator Discovery"
          title="Find perfect creators in seconds"
          description="Microlect analyzes content, audience demographics, and engagement to match each brief with verified creators."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {discoveryMetrics.map((metric) => (
            <StatCard key={metric.label} label={metric.label} value={metric.value} />
          ))}
        </div>
        <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
          View All Creators
          <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Creator Dashboard</p>
            <p className="text-sm text-slate-300">Filtered by TikTok · Instagram · YouTube</p>
          </div>
          <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
            Live
          </span>
        </div>
        <div className="mt-6 space-y-4">
          {discoveryCreators.map((creator) => (
            <div key={creator.name} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Micro Creator</p>
                  <p className="font-display text-xl text-white">{creator.name}</p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{creator.pricing}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-sm text-slate-300">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Followers</p>
                  <p className="text-white">{creator.followers}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Engagement</p>
                  <p className="text-emerald-300">{creator.engagement}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Rating</p>
                  <p className="text-white">{creator.sentiment.toFixed(1)}</p>
                </div>
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">Content Focus</p>
              <p className="text-sm text-slate-300">{creator.niches}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-emerald-400/10 p-4 text-sm text-emerald-100">
          +347% Campaign ROI · +12.8K new customers · 8.7% engagement rate
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="The Process"
        title="How Microlect Works"
        description="From discovery to payments, everything runs on autopilot so you can focus on growth."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {processSteps.map((step) => (
          <TimelineCard
            key={step.step}
            step={step.step}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>
    </section>
  );
}

function SuccessStories() {
  return (
    <section className="grid gap-10 rounded-[32px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <SectionIntro
          eyebrow="Success Stories"
          title="Real results from real brands"
          description="See how teams scale instantly with Microlect's AI-driven creator engine."
        />
        <p className="text-xl text-slate-200">“{successHighlight.quote}”</p>
        <p className="text-sm text-slate-400">{successHighlight.author} • {successHighlight.role}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {successHighlight.metrics.map((metric) => (
            <StatCard key={metric.label} {...metric} />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {successLogos.map((logo) => (
          <div key={logo.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-5 py-4">
            <div>
              <p className="font-display text-xl text-white">{logo.name}</p>
              <p className="text-sm text-slate-400">{logo.industry}</p>
            </div>
            <span className="text-sm font-semibold text-emerald-300">{logo.result}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlatformFeatures() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="Platform Features"
        title="The complete AI-powered creator marketing platform"
        description="From discovery to payment, Microlect is the operating system for micro-creator campaigns."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {featureBlocks.map((feature) => (
          <div key={feature.title} className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{feature.metric}</p>
            <h3 className="mt-3 font-display text-2xl text-white">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function IndustryInsights() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="Industry Insights"
        title="Performance by industry"
        description="Benchmarks to shape your next creator wave."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {industryPerformance.map((industry) => (
          <div key={industry.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-2xl text-white">{industry.name}</p>
                <p className="text-sm text-slate-400">{industry.insight}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                {industry.engagement}
              </span>
            </div>
            <p className="mt-4 text-lg text-emerald-300">{industry.roi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-brand via-indigo-500 to-sky-500 p-10 text-center text-white">
      <p className="text-sm font-semibold uppercase tracking-[0.3em]">Ready to grow your brand?</p>
      <h2 className="mt-4 font-display text-4xl">Join hundreds of brands scaling with micro-creators</h2>
      <p className="mt-3 text-base text-white/80">No upfront costs • 100M+ creators • Launch in 10 minutes</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link href="/how-it-works" className="rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-900">
          Start Your First Campaign
        </Link>
        <Link href="https://cal.com/team/microlect/microlect-demo" className="rounded-full border border-white/70 px-6 py-3 text-base font-semibold">
          Book a Demo
        </Link>
      </div>
    </section>
  );
}
