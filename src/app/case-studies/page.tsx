import Image from "next/image";
import Link from "next/link";
import { SectionIntro, StatCard } from "@/components/ui/primitives";
import {
  caseStats,
  featuredCase,
  caseLibrary,
  industryInsights,
} from "@/data/caseStudies";

export default function CaseStudiesPage() {
  return (
    <div className="space-y-24">
      <Hero />
      <FeaturedCase />
      <CaseLibrary />
      <IndustrySection />
      <FinalCta />
    </div>
  );
}

function Hero() {
  return (
    <section className="rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-10">
      <SectionIntro
        eyebrow="Success Stories"
        title="Real results from real brands"
        description="Discover how teams across industries scale with Microlect's AI-powered creator platform."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {caseStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

function FeaturedCase() {
  return (
    <section className="grid gap-10 rounded-[32px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          {featuredCase.tabs.map((tab) => (
            <span key={tab} className="rounded-full border border-white/10 px-4 py-2 text-white/80">
              {tab}
            </span>
          ))}
        </div>
        <div>
          <p className="text-sm text-slate-400">Featured Case Study</p>
          <h2 className="font-display text-4xl text-white">{featuredCase.brand}</h2>
          <p className="text-sm text-slate-400">{featuredCase.industry}</p>
        </div>
        <p className="text-base text-slate-300">{featuredCase.summary}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredCase.metrics.map((metric) => (
            <StatCard key={metric.label} {...metric} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Challenge
            </h3>
            <p className="mt-2 text-sm text-slate-300">{featuredCase.challenge}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Solution
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-200">
              {featuredCase.solution.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <blockquote className="rounded-3xl border border-white/10 bg-slate-950/40 p-6 text-slate-100">
          “{featuredCase.quote}”
          <footer className="mt-3 text-sm text-slate-400">{featuredCase.quoteOwner}</footer>
        </blockquote>
      </div>
      <div className="space-y-4">
        <Image
          src={featuredCase.image}
          alt={`${featuredCase.brand} website`}
          width={900}
          height={600}
          className="rounded-3xl border border-white/10"
        />
      </div>
    </section>
  );
}

function CaseLibrary() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="All Success Stories"
        title="Explore more case studies"
        description="Browse by industry, KPI, or campaign type."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {caseLibrary.map((item) => (
          <article key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <Image
              src={item.image}
              alt={item.title}
              width={640}
              height={360}
              className="rounded-2xl"
            />
            <div className="mt-4 space-y-3">
              <div>
                <p className="text-sm text-slate-400">{item.brand}</p>
                <h3 className="font-display text-2xl text-white">{item.title}</h3>
              </div>
              <p className="text-sm text-slate-300">{item.duration}</p>
              <div className="grid grid-cols-3 gap-3 text-xs text-slate-400">
                <div>
                  <p className="text-white">{item.roi}</p>
                </div>
                <div>
                  <p>{item.reach}</p>
                </div>
                <div>
                  <p>{item.creators}</p>
                </div>
              </div>
              <p className="text-sm text-slate-200">“{item.quote}”</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                {item.spokesperson}
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 px-3 py-1 text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="text-center">
        <Link href="https://cal.com/team/microlect/microlect-demo" className="text-sm font-semibold text-emerald-300">
          Load More Case Studies
        </Link>
      </div>
    </section>
  );
}

function IndustrySection() {
  return (
    <section className="space-y-8">
      <SectionIntro
        eyebrow="Industry Insights"
        title="Performance by industry"
        description="See ROI benchmarks and go-to strategies by vertical."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {industryInsights.map((industry) => (
          <div key={industry.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-2xl text-white">{industry.name}</p>
                <p className="text-sm text-slate-400">{industry.platform}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                {industry.engagement}
              </span>
            </div>
            <p className="mt-3 text-lg text-emerald-300">{industry.roi}</p>
            <p className="text-sm text-slate-300">{industry.insight}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-brand via-indigo-500 to-sky-500 p-10 text-center text-white">
      <p className="text-sm uppercase tracking-[0.3em]">Ready to write your success story?</p>
      <h2 className="mt-3 font-display text-4xl">Launch your first Microlect campaign today</h2>
      <p className="mt-2 text-base text-white/80">No credit card required • Setup in 5 minutes • Cancel anytime</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link href="/how-it-works" className="rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-900">
          Launch Campaign
        </Link>
        <Link href="https://cal.com/team/microlect/microlect-demo" className="rounded-full border border-white/70 px-6 py-3 text-base font-semibold">
          Book a Demo
        </Link>
      </div>
    </section>
  );
}
