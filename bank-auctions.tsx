import { Link } from "wouter";
import { formatIndianCurrency } from "@/lib/utils";

const AUCTIONS = [
  {
    bank: "Punjab National Bank",
    logo: "🏦",
    title: "3BHK Apartment, Sector 20-C, Chandigarh",
    area: "1,380 sqft",
    reservePrice: 8200000,
    emd: 410000,
    auctionDate: "July 15, 2025",
    bidStart: "10:00 AM",
    type: "Residential",
    status: "upcoming",
    caseNo: "PNB/CHD/2025/042",
  },
  {
    bank: "State Bank of India",
    logo: "🏛️",
    title: "Commercial Shop, Sector 35-B, Chandigarh",
    area: "480 sqft",
    reservePrice: 6500000,
    emd: 325000,
    auctionDate: "July 18, 2025",
    bidStart: "11:00 AM",
    type: "Commercial",
    status: "upcoming",
    caseNo: "SBI/CHD/2025/118",
  },
  {
    bank: "HDFC Bank",
    logo: "🏦",
    title: "Independent House, Phase 7, Mohali",
    area: "2,200 sqft",
    reservePrice: 12500000,
    emd: 625000,
    auctionDate: "July 22, 2025",
    bidStart: "10:30 AM",
    type: "Residential",
    status: "upcoming",
    caseNo: "HDFC/MOH/2025/059",
  },
  {
    bank: "Bank of Baroda",
    logo: "🏦",
    title: "2BHK Flat, Aerocity, Mohali",
    area: "1,050 sqft",
    reservePrice: 5800000,
    emd: 290000,
    auctionDate: "July 8, 2025",
    bidStart: "9:30 AM",
    type: "Residential",
    status: "live",
    caseNo: "BOB/MOH/2025/031",
  },
  {
    bank: "ICICI Bank",
    logo: "🏛️",
    title: "Residential Plot 200 sq yd, Phase 11, Mohali",
    area: "1,800 sqft",
    reservePrice: 9800000,
    emd: 490000,
    auctionDate: "June 28, 2025",
    bidStart: "10:00 AM",
    type: "Plot",
    status: "closed",
    caseNo: "ICICI/MOH/2025/022",
  },
  {
    bank: "Punjab & Sind Bank",
    logo: "🏦",
    title: "Office Space, Sector 34-A, Chandigarh",
    area: "950 sqft",
    reservePrice: 7200000,
    emd: 360000,
    auctionDate: "July 25, 2025",
    bidStart: "11:30 AM",
    type: "Commercial",
    status: "upcoming",
    caseNo: "PSB/CHD/2025/017",
  },
];

const STATUS_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  upcoming: { bg: "#e8f0ff", color: "#1277e1", label: "Upcoming" },
  live: { bg: "#e8f4e8", color: "#2d7d32", label: "Live Now" },
  closed: { bg: "#f4f4f4", color: "#888", label: "Closed" },
};

const TYPE_STYLE: Record<string, { bg: string; color: string }> = {
  Residential: { bg: "#e8f0ff", color: "#1277e1" },
  Commercial: { bg: "#fff3e0", color: "#e65100" },
  Plot: { bg: "#e8f4e8", color: "#2d7d32" },
};

export default function BankAuctions() {
  const upcoming = AUCTIONS.filter((a) => a.status !== "closed");
  const closed = AUCTIONS.filter((a) => a.status === "closed");

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 20px", fontFamily: "inherit" }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ background: "#e65100", color: "#fff", borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>
            Bank Auctions
          </div>
        </div>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: "#2d2d2d", marginBottom: 8 }}>Bank Auction Properties</h1>
        <p style={{ fontSize: 16, color: "#595959" }}>
          Distressed and NPA properties auctioned by banks in Chandigarh and Mohali — often available below market value.
        </p>
      </div>

      {/* Notice box */}
      <div style={{ background: "#fff8e1", border: "1px solid #ffe082", borderRadius: 8, padding: "14px 20px", marginBottom: 32, fontSize: 14, color: "#5d4037", lineHeight: 1.6 }}>
        <strong>Important:</strong> Bank auction properties are sold as-is. Verify all encumbrances, dues, and possession status before bidding. EMD (Earnest Money Deposit) must be submitted before the auction date. Zaloxy lists these auctions for informational purposes only.
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 36 }}>
        {[
          { label: "Active Auctions", value: upcoming.length },
          { label: "Cities Covered", value: 2 },
          { label: "Banks Listed", value: new Set(AUCTIONS.map((a) => a.bank)).size },
          { label: "Property Types", value: 3 },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: "#f9f9f9", border: "1px solid #e0e0e0", borderRadius: 8, padding: "18px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#1277e1", marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 13, color: "#595959" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Active auctions */}
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#2d2d2d", marginBottom: 20 }}>Active &amp; Upcoming Auctions</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
        {upcoming.map((item, i) => {
          const statusStyle = STATUS_STYLE[item.status];
          const typeStyle = TYPE_STYLE[item.type] ?? { bg: "#f4f4f4", color: "#595959" };
          return (
            <div key={i} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 20 }}>{item.logo}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#595959" }}>{item.bank}</span>
                  <span style={{ background: statusStyle.bg, color: statusStyle.color, borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 700 }}>
                    {statusStyle.label}
                  </span>
                  <span style={{ background: typeStyle.bg, color: typeStyle.color, borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 600 }}>
                    {item.type}
                  </span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "#2d2d2d", marginBottom: 6, lineHeight: 1.35 }}>{item.title}</h3>
                <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>Area: {item.area} &nbsp;·&nbsp; Case No: {item.caseNo}</div>
                <div style={{ fontSize: 13, color: "#595959" }}>
                  Auction Date: <strong>{item.auctionDate}</strong> at {item.bidStart}
                </div>
              </div>
              <div style={{ textAlign: "right", minWidth: 180 }}>
                <div style={{ fontSize: 13, color: "#888", marginBottom: 2 }}>Reserve Price</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#2d2d2d", marginBottom: 8 }}>
                  {formatIndianCurrency(item.reservePrice)}
                </div>
                <div style={{ fontSize: 12, color: "#595959", marginBottom: 14 }}>
                  EMD: <strong>{formatIndianCurrency(item.emd)}</strong>
                </div>
                {item.status !== "closed" && (
                  <button style={{ background: "#1277e1", color: "#fff", border: "none", borderRadius: 4, padding: "9px 22px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                    Register to Bid
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Closed auctions */}
      {closed.length > 0 && (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#2d2d2d", marginBottom: 16 }}>Recently Closed</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {closed.map((item, i) => (
              <div key={i} style={{ background: "#fafafa", border: "1px solid #e0e0e0", borderRadius: 8, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, opacity: 0.75 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#2d2d2d", marginBottom: 3 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "#888" }}>{item.bank} &nbsp;·&nbsp; {item.auctionDate} &nbsp;·&nbsp; {item.caseNo}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#888" }}>{formatIndianCurrency(item.reservePrice)}</div>
                  <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>Auction Closed</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Alert CTA */}
      <div style={{ marginTop: 48, background: "#f0f6ff", borderRadius: 8, padding: "28px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, color: "#2d2d2d", marginBottom: 4 }}>Don't miss the next auction</div>
          <div style={{ fontSize: 14, color: "#595959" }}>List your email to get notified when new bank auction properties go live in Tricity.</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input placeholder="Your email address" style={{ border: "1px solid #ccc", borderRadius: 4, padding: "10px 14px", fontSize: 14, outline: "none", width: 220, fontFamily: "inherit" }} />
          <button style={{ background: "#1277e1", color: "#fff", border: "none", borderRadius: 4, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" }}>
            Alert Me
          </button>
        </div>
      </div>
    </div>
  );
}
