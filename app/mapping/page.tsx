"use client";
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
// import { InteractiveMap } from "@/components/interactive-map"

import React, { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import { seaRoutes, ports, biodiversityHotspots } from "@/lib/maritimeData"

const MapComponent = dynamic(() => import("@/components/maplibre-map"), { ssr: false })


type LayerType = "searoutes" | "ports" | "biodiversity"

const LAYER_LABELS: Record<LayerType, string> = {
  searoutes: "Sea Routes",
  ports: "Ports",
  biodiversity: "Ocean Biodiversity",
}

export default function MappingPage() {
  const [layer, setLayer] = useState<LayerType>("searoutes")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Data for dropdown and info card
  let options: { id: string; name: string }[] = []
  let infoCard: React.ReactNode = null

  if (layer === "searoutes") {
    options = seaRoutes.map(r => ({ id: r.id, name: r.name }))
    const selected = seaRoutes.find(r => r.id === selectedId)
    infoCard = selected ? (
      <Card>
        <CardHeader>
          <CardTitle>{selected.name}</CardTitle>
          <CardDescription>Major Sea Route</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 text-sm">Goods: {selected.goods.join(", ")}</div>
          <div className="mb-2 text-sm">Trade Volume: {selected.tradeVolume}</div>
        </CardContent>
      </Card>
    ) : <div className="text-xs text-white">Select a route to view details.</div>
  } else if (layer === "ports") {
    options = ports.map(p => ({ id: p.id, name: p.name }))
    const selected = ports.find(p => p.id === selectedId)
    infoCard = selected ? (
      <Card>
        <CardHeader>
          <CardTitle>{selected.name}</CardTitle>
          <CardDescription>Major Indian Port</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 text-sm">Export Volume: {selected.exportVolume}</div>
          <div className="mb-2 text-sm">Top Commodities:</div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={selected.chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={40} label>
                  {selected.chartData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={["#0074D9", "#00b894", "#ffb347", "#8884d8"][idx % 4]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    ) : <div className="text-xs text-white">Select a port to view details.</div>
  } else if (layer === "biodiversity") {
    options = biodiversityHotspots.map(b => ({ id: b.id, name: b.name }))
    const selected = biodiversityHotspots.find(b => b.id === selectedId)
    infoCard = selected ? (
      <Card>
        <CardHeader>
          <CardTitle>{selected.name}</CardTitle>
          <CardDescription>Biodiversity Hotspot</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 text-sm">Species Count: {selected.speciesCount}</div>
          <div className="mb-2 text-sm">Depth: {selected.depth}</div>
          <div className="mb-2 text-sm">Biodiversity Index: {selected.biodiversityIndex}</div>
        </CardContent>
      </Card>
    ) : <div className="text-xs text-white">Select a hotspot to view details.</div>
  }

  // Handle feature selection from map (to sync with info card)
  const handleFeatureSelect = (props: any) => {
    if (layer === "searoutes" && props.id) setSelectedId(props.id)
    if (layer === "ports" && props.id) setSelectedId(props.id)
    if (layer === "biodiversity" && props.id) setSelectedId(props.id)
  }

  // Reset selectedId when layer changes
  React.useEffect(() => { setSelectedId(null) }, [layer])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Badge variant="secondary" className="mb-2">
              Ocean Mapping System
            </Badge>
            <h1 className="text-4xl font-bold text-balance">Interactive Marine Data Mapping</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Explore sea routes, ports, and ocean biodiversity in real-time.
            </p>
          </div>
        </div>
      </section>
      {/* Map and Dropdown Side by Side */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 items-stretch">
            {/* Map: slightly more than half */}
            <div className="md:w-7/12 w-full bg-white dark:bg-card rounded-xl shadow-lg min-h-[400px] flex flex-col items-stretch border-2" style={{ borderColor: '#164e63' }}>
              <div className="flex-1 min-h-[350px]">
                <MapComponent layer={layer} selectedId={selectedId} onFeatureSelect={handleFeatureSelect} />
              </div>
            </div>
            {/* Dropdown and info: remaining section */}
            <div className="md:w-4/12 w-full flex flex-col justify-start items-center bg-[#164e63] rounded-xl shadow p-4 min-h-[300px] max-w-sm mx-auto">
              <div className="w-full max-w-xs mb-4">
                <div className="block mb-2 text-base font-semibold text-white">Select Data Layer</div>
                <Select value={layer} onValueChange={v => setLayer(v as LayerType)}>
                  <SelectTrigger className="w-full font-semibold text-base text-foreground border border-border bg-background">
                    <SelectValue className="font-semibold text-base text-foreground" placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="searoutes">Sea Routes</SelectItem>
                    <SelectItem value="ports">Ports</SelectItem>
                    <SelectItem value="biodiversity">Ocean Biodiversity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full max-w-xs mb-4">
                <div className="block mb-2 text-base font-semibold text-white">
                  {layer === "searoutes" && "Select Sea Route"}
                  {layer === "ports" && "Select Port"}
                  {layer === "biodiversity" && "Select Biodiversity Hotspot"}
                </div>
                <Select value={selectedId ?? undefined} onValueChange={setSelectedId}>
                  <SelectTrigger className="w-full font-semibold text-base text-foreground border border-border bg-background">
                    <SelectValue className="font-semibold text-base text-foreground" placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map(opt => (
                      <SelectItem key={opt.id} value={opt.id}>{opt.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full max-w-xs">
                {infoCard}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}