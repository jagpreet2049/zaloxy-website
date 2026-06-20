import { Link } from "wouter";

const NEWS = [
  {
    date: "June 2025",
    category: "Development",
    title: "GMADA approves master plan for Eco City Phase 2 in Mullanpur",
    summary: "The Greater Mohali Area Development Authority has approved the detailed development plan for Eco City Phase 2, covering 1,200 acres with residential plots, green zones, and civic amenities.",
    tag: "Master Plan",
  },
  {
    date: "May 2025",
    category: "Infrastructure",
    title: "New 8-lane expressway connecting Chandigarh Airport to Mohali IT Park",
    summary: "GMADA has floated tenders for a 12 km elevated expressway that will cut travel time between Chandigarh International Airport and the Mohali IT Park from 35 minutes to under 10 minutes.",
    tag: "Infrastructure",
  },
  {
    date: "May 2025",
    category: "Auction",
    title: "GMADA announces residential plot auction in Sector 88, Mohali",
    summary: "Over 240 residential plots ranging from 100 to 500 sq yd will be auctioned in Sector 88. Online bids open June 15. Reserve prices start at ₹42,000 per sq yd.",
    tag: "Auction",
  },
  {
    date: "April 2025",
    category: "Policy",
    title: "GMADA revises floor area ratio norms for high-rise apartments",
    summary: "New FAR norms allow high-rise buildings up to 19 floors in designated zones of Mohali, expected to boost supply of affordable apartments in sectors 66–82.",
    tag: "Policy",
  },
  {
    date: "April 2025",
    category: "Development",
    title: "Sports City complex near PCA Stadium gets environmental clearance",
    summary: "The proposed Sports City near PCA Cricket Stadium has received environmental clearance. The 600-acre project includes a sports academy, retail zone, and 4,000 residential units.",
    tag: "Development",
  },
  {
    date: "March 2025",
    category: "Infrastructure",
    title: "Metro Phase 2 alignment finalised: Mohali Airport to Sector 17",
    summary: "Punjab government finalises 23 km metro alignment connecting Chandigarh Sector 17 to Mohali Airport via ISBT and IT City. Construction expected to begin Q4 2025.",
    tag: "Metro",
  },
  {
    date: "March 2025",
    category: "Policy",
    title: "GMADA launches online property registration portal for NRI buyers",
    summary: "A dedicated online portal now allows Non-Resident Indians to complete GMADA plot registrations and transfer deeds remotely without visiting Punjab in person.",
    tag: "NRI",
  },
  {
    date: "February 2025",
    category: "Development",
    title: "IT City Phase 3 plot scheme draws 14,000 applications",
    summary: "GMADA's latest residential plot scheme in IT City Phase 3 received over 14,000 applications for 880 plots, with a draw scheduled for July 2025.",
    tag: "Scheme",
  },
];

const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  "Master Plan": { bg: "#e8f0ff", color: "#1277e1" },
  Infrastructure: { bg: "#e8f4e8", color: "#2d7d32" },
  Auction: { bg: "#fff3e0", color: "#e65100" },
  Policy: { bg: "#f3e5f5", color: "#6a1b9a" },
  Development: { bg: "#e0f2f1", color: "#00695c" },
  Metro: { bg: "#fce4ec", color: "#c62828" },
  NRI: { bg: "#e8eaf6", color: "#283593" },
  Scheme: { bg: "#f9fbe7", color: "#558b2f" },
};

export default function GmadaNews() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px", fontFamily: "inherit" }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ background: "#1277e1", color: "#fff", borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>
            Official Updates
          </div>
        </div>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: "#2d2d2d", marginBottom: 8 }}>GMADA News</h1>
        <p style={{ fontSize: 16, color: "#595959" }}>
          Latest updates from the Greater Mohali Area Development Authority — auctions, schemes, infrastructure, and policy changes that affect Tricity real estate.
        </p>
      </div>

      {/* News list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {NEWS.map((item, i) => {
          const tagStyle = TAG_COLORS[item.tag] ?? { bg: "#f4f4f4", color: "#595959" };
          return (
            <div
              key={i}
              style={{
                borderBottom: "1px solid #e0e0e0",
                padding: "24px 0",
                cursor: "pointer",
                transition: "background .15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "#fafafa"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ background: tagStyle.bg, color: tagStyle.color, borderRadius: 4, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>
                  {item.tag}
                </span>
                <span style={{ fontSize: 13, color: "#888" }}>{item.date}</span>
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#2d2d2d", marginBottom: 8, lineHeight: 1.4 }}>
                {item.title}
              </h2>
              <p style={{ fontSize: 14, color: "#595959", lineHeight: 1.65, margin: 0 }}>
                {item.summary}
              </p>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div style={{ marginTop: 48, background: "#f0f6ff", borderRadius: 8, padding: "28px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, color: "#2d2d2d", marginBottom: 4 }}>Looking for GMADA plots or auction properties?</div>
          <div style={{ fontSize: 14, color: "#595959" }}>Browse all available listings in Mohali and Chandigarh on Zaloxy.</div>
        </div>
        <Link href="/bank-auctions">
          <button style={{ background: "#1277e1", color: "#fff", border: "none", borderRadius: 6, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" }}>
            View Bank Auctions
          </button>
        </Link>
      </div>
    </div>
  );
}
