import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useListFeaturedProperties, useGetMarketStats, useGetPopularAreas } from "@workspace/api-client-react";
import { PropertyCard, PropertyCardSkeleton } from "@/components/property-card";
import { formatIndianCurrency } from "@/lib/utils";
import { Building2, TrendingUp, MapPin, ArrowRight } from "lucide-react";

const TABS = ["Buy", "Rent", "Sell", "Home Loans", "Find an Agent", "GMADA News", "Bank Auctions"];

const POPULAR = [
  "Sector 82 Mohali",
  "Aerocity Mohali",
  "Sector 20 Chandigarh",
  "Sector 9 Chandigarh",
  "Phase 7 Mohali",
  "Panchkula",
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("Buy");
  const [query, setQuery] = useState("");

  const { data: featured, isLoading: isLoadingFeatured } = useListFeaturedProperties();
  const { data: stats } = useGetMarketStats();
  const { data: popularAreas } = useGetPopularAreas();

  const handleSearch = () => {
    if (activeTab === "Sell") { setLocation("/sell"); return; }
    if (activeTab === "GMADA News") { setLocation("/gmada-news"); return; }
    if (activeTab === "Bank Auctions") { setLocation("/bank-auctions"); return; }
    if (activeTab === "Home Loans") { setLocation("/market"); return; }
    if (activeTab === "Find an Agent") { setLocation("/properties"); return; }
    const params = new URLSearchParams();
    if (activeTab === "Rent") params.set("listingType", "rent");
    else if (activeTab === "Buy") params.set("listingType", "buy");
    if (query.trim()) params.set("sector", query.trim());
    setLocation(`/properties?${params.toString()}`);
  };

  const handlePopular = (p: string) => {
    const parts = p.split(" ");
    const city = parts[parts.length - 1];
    const sector = parts.slice(0, -1).join(" ");
    const params = new URLSearchParams();
    if (activeTab === "Rent") params.set("listingType", "rent");
    params.set("city", city);
    params.set("sector", sector);
    setLocation(`/properties?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── Hero ── */}
      <section
        style={{
          background: "linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.32)), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85') center/cover no-repeat",
          minHeight: 520,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px 52px",
        }}
      >
        <h1 style={{
          color: "#fff", fontSize: 52, fontWeight: 800, textAlign: "center",
          margin: "0 0 36px", lineHeight: 1.1, letterSpacing: -1,
          textShadow: "0 2px 16px rgba(0,0,0,0.35)",
        }}>
          Find it. Tour it.<br />Own it.
        </h1>

        {/* Tab row */}
        <div style={{ display: "flex", gap: 0 }}>
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              style={{
                background: activeTab === t ? "#fff" : "rgba(255,255,255,0.18)",
                border: "none",
                borderRadius: "8px 8px 0 0",
                padding: "11px 22px",
                fontWeight: 700,
                fontSize: 14,
                color: activeTab === t ? "#1277e1" : "#fff",
                cursor: "pointer",
                transition: "all .15s",
                whiteSpace: "nowrap",
                fontFamily: "inherit",
                letterSpacing: 0.1,
              }}
              onMouseEnter={(e) => { if (activeTab !== t) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.28)"; }}
              onMouseLeave={(e) => { if (activeTab !== t) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.18)"; }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div style={{
          background: "#fff",
          borderRadius: "0 8px 8px 8px",
          padding: "10px 10px 10px 6px",
          display: "flex",
          gap: 8,
          width: "100%",
          maxWidth: 740,
          boxShadow: "0 8px 32px rgba(0,0,0,0.32), 0 2px 8px rgba(0,0,0,0.12)",
        }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Enter an address, sector, phase, or locality…"
            style={{ flex: 1, border: "none", outline: "none", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", color: "#1a1a1a" }}
          />
          <button
            onClick={handleSearch}
            style={{
              background: "#1277e1", color: "#fff", border: "none", borderRadius: 6,
              padding: "12px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer",
              fontFamily: "inherit", letterSpacing: 0.2,
              boxShadow: "0 2px 8px rgba(18,119,225,0.4)",
              transition: "background .15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#0e65c8"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1277e1"; }}
          >
            Search
          </button>
        </div>

        {/* Popular searches */}
        <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
          {POPULAR.map((p) => (
            <button
              key={p}
              onClick={() => handlePopular(p)}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.45)",
                borderRadius: 20,
                padding: "6px 16px",
                color: "#fff",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                backdropFilter: "blur(6px)",
                fontFamily: "inherit",
                transition: "background .15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.28)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; }}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured Listings ── */}
      <section style={{ padding: "72px 0 80px", background: "#fff" }}>
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 style={{ fontSize: 30, fontWeight: 800, color: "#1a1a1a", marginBottom: 6, letterSpacing: -0.5 }}>Featured Properties</h2>
              <p style={{ fontSize: 15, color: "#666" }}>Handpicked homes across Chandigarh and Mohali.</p>
            </div>
            <Link href="/properties">
              <button style={{ background: "none", border: "none", color: "#1277e1", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit" }}>
                View all <ArrowRight size={14} />
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {isLoadingFeatured
              ? Array(4).fill(0).map((_, i) => <PropertyCardSkeleton key={i} />)
              : featured && featured.length > 0
                ? featured.slice(0, 4).map((p) => <PropertyCard key={p.id} property={p} />)
                : (
                  <div className="col-span-full py-12 text-center text-[#888] border-2 border-dashed rounded-lg">
                    No featured listings at the moment.
                  </div>
                )}
          </div>
        </div>
      </section>

      {/* ── Market Pulse ── */}
      <section style={{ background: "#0a1628", padding: "72px 20px" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 style={{ fontSize: 30, fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: -0.5 }}>Tricity Market Pulse</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>Live data to help you make the right move.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Building2, label: "Active Listings", value: stats?.totalListings ?? 0, format: (v: number) => String(v) },
              { icon: TrendingUp, label: "Avg Buy Price", value: stats?.avgPriceBuy ?? 0, format: (v: number) => v ? formatIndianCurrency(v) : "—" },
              { icon: TrendingUp, label: "Avg Rent /mo", value: stats?.avgPriceRent ?? 0, format: (v: number) => v ? formatIndianCurrency(v, "rent") : "—" },
              { icon: MapPin, label: "New This Month", value: stats?.newThisMonth ?? 0, format: (v: number) => String(v) },
            ].map(({ icon: Icon, label, value, format }) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, padding: "28px 20px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                <Icon size={26} style={{ color: "#4da3ff", margin: "0 auto 14px" }} />
                <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 6, letterSpacing: -0.5 }}>{format(value)}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", fontWeight: 500, letterSpacing: 0.2 }}>{label}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/market">
              <button style={{ border: "1px solid rgba(255,255,255,0.3)", borderRadius: 6, padding: "12px 32px", background: "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "background .15s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; }}
              >
                Explore Market Insights →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Popular Areas ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 style={{ fontSize: 26, fontWeight: 700, color: "#2d2d2d", textAlign: "center", marginBottom: 32 }}>Popular Neighborhoods</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {(popularAreas ?? []).slice(0, 6).map((area, i) => (
              <Link key={i} href={`/properties?city=${area.city}&sector=${area.name}`}>
                <div
                  className="cursor-pointer border border-[#e0e0e0] rounded-lg p-5 hover:border-primary/60 hover:shadow-md transition-all group"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, color: "#2d2d2d", marginBottom: 2 }} className="group-hover:text-primary transition-colors">{area.name}</div>
                    <div style={{ fontSize: 13, color: "#888" }}>{area.city}</div>
                  </div>
                  <div style={{ background: "#f0f6ff", color: "#1277e1", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600 }}>
                    {area.listingCount} listings
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sell CTA ── */}
      <section style={{ background: "#f4f4f4", padding: "80px 20px", textAlign: "center", borderTop: "1px solid #e0e0e0" }}>
        <div className="max-w-xl mx-auto">
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#2d2d2d", marginBottom: 10 }}>Sell your home faster with Zaloxy</h2>
          <p style={{ fontSize: 16, color: "#595959", marginBottom: 28 }}>
            Get an instant AI-powered estimate and list your home to lakhs of buyers in the Tricity area. It's free.
          </p>
          <Link href="/sell">
            <button style={{ background: "#1277e1", color: "#fff", border: "none", borderRadius: 6, padding: "14px 36px", fontWeight: 700, fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
              Get Zaloxy Estimate
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
