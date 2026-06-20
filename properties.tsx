import { useState, useEffect } from "react";
import { useListProperties } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { PropertyCard, PropertyCardSkeleton } from "@/components/property-card";
import { Search } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const PRICE_OPTIONS_BUY_MIN = ["", "25L", "50L", "75L", "1Cr", "1.5Cr", "2Cr", "3Cr", "5Cr"];
const PRICE_OPTIONS_BUY_MAX = ["", "50L", "75L", "1Cr", "1.5Cr", "2Cr", "3Cr", "5Cr", "10Cr+"];
const PRICE_OPTIONS_RENT_MIN = ["", "5K", "10K", "15K", "20K", "30K", "40K", "50K"];
const PRICE_OPTIONS_RENT_MAX = ["", "10K", "15K", "20K", "30K", "40K", "60K", "1L+"];

function priceToNumber(val: string, isRent: boolean): number | undefined {
  if (!val) return undefined;
  if (val.endsWith("Cr+") || val.endsWith("L+") || val.endsWith("K+")) return undefined;
  if (val.endsWith("Cr")) return parseFloat(val) * 10000000;
  if (val.endsWith("L")) return parseFloat(val) * 100000;
  if (val.endsWith("K")) return parseFloat(val) * 1000;
  return undefined;
}

export default function Properties() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);

  const [listingType, setListingType] = useState(searchParams.get("listingType") || "all");
  const [city, setCity] = useState(searchParams.get("city") || "all");
  const [sector, setSector] = useState(searchParams.get("sector") || "");
  const [propertyType, setPropertyType] = useState(searchParams.get("propertyType") || "all");
  const [bedrooms, setBedrooms] = useState(searchParams.get("bedrooms") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [mapView, setMapView] = useState(false);
  const [page, setPage] = useState(1);

  const isRent = listingType === "rent";

  useEffect(() => {
    const params = new URLSearchParams();
    if (city !== "all") params.set("city", city);
    if (listingType !== "all") params.set("listingType", listingType);
    if (propertyType !== "all") params.set("propertyType", propertyType);
    if (sector) params.set("sector", sector);
    if (bedrooms !== "all") params.set("bedrooms", bedrooms);
    if (sort !== "newest") params.set("sort", sort);
    const newSearch = params.toString();
    const currentSearch = window.location.search.replace(/^\?/, "");
    if (newSearch !== currentSearch) {
      setLocation(`/properties?${newSearch}`, { replace: true });
    }
  }, [city, listingType, propertyType, sector, bedrooms, sort, setLocation]);

  const { data, isLoading } = useListProperties({
    page,
    limit: 12,
    city: city !== "all" ? city : undefined,
    listingType: listingType !== "all" ? (listingType as any) : undefined,
    propertyType: propertyType !== "all" ? (propertyType as any) : undefined,
    sector: sector || undefined,
    bedrooms: bedrooms !== "all" ? parseInt(bedrooms) : undefined,
    minPrice: priceToNumber(priceMin, isRent),
    maxPrice: priceToNumber(priceMax, isRent),
    sort: sort as any,
  });

  const clearAll = () => {
    setCity("all"); setListingType("all"); setPropertyType("all");
    setSector(""); setBedrooms("all"); setPriceMin(""); setPriceMax("");
  };

  const FilterPanel = () => (
    <div className="space-y-5">
      {/* Sector search */}
      <div>
        <label className="block text-xs font-semibold text-[#2d2d2d] uppercase tracking-wide mb-1.5">Area / Sector</label>
        <div className="relative">
          <input
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            placeholder="e.g. Sector 17, Phase 7…"
            className="w-full border border-[#ccc] rounded px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary pl-8"
          />
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#888]" />
        </div>
      </div>

      {/* Purpose */}
      <div>
        <label className="block text-xs font-semibold text-[#2d2d2d] uppercase tracking-wide mb-1.5">Purpose</label>
        <select value={listingType} onChange={(e) => setListingType(e.target.value)}
          className="w-full border border-[#ccc] rounded px-3 py-2 text-sm bg-white cursor-pointer outline-none focus:border-primary">
          <option value="all">Buy or Rent</option>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
        </select>
      </div>

      {/* City */}
      <div>
        <label className="block text-xs font-semibold text-[#2d2d2d] uppercase tracking-wide mb-1.5">City</label>
        <select value={city} onChange={(e) => setCity(e.target.value)}
          className="w-full border border-[#ccc] rounded px-3 py-2 text-sm bg-white cursor-pointer outline-none focus:border-primary">
          <option value="all">Any</option>
          <option value="Chandigarh">Chandigarh</option>
          <option value="Mohali">Mohali</option>
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-xs font-semibold text-[#2d2d2d] uppercase tracking-wide mb-1.5">Property Type</label>
        <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}
          className="w-full border border-[#ccc] rounded px-3 py-2 text-sm bg-white cursor-pointer outline-none focus:border-primary">
          <option value="all">Any</option>
          <option value="apartment">Apartment / Flat</option>
          <option value="house">Builder Floor / House</option>
          <option value="villa">Villa / Kothi</option>
          <option value="plot">Plot / Land</option>
          <option value="commercial">Commercial</option>
        </select>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="block text-xs font-semibold text-[#2d2d2d] uppercase tracking-wide mb-1.5">Bedrooms</label>
        <div className="flex gap-1 flex-wrap">
          {["all", "1", "2", "3", "4"].map((b) => (
            <button key={b}
              onClick={() => setBedrooms(b)}
              style={{
                border: `1px solid ${bedrooms === b ? "#1277e1" : "#ccc"}`,
                background: bedrooms === b ? "#1277e1" : "#fff",
                color: bedrooms === b ? "#fff" : "#2d2d2d",
                borderRadius: 4, padding: "5px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
              }}
            >
              {b === "all" ? "Any" : b === "4" ? "4+" : `${b} BHK`}
            </button>
          ))}
        </div>
      </div>

      <button onClick={clearAll}
        className="w-full border border-[#ccc] rounded py-2 text-sm font-medium text-[#595959] hover:bg-[#f4f4f4] transition-colors cursor-pointer bg-white">
        Clear Filters
      </button>
    </div>
  );

  return (
    <div>
      {/* ── Zillow-style Filter Bar ── */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e0e0e0", padding: "10px 20px", display: "flex", gap: 8, alignItems: "center", overflowX: "auto" }}>
        {/* Sort */}
        <select value={sort} onChange={(e) => setSort(e.target.value)}
          style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 12px", fontSize: 14, fontWeight: 600, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
          <option value="newest">Homes for You</option>
          <option value="price_asc">Price (Low to High)</option>
          <option value="price_desc">Price (High to Low)</option>
          <option value="popular">Most Popular</option>
        </select>

        {/* Price Range */}
        <div style={{ display: "flex", border: "1px solid #ccc", borderRadius: 4, overflow: "hidden" }}>
          <select value={priceMin} onChange={(e) => setPriceMin(e.target.value)}
            style={{ border: "none", padding: "7px 10px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
            {(isRent ? PRICE_OPTIONS_RENT_MIN : PRICE_OPTIONS_BUY_MIN).map((o) => (
              <option key={o} value={o}>{o || "Min Price"}</option>
            ))}
          </select>
          <span style={{ display: "flex", alignItems: "center", color: "#888", padding: "0 4px", borderLeft: "1px solid #ccc", borderRight: "1px solid #ccc" }}>–</span>
          <select value={priceMax} onChange={(e) => setPriceMax(e.target.value)}
            style={{ border: "none", padding: "7px 10px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
            {(isRent ? PRICE_OPTIONS_RENT_MAX : PRICE_OPTIONS_BUY_MAX).map((o) => (
              <option key={o} value={o}>{o || "Max Price"}</option>
            ))}
          </select>
        </div>

        {/* Beds */}
        <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}
          style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 12px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
          <option value="all">Any Beds</option>
          {["Studio", "1", "2", "3", "4"].map((o) => (
            <option key={o} value={o === "Studio" ? "1" : o}>{o === "4" ? "4+ BHK" : o === "Studio" ? "Studio" : `${o} BHK`}</option>
          ))}
        </select>

        {/* Home Type */}
        <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}
          style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 12px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
          <option value="all">Home Type</option>
          <option value="apartment">Apartment</option>
          <option value="house">Builder Floor</option>
          <option value="villa">Villa / Kothi</option>
          <option value="plot">Plot</option>
          <option value="commercial">Commercial</option>
        </select>

        {/* City */}
        <select value={city} onChange={(e) => setCity(e.target.value)}
          style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 12px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
          <option value="all">Chandigarh & Mohali</option>
          <option value="Chandigarh">Chandigarh</option>
          <option value="Mohali">Mohali</option>
        </select>

        {/* More Filters — triggers sheet on mobile */}
        <Sheet>
          <SheetTrigger asChild>
            <button style={{ border: "1px solid #1277e1", borderRadius: 4, padding: "7px 14px", fontSize: 14, background: "#fff", cursor: "pointer", fontWeight: 600, color: "#1277e1", fontFamily: "inherit", whiteSpace: "nowrap" }}>
              More Filters
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px]">
            <SheetHeader><SheetTitle>All Filters</SheetTitle></SheetHeader>
            <div className="mt-6"><FilterPanel /></div>
          </SheetContent>
        </Sheet>

        {/* List / Map toggle */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 0 }}>
          <button onClick={() => setMapView(false)}
            style={{ border: "1px solid #ccc", borderRadius: "4px 0 0 4px", padding: "7px 14px", background: !mapView ? "#f0f0f0" : "#fff", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            ☰ List
          </button>
          <button onClick={() => setMapView(true)}
            style={{ border: "1px solid #ccc", borderLeft: "none", borderRadius: "0 4px 4px 0", padding: "7px 14px", background: mapView ? "#f0f0f0" : "#fff", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            Map
          </button>
        </div>
      </div>

      {/* ── Results ── */}
      <div style={{ display: "flex", height: "calc(100vh - 130px)" }}>
        <div style={{ flex: 1, overflow: "auto", padding: "16px 20px" }}>
          <div style={{ fontSize: 14, color: "#595959", marginBottom: 16 }}>
            <strong>{isLoading ? "…" : data?.total ?? 0} results</strong> in Chandigarh & Mohali
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {isLoading
              ? Array(6).fill(0).map((_, i) => <PropertyCardSkeleton key={i} />)
              : data && data.properties.length > 0
                ? data.properties.map((p) => <PropertyCard key={p.id} property={p} />)
                : (
                  <div className="col-span-full py-20 text-center text-[#888]">
                    <Search size={40} className="mx-auto mb-4 opacity-30" />
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>No properties found</div>
                    <div style={{ fontSize: 14, marginBottom: 16 }}>Try adjusting your filters.</div>
                    <button onClick={clearAll}
                      style={{ border: "1px solid #ccc", borderRadius: 4, padding: "8px 20px", fontSize: 14, cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
                      Clear all filters
                    </button>
                  </div>
                )}
          </div>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-10">
              <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 18px", fontSize: 14, cursor: page === 1 ? "not-allowed" : "pointer", opacity: page === 1 ? 0.5 : 1, background: "#fff", fontFamily: "inherit" }}>
                Previous
              </button>
              <span style={{ fontSize: 14, color: "#595959" }}>Page {page} of {data.totalPages}</span>
              <button disabled={page === data.totalPages} onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                style={{ border: "1px solid #ccc", borderRadius: 4, padding: "7px 18px", fontSize: 14, cursor: page === data.totalPages ? "not-allowed" : "pointer", opacity: page === data.totalPages ? 0.5 : 1, background: "#fff", fontFamily: "inherit" }}>
                Next
              </button>
            </div>
          )}
        </div>

        {/* Map panel */}
        {mapView && (
          <div style={{ width: 480, borderLeft: "1px solid #e0e0e0", background: "#e8f0fe", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, flexShrink: 0 }}>
            <div style={{ fontSize: 48 }}>🗺️</div>
            <div style={{ fontWeight: 600, color: "#595959", fontSize: 16 }}>Interactive Map</div>
            <div style={{ fontSize: 13, color: "#888", textAlign: "center", maxWidth: 260 }}>
              Map view coming soon — property pins for Chandigarh & Mohali.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
