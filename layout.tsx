import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/properties?listingType=buy", label: "Buy" },
  { href: "/properties?listingType=rent", label: "Rent" },
  { href: "/sell", label: "Sell" },
  { href: "/market", label: "Home Loans" },
  { href: "/properties", label: "Agent Finder" },
  { href: "/properties?listingType=rent", label: "Manage Rentals" },
  { href: "/gmada-news", label: "GMADA News" },
  { href: "/bank-auctions", label: "Bank Auctions" },
];

function ZaloxyLogo() {
  return (
    <Link href="/">
      <div className="flex items-center cursor-pointer select-none" style={{ marginRight: 24 }}>
        <svg width="110" height="34" viewBox="0 0 110 34">
          <text x="0" y="28" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="28" fill="#1277e1">Z</text>
          <text x="22" y="28" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="22" fill="#2d2d2d">aloxy</text>
        </svg>
      </div>
    </Link>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Nav — Zillow style */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-[#e0e0e0]" style={{ height: 64, display: "flex", alignItems: "center" }}>
        <div className="flex items-center w-full px-5" style={{ gap: 0 }}>
          <ZaloxyLogo />

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center flex-1 overflow-x-auto" style={{ gap: 0 }}>
            {NAV_LINKS.map((link) => {
              const isActive = location === link.href || (link.label === "Sell" && location === "/sell");
              return (
                <Link key={link.label} href={link.href}>
                  <button
                    className="border-none bg-transparent cursor-pointer whitespace-nowrap"
                    style={{
                      padding: "0 14px",
                      height: 64,
                      fontWeight: isActive ? 700 : 500,
                      fontSize: 15,
                      color: isActive ? "#1277e1" : "#2d2d2d",
                      borderBottom: isActive ? "3px solid #1277e1" : "3px solid transparent",
                      fontFamily: "inherit",
                      transition: "all .15s",
                    }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "#1277e1"; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "#2d2d2d"; }}
                  >
                    {link.label}
                  </button>
                </Link>
              );
            })}
          </nav>

          {/* Right actions — desktop */}
          <div className="hidden lg:flex items-center gap-2 ml-auto">
            <button className="bg-transparent border-none cursor-pointer text-sm font-medium text-[#2d2d2d] px-3 py-1.5 hover:text-primary transition-colors">
              Advertise
            </button>
            <button className="bg-transparent border-none cursor-pointer text-sm font-medium text-[#2d2d2d] px-3 py-1.5 hover:text-primary transition-colors">
              Help
            </button>
            <button
              className="border border-[#ccc] rounded bg-transparent cursor-pointer font-semibold text-sm text-primary px-4 py-1.5 hover:bg-primary/5 transition-colors"
            >
              Sign In
            </button>
            <button
              className="bg-primary text-white border-none rounded cursor-pointer font-semibold text-sm px-4 py-1.5 hover:bg-primary/90 transition-colors"
            >
              Join
            </button>
          </div>

          {/* Mobile nav */}
          <div className="lg:hidden flex items-center gap-3 ml-auto">
            <Link href="/post-property">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white text-xs">
                Post Property
              </Button>
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px]">
                <div className="mt-4 mb-6">
                  <ZaloxyLogo />
                </div>
                <nav className="flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <Link key={link.label} href={link.href}>
                      <div className="px-3 py-3 rounded-md hover:bg-accent cursor-pointer font-medium text-foreground border-b border-border/40 last:border-0">
                        {link.label}
                      </div>
                    </Link>
                  ))}
                  <div className="flex flex-col gap-2 mt-4">
                    <Button variant="outline" className="w-full">Sign In</Button>
                    <Button className="w-full bg-primary hover:bg-primary/90">Join</Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-[#f9f9f9] text-foreground mt-auto">
        <div className="max-w-6xl mx-auto px-5 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div>
              <ZaloxyLogo />
              <p className="text-sm text-[#595959] mt-3 leading-relaxed">
                The trusted marketplace for homes in Chandigarh, Mohali, and Panchkula. Find your perfect property with Zaloxy.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-sm text-[#2d2d2d]">Explore</h3>
              <ul className="space-y-2 text-sm text-[#595959]">
                <li><Link href="/properties?city=Chandigarh"><span className="hover:text-primary cursor-pointer transition-colors">Properties in Chandigarh</span></Link></li>
                <li><Link href="/properties?city=Mohali"><span className="hover:text-primary cursor-pointer transition-colors">Properties in Mohali</span></Link></li>
                <li><Link href="/market"><span className="hover:text-primary cursor-pointer transition-colors">Market Insights</span></Link></li>
                <li><Link href="/properties?listingType=buy"><span className="hover:text-primary cursor-pointer transition-colors">Bank Auctions</span></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-sm text-[#2d2d2d]">Services</h3>
              <ul className="space-y-2 text-sm text-[#595959]">
                <li><Link href="/post-property"><span className="hover:text-primary cursor-pointer transition-colors">Post a Property</span></Link></li>
                <li><Link href="/sell"><span className="hover:text-primary cursor-pointer transition-colors">Get Home Estimate</span></Link></li>
                <li><Link href="/properties?listingType=rent"><span className="hover:text-primary cursor-pointer transition-colors">Rentals</span></Link></li>
                <li><Link href="/properties"><span className="hover:text-primary cursor-pointer transition-colors">Find an Agent</span></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-sm text-[#2d2d2d]">Contact</h3>
              <ul className="space-y-2 text-sm text-[#595959]">
                <li>hello@zaloxy.in</li>
                <li>+91 98765 43210</li>
                <li>Sector 17, Chandigarh, 160017</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-[#e0e0e0] text-center text-xs text-[#888]">
            &copy; {new Date().getFullYear()} Zaloxy Technologies Pvt. Ltd. All rights reserved. · Tricity's most trusted real estate marketplace.
          </div>
        </div>
      </footer>
    </div>
  );
}
