import { useState } from "react";
import { Link } from "wouter";
import { Property } from "@workspace/api-client-react";
import { formatIndianCurrency, daysAgo } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#e11d48" : "none"} stroke={filled ? "#e11d48" : "#555"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [saved, setSaved] = useState(false);
  const imageUrl = property.images && property.images.length > 0
    ? property.images[0]
    : "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80";

  const isRent = property.listingType === "rent";
  const tag = isRent ? "For Rent" : "For Sale";
  const days = daysAgo(property.createdAt);

  return (
    <Link href={`/properties/${property.id}`}>
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          overflow: "hidden",
          cursor: "pointer",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08), 0 2px 12px rgba(0,0,0,0.06)",
          transition: "box-shadow .2s, transform .2s",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.14), 0 1px 6px rgba(0,0,0,0.06)";
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.08), 0 2px 12px rgba(0,0,0,0.06)";
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", height: 220, background: "#e8e8e8", overflow: "hidden" }}>
          <img
            src={imageUrl}
            alt={property.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s ease" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
          />
          {/* Gradient overlay at bottom for text legibility */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 60, background: "linear-gradient(transparent, rgba(0,0,0,0.28))" }} />

          {/* Tag badge */}
          <span style={{
            position: "absolute", top: 12, left: 12,
            background: isRent ? "#0d47a1" : "#1277e1",
            color: "#fff", fontSize: 11, fontWeight: 700,
            padding: "4px 10px", borderRadius: 4, letterSpacing: 0.3,
          }}>
            {tag}
          </span>

          {/* Days on market */}
          <span style={{
            position: "absolute", top: 12, right: 44,
            background: "rgba(0,0,0,0.48)", color: "#fff",
            fontSize: 11, padding: "4px 8px", borderRadius: 4,
          }}>
            {days === 0 ? "Today" : `${days}d ago`}
          </span>

          {/* Heart / Save */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSaved(!saved); }}
            style={{
              position: "absolute", top: 9, right: 9,
              background: "rgba(255,255,255,0.92)",
              border: "none", borderRadius: "50%",
              width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
              transition: "transform .15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.12)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
          >
            <HeartIcon filled={saved} />
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: "14px 16px 16px" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#1a1a1a", marginBottom: 5, letterSpacing: -0.3 }}>
            {formatIndianCurrency(property.price, property.listingType as "buy" | "rent")}
          </div>
          <div style={{ fontSize: 13, color: "#444", marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
            {property.bedrooms > 0 && (
              <>
                <span style={{ fontWeight: 700 }}>{property.bedrooms}</span>
                <span style={{ color: "#888" }}>bds</span>
                <span style={{ color: "#ddd", margin: "0 4px" }}>|</span>
              </>
            )}
            {property.bathrooms > 0 && (
              <>
                <span style={{ fontWeight: 700 }}>{property.bathrooms}</span>
                <span style={{ color: "#888" }}>ba</span>
                <span style={{ color: "#ddd", margin: "0 4px" }}>|</span>
              </>
            )}
            <span style={{ fontWeight: 700 }}>{property.areaSqft.toLocaleString("en-IN")}</span>
            <span style={{ color: "#888" }}>sqft</span>
          </div>
          <div style={{ fontSize: 13, color: "#666", lineHeight: 1.4, marginBottom: property.isFeatured ? 10 : 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {property.address}
          </div>
          {property.isFeatured && (
            <div style={{
              fontSize: 12, color: "#1277e1",
              background: "#f0f6ff",
              borderRadius: 6, padding: "5px 10px",
              display: "inline-flex", alignItems: "center", gap: 5,
              fontWeight: 600,
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#1277e1"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
              Zaloxy Est: <strong style={{ color: "#0e5fb5" }}>{formatIndianCurrency(Math.round(property.price * 1.03), "buy")}</strong>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export function PropertyCardSkeleton() {
  return (
    <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
      <div style={{ height: 220, background: "#f0f0f0", animation: "pulse 1.5s ease-in-out infinite" }} />
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ height: 22, width: "40%", background: "#f0f0f0", borderRadius: 4, marginBottom: 10, animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ height: 14, width: "65%", background: "#f0f0f0", borderRadius: 4, marginBottom: 8, animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ height: 14, width: "50%", background: "#f0f0f0", borderRadius: 4, animation: "pulse 1.5s ease-in-out infinite" }} />
      </div>
    </div>
  );
}
