import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Zap, Shield, Star, ArrowRight, CheckCircle, Users, Briefcase } from "lucide-react";

const categories = [
  { icon: "🔧", name: "Plumbing" },
  { icon: "⚡", name: "Electrical" },
  { icon: "🔥", name: "Welding" },
  { icon: "🪟", name: "Glass Fitting" },
  { icon: "💻", name: "Computer Repairs" },
  { icon: "🧹", name: "Cleaning" },
  { icon: "🚗", name: "Vehicle Washing" },
  { icon: "🖌️", name: "Painting" },
  { icon: "🏠", name: "Household Help" },
  { icon: "📦", name: "Logistics" },
];

const steps = [
  { num: "01", title: "Create Your Profile", desc: "Sign up as a worker or employer in under 2 minutes.", color: "bg-navy" },
  { num: "02", title: "Post or Browse", desc: "Employers post jobs instantly. Workers toggle Available Now.", color: "bg-handza" },
  { num: "03", title: "Match & Connect", desc: "Get matched in real-time with verified, rated profiles.", color: "bg-navy" },
  { num: "04", title: "Work & Get Paid", desc: "Complete the job. Payment released securely on completion.", color: "bg-handza" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy min-h-screen flex items-center">
        {/* Background grid dots */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        {/* Orange glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-handza/30 rounded-full blur-3xl" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-handza/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-up">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/80 text-sm font-medium">Sri Lanka's #1 Labor Marketplace</span>
              </div>

              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6 animate-fade-up-delay-1">
                Connect the<br />
                <span className="text-handza">Right Hands</span><br />
                to the Right Work.
              </h1>

              <p className="text-white/70 text-lg leading-relaxed mb-8 animate-fade-up-delay-2">
                Find verified, skilled workers for any task — or discover flexible hourly jobs that fit your life. Instant matching. Secure payments. Real reviews.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
                <Link href="/auth/signup?role=employer"
                  className="bg-handza text-white font-heading font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-xl shadow-handza/40 hover:scale-105">
                  I Need Workers <ArrowRight size={18} />
                </Link>
                <Link href="/auth/signup?role=worker"
                  className="bg-white/10 border border-white/30 text-white font-heading font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all backdrop-blur-sm">
                  I Want to Work <ArrowRight size={18} />
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-6 mt-10">
                {[["✓", "Free to join"], ["✓", "ID verified workers"], ["✓", "Secure payments"]].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-1.5 text-white/60 text-sm">
                    <span className="text-green-400 font-bold">{icon}</span> {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero card mockup */}
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-heading font-semibold">Available Workers</span>
                  <span className="bg-green-500/20 text-green-300 text-xs font-medium px-3 py-1 rounded-full">● Live</span>
                </div>
                {[
                  { name: "Kamal P.", skill: "Electrician", rate: "LKR 500/hr", stars: 5 },
                  { name: "Nimal S.", skill: "Plumber", rate: "LKR 450/hr", stars: 4 },
                  { name: "Suresh R.", skill: "Painter", rate: "LKR 400/hr", stars: 5 },
                ].map((w) => (
                  <div key={w.name} className="flex items-center gap-3 bg-white/5 rounded-xl p-3 mb-3">
                    <div className="w-10 h-10 bg-handza rounded-xl flex items-center justify-center text-white font-heading font-bold text-sm flex-shrink-0">
                      {w.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-semibold text-sm">{w.name}</div>
                      <div className="text-white/60 text-xs">{w.skill}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-handza text-sm font-semibold">{w.rate}</div>
                      <div className="text-yellow-400 text-xs">{"★".repeat(w.stars)}</div>
                    </div>
                  </div>
                ))}
                <Link href="/workers" className="block w-full text-center bg-handza text-white text-sm font-semibold py-3 rounded-xl mt-2 hover:bg-orange-600 transition-colors">
                  Hire Instantly →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <section className="bg-handza py-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
          {[["10+", "Service Categories"], ["2", "User Portals"], ["100%", "Free to Join"], ["24/7", "Available"]].map(([val, label]) => (
            <div key={label}>
              <div className="font-heading text-3xl font-bold">{val}</div>
              <div className="text-white/80 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-24 bg-lgray">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-handza font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</p>
            <h2 className="font-heading text-4xl font-bold text-navy">How HANDZA Works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow group">
                <div className={`${step.color} text-white font-heading font-bold text-lg w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {step.num}
                </div>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE CATEGORIES ───────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-handza font-semibold text-sm uppercase tracking-widest mb-3">What We Cover</p>
            <h2 className="font-heading text-4xl font-bold text-navy">10 Service Categories</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={`/jobs?category=${cat.name}`}
                className="bg-lgray hover:bg-navy group rounded-2xl p-5 text-center transition-all duration-200 hover:scale-105 hover:shadow-lg">
                <div className="text-3xl mb-3">{cat.icon}</div>
                <div className="font-heading font-semibold text-navy group-hover:text-white text-sm transition-colors">{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUE SPLIT ──────────────────────────────────────── */}
      <section className="py-24 bg-lgray">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {/* Workers */}
          <div className="bg-navy rounded-3xl p-10 text-white">
            <div className="w-12 h-12 bg-handza rounded-xl flex items-center justify-center mb-6">
              <Users size={24} className="text-white" />
            </div>
            <h3 className="font-heading text-2xl font-bold mb-2">For Workers</h3>
            <p className="text-white/60 mb-6 text-sm">Students, tradespeople, skilled laborers — earn flexibly on your terms.</p>
            {["Flexible hourly earnings", "Verified & safe employers", "Build your reputation with ratings", "Toggle 'Available Now' anytime", "Transparent pay — no surprises"].map(pt => (
              <div key={pt} className="flex items-center gap-3 mb-3">
                <CheckCircle size={16} className="text-handza flex-shrink-0" />
                <span className="text-white/80 text-sm">{pt}</span>
              </div>
            ))}
            <Link href="/auth/signup?role=worker" className="mt-6 inline-flex items-center gap-2 bg-handza text-white font-heading font-semibold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors">
              Join as Worker <ArrowRight size={16} />
            </Link>
          </div>

          {/* Employers */}
          <div className="bg-white border-2 border-navy/10 rounded-3xl p-10">
            <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center mb-6">
              <Briefcase size={24} className="text-white" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy mb-2">For Employers</h3>
            <p className="text-gray-500 mb-6 text-sm">Homeowners, businesses, anyone who needs reliable help — fast.</p>
            {["Instant access to vetted workers", "Post jobs in under 60 seconds", "ID-verified, rated profiles only", "Pay securely on task completion", "Cost-effective vs agencies"].map(pt => (
              <div key={pt} className="flex items-center gap-3 mb-3">
                <CheckCircle size={16} className="text-navy flex-shrink-0" />
                <span className="text-gray-600 text-sm">{pt}</span>
              </div>
            ))}
            <Link href="/auth/signup?role=employer" className="mt-6 inline-flex items-center gap-2 bg-navy text-white font-heading font-semibold px-6 py-3 rounded-xl hover:bg-navy/90 transition-colors">
              Post a Job <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="absolute right-0 top-0 w-80 h-80 bg-handza/20 rounded-full blur-3xl" />
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-white/60 text-lg mb-10">Join thousands of workers and employers already on HANDZA. It's 100% free.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup?role=employer" className="bg-handza text-white font-heading font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-xl shadow-handza/40">
              Post a Job Free <ArrowRight size={18} />
            </Link>
            <Link href="/auth/signup?role=worker" className="bg-white/10 border border-white/30 text-white font-heading font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
              Find Work Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-gray-950 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-handza rounded-lg flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-heading font-bold text-white">HANDZA</span>
          </div>
          <p className="text-gray-500 text-sm">Connecting the right hands to the right work. © 2026</p>
          <div className="flex gap-6">
            <Link href="/jobs" className="text-gray-500 hover:text-white text-sm transition-colors">Jobs</Link>
            <Link href="/workers" className="text-gray-500 hover:text-white text-sm transition-colors">Workers</Link>
            <Link href="/auth/signup" className="text-gray-500 hover:text-white text-sm transition-colors">Sign Up</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
