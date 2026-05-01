"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import { Search, MapPin, Clock, Zap, Filter, ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES, type Job } from "@/lib/types";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [payType, setPayType] = useState("");
  const supabase = createClient();

  useEffect(() => { loadJobs(); }, [search, category, payType]);

  async function loadJobs() {
    setLoading(true);
    let q = supabase.from("jobs").select("*, employer:profiles(full_name, location)").eq("status", "open").order("created_at", { ascending: false });
    if (category) q = q.eq("category", category);
    if (payType) q = q.eq("pay_type", payType);
    if (search) q = q.ilike("title", `%${search}%`);
    const { data } = await q.limit(50);
    setJobs(data || []);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-lgray">
      <Navbar />
      {/* Header */}
      <div className="bg-navy pt-28 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-handza font-semibold text-sm uppercase tracking-widest mb-3">Find Work</p>
          <h1 className="font-heading text-4xl font-bold text-white mb-4">Browse Open Jobs</h1>
          <p className="text-white/60 mb-8">Find flexible, hourly opportunities near you</p>
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search jobs (e.g. electrician, painting...)"
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-handza/40 shadow-xl" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm font-semibold">
            <Filter size={16} /> Filter:
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-handza/30 cursor-pointer">
            <option value="">All Categories</option>
            {SERVICE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={payType} onChange={e => setPayType(e.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-handza/30 cursor-pointer">
            <option value="">All Pay Types</option>
            <option value="hourly">Hourly</option>
            <option value="fixed">Fixed Price</option>
          </select>
          {(category || payType || search) && (
            <button onClick={() => { setCategory(""); setPayType(""); setSearch(""); }}
              className="text-sm text-handza font-semibold hover:underline">
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-handza border-t-transparent rounded-full animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Zap size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-heading font-semibold text-lg">No jobs found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map(job => (
              <div key={job.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group border border-transparent hover:border-handza/20">
                <div className="flex items-start justify-between mb-3">
                  <span className="bg-navy/10 text-navy text-xs font-semibold px-3 py-1 rounded-lg">{job.category}</span>
                  {job.is_urgent && (
                    <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-lg flex items-center gap-1">
                      <Zap size={10} /> Urgent
                    </span>
                  )}
                </div>
                <h3 className="font-heading font-bold text-navy text-lg mb-2 group-hover:text-handza transition-colors leading-tight">{job.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{job.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={12} />Just posted</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-handza font-heading font-bold text-lg">LKR {job.pay_rate}</span>
                    <span className="text-gray-400 text-xs ml-1">/{job.pay_type === "hourly" ? "hr" : "fixed"}</span>
                  </div>
                  <Link href={`/jobs/${job.id}`}
                    className="flex items-center gap-1.5 bg-navy text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-handza transition-colors">
                    Apply <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
