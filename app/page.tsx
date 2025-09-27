"use client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Database,
  BarChart3,
  Map,
  Fish,
  Waves,
  Anchor,
  TrendingUp,
  Users,
  FileText,
  ExternalLink,
  Search,
  Activity,
} from "lucide-react"
import Link from "next/link"

// Sample data for visualizations
const marineDataStats = [
  { name: "Jan", species: 245, samples: 1200 },
  { name: "Feb", species: 267, samples: 1350 },
  { name: "Mar", species: 289, samples: 1450 },
  { name: "Apr", species: 312, samples: 1600 },
  { name: "May", species: 334, samples: 1750 },
  { name: "Jun", species: 356, samples: 1900 },
]

const biodiversityData = [
  { name: "Fish", value: 45, color: "#1d4ed8" },
  { name: "Crustaceans", value: 25, color: "#d97706" },
  { name: "Mollusks", value: 20, color: "#3b82f6" },
  { name: "Others", value: 10, color: "#6b7280" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              Ministry of Earth Sciences
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Centre for Marine Living Resources and Ecology
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Advancing marine science through cutting-edge research, data analysis, and sustainable resource management
              for ocean conservation and blue economy development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link href="/analysis">
                <Button size="lg" className="w-full sm:w-auto">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Explore Data
                </Button>
              </Link>
              <Link href="/market">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Market Intelligence
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">About CMLRE</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Our mission is to understand, protect, and sustainably utilize marine living resources through
                scientific research, technological innovation, and evidence-based policy support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <Fish className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Marine Biodiversity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Comprehensive studies on marine species diversity, population dynamics, and ecosystem health
                    monitoring.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Waves className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Ocean Research</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Advanced oceanographic research including climate change impacts, pollution assessment, and habitat
                    mapping.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Database className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Data Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    AI-powered analysis of marine data including eDNA sequencing, otolith studies, and predictive
                    modeling.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Marine Data Dashboard</h2>
              <p className="text-lg text-muted-foreground">
                Real-time insights into marine biodiversity and ecosystem health
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Species Discovery Trends */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Species Discovery Trends
                  </CardTitle>
                  <CardDescription>Monthly species identification and sample collection</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={marineDataStats}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="species" stroke="#164e63" strokeWidth={2} />
                      <Line type="monotone" dataKey="samples" stroke="#f59e0b" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Biodiversity Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Fish className="h-5 w-5 text-primary" />
                    Biodiversity Distribution
                  </CardTitle>
                  <CardDescription>Marine species composition by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={biodiversityData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {biodiversityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Research Projects</p>
                      <p className="text-2xl font-bold">47</p>
                    </div>
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                  <Progress value={78} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Species Catalogued</p>
                      <p className="text-2xl font-bold">2,847</p>
                    </div>
                    <Fish className="h-8 w-8 text-primary" />
                  </div>
                  <Progress value={65} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Research Collaborators</p>
                      <p className="text-2xl font-bold">156</p>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <Progress value={92} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Data Points Collected</p>
                      <p className="text-2xl font-bold">1.2M</p>
                    </div>
                    <Database className="h-8 w-8 text-primary" />
                  </div>
                  <Progress value={88} className="mt-2" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Data Resources & Links */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Data Resources & CMLRE Links</h2>
              <p className="text-lg text-muted-foreground">
                Access comprehensive marine data, research tools, and collaborative platforms
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Data Analysis Portal
                  </CardTitle>
                  <CardDescription>Upload and analyze marine datasets</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Advanced tools for eDNA analysis, otolith studies, and biodiversity correlation.
                  </p>
                  <Link href="/analysis">
                    <Button className="w-full">
                      Access Portal
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    Ocean Mapping System
                  </CardTitle>
                  <CardDescription>Interactive satellite and oceanographic data</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Explore sea routes, trading patterns, and real-time oceanographic overlays.
                  </p>
                  <Link href="/mapping">
                    <Button className="w-full">
                      View Maps
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Anchor className="h-5 w-5 text-primary" />
                    Market Intelligence
                  </CardTitle>
                  <CardDescription>Ports, routes, and fisheries data</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Comprehensive market data including fish predictions and mineral resources.
                  </p>
                  <Link href="/market">
                    <Button className="w-full">
                      Explore Market
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
