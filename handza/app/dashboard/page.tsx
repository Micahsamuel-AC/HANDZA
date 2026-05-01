"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import { Briefcase, Users, Star, PlusCircle, ToggleLeft, ToggleRight, MapPin, Clock, ArrowRight } from "lucide-react";
import type { Profile, Job } from "@/lib/types";

function StatCard({ label, val, icon: Icon, color }: { label: string; val: any; icon: any; color: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
        <Icon size={20} />
      </div>
      <div className="font-heading text-2xl font-bold text-navy">{String(val)}</div>
      <div className="text-gray-500 text-xs mt-1">{label}</div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [workerProfile, setWorkerProfile] = useState<any>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }

      const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(prof);

      if (prof?.role === "worker") {
        const { data: wp } = await supabase.from("worker_profiles").select("*").eq("user_id", user.id).single();
        setWorkerProfile(wp);
        const { data: openJobs } = await supabase.from("jobs").select("*, employer:profiles(full_name)").eq("status", "open").order("created_at", { ascending: false }).limit(5);
        setJobs(openJobs || []);
      } else {
        const { data: myJobs } = await supabase.from("jobs").select("*").eq("employer_id", user.id).order("created_at", { ascending: false });
        setJobs(myJobs || []);
      }
      setLoading(false);
    }
    load();
  }, []);

  const toggleAvailability = async () => {
    if (!workerProfile) return;
    const { data } = await supabase.from("worker_profiles")
      .update({ is_available: !workerProfile.is_available })
      .eq("user_id", profile!.id).select().single();
    setWorkerProfile(data);
  };

  if (loading) return (
    <div className="min-h-screen bg-lgray flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-handza border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-lgray">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-handza font-semibold text-sm uppercase tracking-widest mb-1">Dashboard</p>
            <h1 className="font-heading text-3xl font-bold text-navy">
              Welcome, {profile?.full_name?.split(" ")[0]} 👋
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              {profile?.role === "worker" ? "Find your next opportunity" : "Manage your job postings"}
            </p>
          </div>

          {profile?.role === "worker" && workerProfile && (
            <button onClick={toggleAvailability}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-semibold text-sm transition-all shadow-sm ${
                workerProfile.is_available
                  ? "bg-green-500 text-white shadow-green-200"
                  : "bg-gray-200 text-gray-600"
              }`}>
              {workerProfile.is_available ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              {workerProfile.is_available ? "Available Now" : "Set Available"}
            </button>
          )}

          {profile?.role === "employer" && (
            <Link href="/jobs/new"
              className="flex items-center gap-2 bg-handza text-white font-heading font-semibold px-5 py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-handza/30">
              <PlusCircle size={18} /> Post a Job
            </Link>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {profile?.role === "worker" ? (
            <>
              <StatCard label="Your Rating" val={workerProfile?.rating ? Number(workerProfile.rating).toFixed(1) + " ★" : "—"} icon={Star} color="bg-yellow-50 text-yellow-600" />
              <StatCard label="Total Reviews" val={workerProfile?.total_reviews || 0} icon={Users} color="bg-blue-50 text-blue-600" />
              <StatCard label="Open Jobs" val={jobs.length} icon={Briefcase} color="bg-orange-50 text-orange-600" />
              <StatCard label="Hourly Rate" val={workerProfile?.hourly_rate ? `LKR ${workerProfile.hourly_rate}` : "Not set"} icon={Clock} color="bg-navy/10 text-navy" />
            </>
          ) : (
            <>
              <StatCard label="Jobs Posted" val={jobs.length} icon={Briefcase} color="bg-orange-50 text-orange-600" />
              <StatCard label="Open" val={jobs.filter((j: any) => j.status === "open").length} icon={PlusCircle} color="bg-green-50 text-green-600" />
              <StatCard label="In Progress" val={jobs.filter((j: any) => j.status === "in_progress").length} icon={Clock} color="bg-blue-50 text-blue-600" />
              <StatCard label="Completed" val={jobs.filter((j: any) => j.status === "completed").length} icon={Star} color="bg-purple-50 text-purple-600" />
            </>
          )}
        </div>

        {/* Jobs list */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-bold text-navy text-lg">
              {profile?.role === "worker" ? "Latest Open Jobs" : "Your Job Postings"}
            </h2>
            <Link href="/jobs" className="text-handza text-sm font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-heading font-semibold">No jobs yet</p>
              <p className="text-sm mt-1">
                {profile?.role === "employer" ? "Post your first job to get started!" : "Check back soon for new opportunities."}
              </p>
              {profile?.role === "employer" && (
                <Link href="/jobs/new" className="inline-flex items-center gap-2 mt-4 bg-handza text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-600 transition-colors">
                  <PlusCircle size={16} /> Post First Job
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-handza/30 hover:bg-lgray transition-all group">
                  <div className="w-10 h-10 bg-navy/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Briefcase size={18} className="text-navy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-semibold text-navy text-sm truncate">{job.title}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-gray-400 text-xs flex items-center gap-1"><MapPin size={10} />{job.location}</span>
                      <span className="text-gray-400 text-xs">LKR {job.pay_rate}/{job.pay_type === "hourly" ? "hr" : "fixed"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {job.is_urgent && <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-lg">Urgent</span>}
                    <span className={`text-xs font-semibold px-3 py-1 rounded-lg ${
                      job.status === "open" ? "bg-green-100 text-green-700" :
                      job.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                      job.status === "completed" ? "bg-gray-100 text-gray-600" : "bg-red-100 text-red-600"
                    }`}>{job.status.replace("_", " ")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
