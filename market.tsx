import { useGetMarketStats, useGetPriceTrends, useGetPopularAreas } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatIndianCurrency } from "@/lib/utils";
import { Building2, TrendingUp, DollarSign, Activity, MapPin } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Market() {
  const [city, setCity] = useState<string>("all");
  
  const { data: stats, isLoading: statsLoading } = useGetMarketStats({ city: city !== "all" ? city : undefined });
  const { data: trends, isLoading: trendsLoading } = useGetPriceTrends({ city: city !== "all" ? city : undefined });
  const { data: popularAreas, isLoading: areasLoading } = useGetPopularAreas();

  const handleCityChange = (value: string) => {
    setCity(value);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-foreground mb-3">Market Insights</h1>
          <p className="text-xl text-muted-foreground">Data-driven analysis of the Tricity real estate landscape.</p>
        </div>
        
        <div className="w-full md:w-[200px]">
          <Select value={city} onValueChange={handleCityChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tricity (All)</SelectItem>
              <SelectItem value="Chandigarh">Chandigarh Only</SelectItem>
              <SelectItem value="Mohali">Mohali Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card className="border-border/60 shadow-sm hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Active Listings</CardTitle>
            <Building2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {statsLoading ? <Skeleton className="h-8 w-24" /> : (
              <>
                <div className="text-3xl font-bold">{stats?.totalListings?.toLocaleString() || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Properties currently on market</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Buy Price</CardTitle>
            <DollarSign className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            {statsLoading ? <Skeleton className="h-8 w-32" /> : (
              <>
                <div className="text-3xl font-bold">{stats?.avgPriceBuy ? formatIndianCurrency(stats.avgPriceBuy) : "—"}</div>
                <p className="text-xs text-muted-foreground mt-1">Across all property types</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Monthly Rent</CardTitle>
            <Activity className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            {statsLoading ? <Skeleton className="h-8 w-32" /> : (
              <>
                <div className="text-3xl font-bold">{stats?.avgPriceRent ? formatIndianCurrency(stats.avgPriceRent, 'rent') : "—"}</div>
                <p className="text-xs text-muted-foreground mt-1">For residential properties</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm hover-elevate transition-shadow bg-primary text-primary-foreground">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-primary-foreground/80">New This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? <Skeleton className="h-8 w-16 bg-primary-foreground/20" /> : (
              <>
                <div className="text-3xl font-bold">+{stats?.newThisMonth || 0}</div>
                <p className="text-xs text-primary-foreground/80 mt-1">Fresh inventory added</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts */}
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="font-serif">Property Price Trends (Buy)</CardTitle>
            <CardDescription>Average asking price evolution over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full">
              {trendsLoading ? (
                <div className="w-full h-full flex items-center justify-center">
                  <Skeleton className="w-full h-full rounded-md" />
                </div>
              ) : trends && trends.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trends} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis 
                      tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      dx={-10}
                    />
                    <Tooltip 
                      formatter={(value: number) => [formatIndianCurrency(value), "Avg Price"]}
                      contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="avgPrice" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))', r: 4, strokeWidth: 2, stroke: 'hsl(var(--background))' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
                  Not enough data for trend analysis
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Popular Areas Ranking */}
        <Card className="shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" /> Most Active Sectors
            </CardTitle>
            <CardDescription>Areas with highest listing volumes</CardDescription>
          </CardHeader>
          <CardContent>
            {areasLoading ? (
              <div className="space-y-4">
                {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
              </div>
            ) : popularAreas && popularAreas.length > 0 ? (
              <div className="space-y-4">
                {popularAreas.slice(0, 7).map((area, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium leading-none mb-1">{area.name}</p>
                        <p className="text-xs text-muted-foreground">{area.city}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{area.listingCount}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Listings</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                No area data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
