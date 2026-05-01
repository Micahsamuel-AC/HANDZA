"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Search, MapPin, Star, Zap, Filter } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/types";

export default function WorkersPage() {
  const [workers, setWorkers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const supabase = createClient();

  useEffect(() => { loadWorkers(); }, [search, skill, availableOnly]);

  async function loadWorkers() {
    setLoading(true);
    let q = supabase.from("worker_profiles")
      .select("*, profile:profiles(full_name, location, bio)")
      .order("rating", { ascending: false });
    if (availableOnly) q = q.eq("is_available", true);
    const { data } = await q.limit(50);
    let filtered = data || [];
    if (search) filtered = filtered.filter((w: any) => w.profile?.full_name?.toLowerCase().includes(search.toLowerCase()));
    if (skill) filtered = filtered.filter((w: any) => w.skills?.includes(skill));
    setWorkers(filtered);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-lgray">
      <Navbar />
      <div className="bg-navy pt-28 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-handza font-semibold text-sm uppercase tracking-widest mb-3">Find Workers</p>
          <h1 className="font-heading text-4xl font-bold text-white mb-4">Verified Workers</h1>
          <p className="text-white/60 mb-8">Browse verified, rated workers available near you</p>
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-sm focus:outline-none shadow-xl" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm font-semibold"><Filter size={16} /> Filter:</div>
          <select value={skill} onChange={e => setSkill(e.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none cursor-pointer">
            <option value="">All Skills</option>
            {SERVICE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <label className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm cursor-pointer hover:border-green-400 transition-colors">
            <input type="checkbox" checked={availableOnly} onChange={e => setAvailableOnly(e.target.checked)} className="accent-green-500" />
            <span className="text-green-600 font-semibold">● Available Now</span>
          </label>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-handza border-t-transparent rounded-full animate-spin" /></div>
        ) : workers.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Zap size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-heading font-semibold text-lg">No workers found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workers.map(w => (
              <div key={w.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-transparent hover:border-handza/20 group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center text-white font-heading font-bold text-lg flex-shrink-0">
                    {w.profile?.full_name?.[0] || "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-navy group-hover:text-handza transition-colors">{w.profile?.full_name || "Worker"}</div>
                    {w.profile?.location && <div className="text-gray-400 text-xs flex items-center gap-1 mt-0.5"><MapPin size={10} />{w.profile.location}</div>}
                  </div>
                  {w.is_available && (
                    <span className="bg-green-100 text-green-600 text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0">● Live</span>
                  )}
                </div>

                {w.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {w.skills.slice(0, 3).map((s: string) => (
                      <span key={s} className="bg-lgray text-navy text-xs font-semibold px-2.5 py-1 rounded-lg">{s}</span>
                    ))}
                    {w.skills.length > 3 && <span className="text-gray-400 text-xs py-1">+{w.skills.length - 3}</span>}
                  </div>
                )}

                {w.profile?.bio && <p className="text-gray-500 text-xs line-clamp-2 mb-4">{w.profile.bio}</p>}

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    {w.rating > 0 && (
                      <span className="flex items-center gap-1 text-yellow-500 text-sm font-semibold">
                        <Star size={14} fill="currentColor" />{Number(w.rating).toFixed(1)}
                        <span className="text-gray-400 text-xs font-normal">({w.total_reviews})</span>
                      </span>
                    )}
                    {w.hourly_rate && <span className="text-handza font-bold text-sm">LKR {w.hourly_rate}/hr</span>}
                  </div>
                  <Link href={`/workers/${w.user_id}`}
                    className="text-xs font-semibold bg-navy text-white px-4 py-2 rounded-xl hover:bg-handza transition-colors">
                    View Profile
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
