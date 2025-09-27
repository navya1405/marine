"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Anchor,
  Map,
  Fish,
  TrendingUp,
  MapPin,
  Ship,
  BarChart3,
  ExternalLink,
  Gem,
  Waves,
  DollarSign,
  Calendar,
} from "lucide-react"
import Link from "next/link"
import PortsComparisonSection from "@/components/ports-comparison-section"
import ExportTrendsSection from "@/components/export-trends-section"
import ViewPortsMapButton from "@/components/view-ports-map-button"

// Sample data for visualizations
const fishPredictionData = [
  { month: "Jan", tuna: 1200, sardine: 800, mackerel: 600, predicted: 1100 },
  { month: "Feb", tuna: 1100, sardine: 900, mackerel: 650, predicted: 1150 },
  { month: "Mar", tuna: 1300, sardine: 750, mackerel: 700, predicted: 1250 },
  { month: "Apr", tuna: 1400, sardine: 850, mackerel: 750, predicted: 1350 },
  { month: "May", tuna: 1600, sardine: 950, mackerel: 800, predicted: 1450 },
  { month: "Jun", tuna: 1500, sardine: 900, mackerel: 780, predicted: 1400 },
]

const portTrafficData = [
  { port: "Mumbai", volume: 85, growth: 12 },
  { port: "Chennai", volume: 72, growth: 8 },
  { port: "Kochi", volume: 68, growth: 15 },
  { port: "Visakhapatnam", volume: 79, growth: 10 },
  { port: "Kandla", volume: 63, growth: 6 },
]

const mineralData = [
  { name: "Polymetallic Nodules", value: 35, color: "#1d4ed8" },
  { name: "Rare Earth Elements", value: 25, color: "#d97706" },
  { name: "Hydrocarbons", value: 20, color: "#3b82f6" },
  { name: "Sand & Aggregates", value: 15, color: "#6b7280" },
  { name: "Others", value: 5, color: "#f59e0b" },
]

export default function MarketPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Badge variant="secondary" className="mb-2">
              Market Intelligence
            </Badge>
            <h1 className="text-4xl font-bold text-balance">Marine Market Intelligence</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Comprehensive insights into ports, sea routes, fisheries predictions, and marine mineral resources for
              informed decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="ports" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="ports">Ports Information</TabsTrigger>
                <TabsTrigger value="routes">Sea Routes</TabsTrigger>
                <TabsTrigger value="fisheries">Fish Data Prediction</TabsTrigger>
                <TabsTrigger value="minerals">Minerals Information</TabsTrigger>
              </TabsList>

              {/* Ports Information Tab */}
              <TabsContent value="ports" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Anchor className="h-5 w-5 text-primary" />
                        Major Ports Overview
                      </CardTitle>
                      <CardDescription>Traffic volume and growth statistics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={portTrafficData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="port" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="volume" fill="#164e63" />
                          <Bar dataKey="growth" fill="#f59e0b" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        Port Performance Metrics
                      </CardTitle>
                      <CardDescription>Key performance indicators for major ports</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {portTrafficData.map((port) => (
                          <div key={port.port} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{port.port}</span>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">{port.volume}% capacity</Badge>
                                <Badge variant={port.growth > 10 ? "default" : "secondary"}>
                                  +{port.growth}% growth
                                </Badge>
                              </div>
                            </div>
                            <Progress value={port.volume} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col gap-6">
                  <PortsComparisonSection />
                  <ViewPortsMapButton />
                  <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                      <span className="inline-block bg-primary/10 rounded-full p-1">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M3 17V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10" stroke="#164e63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 21v-4a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v4" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                      Export Trends
                    </h2>
                    <ExportTrendsSection />
                  </div>
                </div>
              </TabsContent>

              {/* Sea Routes Tab */}
              <TabsContent value="routes" className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Waves className="h-5 w-5 text-primary" />
                      Major Shipping Routes
                    </CardTitle>
                    <CardDescription>Key maritime corridors and traffic patterns</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold">International Routes</h3>
                        <div className="space-y-3">
                          {[
                            { route: "Mumbai - Dubai", traffic: "High", distance: "1,200 nm" },
                            { route: "Chennai - Singapore", traffic: "Very High", distance: "1,600 nm" },
                            { route: "Kochi - Colombo", traffic: "Medium", distance: "350 nm" },
                            { route: "Visakhapatnam - Port Klang", traffic: "High", distance: "1,800 nm" },
                          ].map((route) => (
                            <div key={route.route} className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <p className="font-medium text-sm">{route.route}</p>
                                <p className="text-xs text-muted-foreground">{route.distance}</p>
                              </div>
                              <Badge
                                variant={
                                  route.traffic === "Very High"
                                    ? "default"
                                    : route.traffic === "High"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {route.traffic}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold">Coastal Routes</h3>
                        <div className="space-y-3">
                          {[
                            { route: "Mumbai - Goa", traffic: "Medium", distance: "280 nm" },
                            { route: "Chennai - Tuticorin", traffic: "High", distance: "380 nm" },
                            { route: "Kochi - Mangalore", traffic: "Medium", distance: "180 nm" },
                            { route: "Kolkata - Paradip", traffic: "High", distance: "220 nm" },
                          ].map((route) => (
                            <div key={route.route} className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <p className="font-medium text-sm">{route.route}</p>
                                <p className="text-xs text-muted-foreground">{route.distance}</p>
                              </div>
                              <Badge variant={route.traffic === "High" ? "default" : "secondary"}>
                                {route.traffic}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Route Optimization</CardTitle>
                      <CardDescription>AI-powered route recommendations</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2">Recommended Route: Mumbai to Singapore</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Distance:</span>
                            <span>2,847 nautical miles</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Estimated Time:</span>
                            <span>12-14 days</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Fuel Efficiency:</span>
                            <span>+15% optimized</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Weather Risk:</span>
                            <span className="text-green-600">Low</span>
                          </div>
                        </div>
                      </div>
                      <Link href="/mapping">
                        <Button className="w-full">
                          <Map className="mr-2 h-4 w-4" />
                          View Interactive Map
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Traffic Analytics</CardTitle>
                      <CardDescription>Real-time shipping traffic insights</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <p className="text-2xl font-bold text-primary">1,247</p>
                          <p className="text-xs text-muted-foreground">Active Vessels</p>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <p className="text-2xl font-bold text-primary">89%</p>
                          <p className="text-xs text-muted-foreground">Route Efficiency</p>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <p className="text-2xl font-bold text-primary">156</p>
                          <p className="text-xs text-muted-foreground">Port Calls Today</p>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <p className="text-2xl font-bold text-primary">23.4M</p>
                          <p className="text-xs text-muted-foreground">TEU This Month</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Detailed Analytics
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Fish Data Prediction Tab */}
              <TabsContent value="fisheries" className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Fish className="h-5 w-5 text-primary" />
                      Fish Catch Predictions
                    </CardTitle>
                    <CardDescription>AI-powered fisheries forecasting and market trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={fishPredictionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="tuna" stroke="#164e63" strokeWidth={2} name="Tuna (Actual)" />
                        <Line
                          type="monotone"
                          dataKey="sardine"
                          stroke="#f59e0b"
                          strokeWidth={2}
                          name="Sardine (Actual)"
                        />
                        <Line
                          type="monotone"
                          dataKey="mackerel"
                          stroke="#3b82f6"
                          strokeWidth={2}
                          name="Mackerel (Actual)"
                        />
                        <Line
                          type="monotone"
                          dataKey="predicted"
                          stroke="#dc2626"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          name="AI Prediction"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Market Trends
                      </CardTitle>
                      <CardDescription>Current market conditions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Tuna Price</span>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">₹450/kg</span>
                            <Badge variant="default" className="text-xs">
                              +12%
                            </Badge>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Sardine Price</span>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">₹180/kg</span>
                            <Badge variant="secondary" className="text-xs">
                              +5%
                            </Badge>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Mackerel Price</span>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">₹220/kg</span>
                            <Badge variant="outline" className="text-xs">
                              -2%
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        <DollarSign className="mr-2 h-4 w-4" />
                        Price History
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Seasonal Patterns
                      </CardTitle>
                      <CardDescription>Fishing season insights</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="font-medium text-sm text-green-800">Peak Season</p>
                          <p className="text-xs text-green-600">Tuna: Nov - Feb</p>
                        </div>
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <p className="font-medium text-sm text-yellow-800">Moderate Season</p>
                          <p className="text-xs text-yellow-600">Sardine: Mar - Jun</p>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="font-medium text-sm text-blue-800">Off Season</p>
                          <p className="text-xs text-blue-600">Mackerel: Jul - Oct</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        Prediction Accuracy
                      </CardTitle>
                      <CardDescription>Model performance metrics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Overall Accuracy</span>
                            <span>87.3%</span>
                          </div>
                          <Progress value={87.3} />
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Tuna Predictions</span>
                            <span>91.2%</span>
                          </div>
                          <Progress value={91.2} />
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Sardine Predictions</span>
                            <span>84.7%</span>
                          </div>
                          <Progress value={84.7} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Minerals Information Tab */}
              <TabsContent value="minerals" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gem className="h-5 w-5 text-primary" />
                        Marine Mineral Resources
                      </CardTitle>
                      <CardDescription>Distribution of mineral resources in territorial waters</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={mineralData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {mineralData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Resource Locations</CardTitle>
                      <CardDescription>Key mineral extraction zones</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          {
                            zone: "Central Indian Ocean Basin",
                            resource: "Polymetallic Nodules",
                            depth: "4,000-6,000m",
                          },
                          { zone: "Andaman Sea", resource: "Hydrocarbons", depth: "200-2,000m" },
                          { zone: "Arabian Sea Shelf", resource: "Sand & Aggregates", depth: "50-200m" },
                          { zone: "Bay of Bengal", resource: "Rare Earth Elements", depth: "1,000-3,000m" },
                        ].map((location) => (
                          <div key={location.zone} className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium text-sm">{location.zone}</p>
                                <p className="text-xs text-muted-foreground">{location.resource}</p>
                              </div>
                              <Badge variant="outline">{location.depth}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link href="/mapping">
                        <Button className="w-full">
                          <Map className="mr-2 h-4 w-4" />
                          View Resource Map
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Polymetallic Nodules</CardTitle>
                      <CardDescription>Deep-sea mineral deposits</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold text-primary">2.1B</p>
                        <p className="text-xs text-muted-foreground">Estimated Tonnes</p>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Manganese:</span>
                          <span>24-30%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Iron:</span>
                          <span>6-14%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nickel:</span>
                          <span>1.0-1.5%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Copper:</span>
                          <span>1.0-1.4%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Rare Earth Elements</CardTitle>
                      <CardDescription>Critical mineral resources</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold text-primary">450M</p>
                        <p className="text-xs text-muted-foreground">Estimated Tonnes</p>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Cerium:</span>
                          <span>45-50%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Lanthanum:</span>
                          <span>20-25%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Neodymium:</span>
                          <span>12-15%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Yttrium:</span>
                          <span>8-12%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Hydrocarbon Reserves</CardTitle>
                      <CardDescription>Oil and gas deposits</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-2xl font-bold text-primary">8.9B</p>
                        <p className="text-xs text-muted-foreground">Barrels Oil Equivalent</p>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Crude Oil:</span>
                          <span>65%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Natural Gas:</span>
                          <span>30%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Condensates:</span>
                          <span>5%</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Detailed Report
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
