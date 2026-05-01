"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import { MapPin, Clock, Zap, Star, ArrowLeft, CheckCircle } from "lucide-react";

export default function JobDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const supabase = createClient();
  const [job, setJob] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [applied, setApplied] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      const { data: j } = await supabase.from("jobs").select("*, employer:profiles(full_name, location, bio)").eq("id", id).single();
      setJob(j);
      const { data: { user: u } } = await supabase.auth.getUser();
      if (u) {
        setUser(u);
        const { data: p } = await supabase.from("profiles").select("*").eq("id", u.id).single();
        setProfile(p);
        const { data: app } = await supabase.from("job_applications").select("id").eq("job_id", id).eq("worker_id", u.id).single();
        if (app) setApplied(true);
      }
    }
    load();
  }, [id]);

  const handleApply = async () => {
    if (!user) { router.push("/auth/login"); return; }
    setLoading(true);
    await supabase.from("job_applications").insert({ job_id: id, worker_id: user.id, message });
    setApplied(true);
    setSuccess(true);
    setLoading(false);
  };

  if (!job) return (
    <div className="min-h-screen bg-lgray flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-handza border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-lgray">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 pt-28 pb-16">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-gray-500 hover:text-navy text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Jobs
        </Link>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main */}
          <div className="md:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <span className="bg-navy/10 text-navy text-xs font-semibold px-3 py-1 rounded-lg">{job.category}</span>
                {job.is_urgent && <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1"><Zap size={11} />Urgent</span>}
              </div>
              <h1 className="font-heading text-2xl font-bold text-navy mb-3">{job.title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1.5"><MapPin size={14} />{job.location}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} />Posted recently</span>
                <span className="text-handza font-bold">LKR {job.pay_rate}/{job.pay_type === "hourly" ? "hr" : "fixed"}</span>
              </div>
              <div className="prose text-gray-600 text-sm leading-relaxed">
                <p>{job.description}</p>
              </div>
            </div>

            {/* Employer */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-heading font-bold text-navy mb-4">About the Employer</h2>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center text-white font-heading font-bold">
                  {job.employer?.full_name?.[0]}
                </div>
                <div>
                  <div className="font-semibold text-navy">{job.employer?.full_name}</div>
                  {job.employer?.location && <div className="text-gray-400 text-sm flex items-center gap-1"><MapPin size={11} />{job.employer.location}</div>}
                </div>
              </div>
            </div>
          </div>

          {/* Apply sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <div className="text-center mb-5">
                <div className="font-heading text-3xl font-bold text-handza">LKR {job.pay_rate}</div>
                <div className="text-gray-500 text-sm">per {job.pay_type === "hourly" ? "hour" : "project"}</div>
              </div>

              {success ? (
                <div className="text-center py-4">
                  <CheckCircle size={40} className="text-green-500 mx-auto mb-2" />
                  <p className="font-heading font-bold text-navy">Application Sent!</p>
                  <p className="text-gray-500 text-sm mt-1">The employer will contact you soon.</p>
                </div>
              ) : profile?.role === "worker" || !user ? (
                <>
                  <textarea value={message} onChange={e => setMessage(e.target.value)}
                    placeholder="Add a message to your application (optional)..."
                    rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-handza/30 focus:border-handza resize-none mb-3" />
                  <button onClick={handleApply} disabled={loading || applied}
                    className="w-full bg-handza text-white font-heading font-semibold py-3.5 rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-handza/30 disabled:opacity-60">
                    {applied ? "Already Applied" : loading ? "Sending..." : "Apply Now →"}
                  </button>
                  {!user && <p className="text-center text-xs text-gray-400 mt-3">You must <Link href="/auth/login" className="text-handza underline">log in</Link> to apply</p>}
                </>
              ) : (
                <p className="text-center text-sm text-gray-400">Employers cannot apply to jobs</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
