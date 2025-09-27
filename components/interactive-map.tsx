
"use client"
import React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

import {
  Layers,
  Navigation,
  Satellite,
  Waves,
  Ship,
  Anchor,
  Thermometer,
  Wind,
  Activity,
  Settings,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  Download,
  Share,
  MapPin
} from "lucide-react"

interface MapLayer {
  id: string
  name: string
  description: string
  enabled: boolean
  opacity: number
  icon: React.ReactNode
}

  export function InteractiveMap() {
    const [mapLayers, setMapLayers] = useState<MapLayer[]>([
      {
        id: "satellite",
        name: "Satellite Imagery",
        description: "High-resolution satellite data",
        enabled: true,
        opacity: 100,
        icon: <Satellite className="h-4 w-4" />,
      },
      {
        id: "sea-routes",
        name: "Sea Routes",
        description: "Major shipping lanes and corridors",
        enabled: true,
        opacity: 80,
        icon: <Ship className="h-4 w-4" />,
      },
      {
        id: "trading-routes",
        name: "Trading Routes",
        description: "Commercial trading patterns",
        enabled: false,
        opacity: 70,
        icon: <Navigation className="h-4 w-4" />,
      },
      {
        id: "ports",
        name: "Ports & Harbors",
        description: "Major ports and harbor facilities",
        enabled: true,
        opacity: 90,
        icon: <Anchor className="h-4 w-4" />,
      },
      {
        id: "temperature",
        name: "Sea Surface Temperature",
        description: "Ocean temperature data",
        enabled: false,
        opacity: 60,
        icon: <Thermometer className="h-4 w-4" />,
      },
      {
        id: "currents",
        name: "Ocean Currents",
        description: "Current patterns and flow",
        enabled: false,
        opacity: 70,
        icon: <Waves className="h-4 w-4" />,
      },
      {
        id: "wind",
        name: "Wind Patterns",
        description: "Surface wind data",
        enabled: false,
        opacity: 50,
        icon: <Wind className="h-4 w-4" />,
      },
      {
        id: "bathymetry",
        name: "Bathymetry",
        description: "Ocean depth contours",
        enabled: false,
        opacity: 40,
        icon: <Activity className="h-4 w-4" />,
      },
    ])

    // GeoJSON state
    const [portsData, setPortsData] = useState<any[]>([])
    const [routesData, setRoutesData] = useState<any[]>([])
    const [biodiversityData, setBiodiversityData] = useState<any[]>([])

    // Fetch GeoJSON on mount
    useEffect(() => {

      fetch("/ports.geojson").then(r => r.json()).then(d => setPortsData(d.features || []))
      fetch("/sea-routes.geojson").then(r => r.json()).then(d => setRoutesData(d.features || []))
      fetch("/biodiversity.geojson").then(r => r.json()).then(d => setBiodiversityData(d.features || []))
    }, [])

  // Selected location state
  const [selectedLocation, setSelectedLocation] = useState<{
    name: string
    coordinates: string
    type: string
    details: Record<string, string>
  } | null>(null)

  const toggleLayer = (layerId: string) => {
    setMapLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, enabled: !layer.enabled } : layer)))
  }

  const updateLayerOpacity = (layerId: string, value: number[]) => {
    setMapLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, opacity: value[0] } : layer)))
  }

  // Simulate clicking on map locations
  const handleLocationClick = (location: string) => {
    const locationData = {
      "Mumbai Port": {
        name: "Mumbai Port",
        coordinates: "18.9220° N, 72.8347° E",
        type: "Major Port",
        details: {
          "Annual Throughput": "68.4 MT",
          "Container Traffic": "5.1M TEU",
          "Berth Occupancy": "85%",
          "Water Depth": "10-14 meters",
        },
      },
      "Arabian Sea": {
        name: "Arabian Sea",
        coordinates: "15.0000° N, 65.0000° E",
        type: "Ocean Region",
        details: {
          "Average Depth": "2,734 meters",
          "Surface Temperature": "26-28°C",
          Salinity: "36.5 PSU",
          "Primary Current": "Southwest Monsoon Current",
        },
      },
      "Shipping Lane AS-01": {
        name: "Shipping Lane AS-01",
        coordinates: "16.5000° N, 68.0000° E",
        type: "Shipping Route",
        details: {
          "Daily Traffic": "45-60 vessels",
          "Primary Cargo": "Containers, Oil",
          "Average Speed": "12-15 knots",
          "Route Length": "1,247 nautical miles",
        },
      },
    }

    setSelectedLocation(locationData[location as keyof typeof locationData] || null)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Controls */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                Map Layers
              </CardTitle>
              <CardDescription>Toggle and configure map overlays</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mapLayers.map((layer) => (
                <div key={layer.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {layer.icon}
                      <Label htmlFor={layer.id} className="text-sm font-medium">
                        {layer.name}
                      </Label>
                    </div>
                    <Switch id={layer.id} checked={layer.enabled} onCheckedChange={() => toggleLayer(layer.id)} />
                  </div>
                  {layer.enabled && (
                    <div className="ml-6 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Opacity</span>
                        <span>{layer.opacity}%</span>
                      </div>
                      <Slider
                        value={[layer.opacity]}
                        onValueChange={(value: number[]) => updateLayerOpacity(layer.id, value)}
                        max={100}
                        step={10}
                        className="w-full"
                      />
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground ml-6">{layer.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                Map Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button size="sm" variant="outline" className="bg-transparent">
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent">
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent">
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2">
                <Button size="sm" variant="outline" className="w-full bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Export Map
                </Button>
                <Button size="sm" variant="outline" className="w-full bg-transparent">
                  <Share className="mr-2 h-4 w-4" />
                  Share View
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Map Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full">
              {/* Simulated Map Interface */}
              <div className="relative h-full bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg overflow-hidden">
                {/* Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 to-blue-400/30">
                  {/* Simulated Ocean Areas */}
                  <div className="absolute top-20 left-20 w-32 h-24 bg-blue-300/40 rounded-full blur-sm"></div>
                  <div className="absolute top-40 right-32 w-40 h-32 bg-blue-400/30 rounded-full blur-sm"></div>
                  <div className="absolute bottom-32 left-40 w-36 h-28 bg-blue-300/50 rounded-full blur-sm"></div>

                  {/* Simulated Land Masses */}
                  <div className="absolute top-10 left-10 w-24 h-20 bg-green-200/60 rounded-lg"></div>
                  <div className="absolute bottom-20 right-20 w-28 h-24 bg-green-200/60 rounded-lg"></div>
                  <div className="absolute top-32 right-10 w-20 h-16 bg-green-200/60 rounded-lg"></div>
                </div>

                {/* Interactive Elements */}
                <div className="absolute inset-0">
                  {/* Port Markers from GeoJSON */}
                  {mapLayers.find((l) => l.id === "ports")?.enabled && portsData.map((feature, i) => {
                    // Simple projection: map lon/lat to % for demo (replace with real projection for real map)
                    const [lon, lat] = feature.geometry.coordinates
                    const left = `${10 + (lon - 68) * 6}%` // crude fit for India region
                    const top = `${80 - (lat - 6) * 5}%`
                    return (
                      <button
                        key={feature.properties.name}
                        style={{ left, top, position: "absolute" }}
                        className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-transform z-10"
                        title={feature.properties.name}
                        onClick={() => handleLocationClick(feature.properties.name)}
                      >
                        <Anchor className="h-3 w-3" />
                      </button>
                    )
                  })}

                  {/* Ocean Region Markers */}
                  <button
                    className="absolute top-48 left-48 flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
                    onClick={() => handleLocationClick("Arabian Sea")}
                  >
                    <Waves className="h-4 w-4" />
                  </button>

                {/* Sea Routes from GeoJSON */}
                {mapLayers.find((l) => l.id === "sea-routes")?.enabled && routesData.map((feature, i) => {
                  const coords: [number, number][] = feature.geometry.coordinates
                  // crude projection for demo: map lon/lat to %
                  const points = coords.map(([lon, lat]: [number, number]) => {
                    const left = `${10 + (lon - 68) * 6}%`
                    const top = `${80 - (lat - 6) * 5}%`
                    return `${left} ${top}`
                  })
                  // SVG polyline overlay
                  return (
                    <svg key={i} className="absolute inset-0 pointer-events-none z-0" style={{ width: "100%", height: "100%" }}>
                      <polyline
                        points={points.map((pt: string) => pt.replace("%", "").replace("%", "")).join(",")}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        opacity={0.7}
                      />
                    </svg>
                  )
                })}
                {/* Biodiversity Markers from GeoJSON */}
                {mapLayers.find((l) => l.id === "currents")?.enabled && biodiversityData.map((feature, i) => {
                  const [lon, lat] = feature.geometry.coordinates
                  const left = `${10 + (lon - 68) * 6}%`
                  const top = `${80 - (lat - 6) * 5}%`
                  return (
                    <button
                      key={feature.properties.name}
                      style={{ left, top, position: "absolute" }}
                      className="flex items-center justify-center w-5 h-5 bg-green-600 text-white rounded-full shadow hover:scale-110 transition-transform z-10"
                      title={feature.properties.name}
                    >
                      <Waves className="h-3 w-3" />
                    </button>
                  )
                })}

                  {/* Temperature Overlay (when enabled) */}
                  {mapLayers.find((l) => l.id === "temperature")?.enabled && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-green-400/20 to-red-400/20 pointer-events-none"></div>
                  )}

                  {/* Current Arrows (when enabled) */}
                  {mapLayers.find((l) => l.id === "currents")?.enabled && (
                    <>
                      <div className="absolute top-32 left-48 text-blue-600">→</div>
                      <div className="absolute top-56 left-64 text-blue-600">↗</div>
                      <div className="absolute bottom-48 left-32 text-blue-600">↑</div>
                    </>
                  )}
                </div>

                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <h4 className="font-medium text-sm mb-2">Legend</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span>Major Ports</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-orange-400"></div>
                      <span>Shipping Routes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Ocean Regions</span>
                    </div>
                  </div>
                </div>

                {/* Coordinates Display */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                  <div className="text-xs font-mono">
                    <div>Lat: 18.9220° N</div>
                    <div>Lon: 72.8347° E</div>
                    <div>Zoom: 8</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Location Details Panel */}
      {selectedLocation && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              {selectedLocation.name}
            </CardTitle>
            <CardDescription>
              {selectedLocation.coordinates} • {selectedLocation.type}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(selectedLocation.details).map(([key, value]) => (
                <div key={key} className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium">{key}</p>
                  <p className="text-lg font-bold text-primary">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Access Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="weather">Weather Data</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Analysis</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Vessels</p>
                    <p className="text-2xl font-bold">1,247</p>
                  </div>
                  <Ship className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Major Ports</p>
                    <p className="text-2xl font-bold">47</p>
                  </div>
                  <Anchor className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Shipping Routes</p>
                    <p className="text-2xl font-bold">156</p>
                  </div>
                  <Navigation className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="weather" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5 text-primary" />
                  Sea Surface Temperature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Arabian Sea</span>
                    <Badge>26-28°C</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Bay of Bengal</span>
                    <Badge>28-30°C</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Andaman Sea</span>
                    <Badge>29-31°C</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="h-5 w-5 text-primary" />
                  Wind Conditions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Southwest Monsoon</span>
                    <Badge>15-25 knots</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Northeast Monsoon</span>
                    <Badge>10-20 knots</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Trade Winds</span>
                    <Badge>8-15 knots</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Traffic Analysis</CardTitle>
              <CardDescription>Current shipping activity and congestion levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-medium">High Traffic Routes</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Mumbai - Dubai</span>
                      <Badge variant="destructive">High</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Chennai - Singapore</span>
                      <Badge variant="destructive">High</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Kochi - Colombo</span>
                      <Badge variant="secondary">Medium</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium">Port Congestion</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Mumbai Port</span>
                      <Badge variant="secondary">Medium</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Chennai Port</span>
                      <Badge>Low</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Kochi Port</span>
                      <Badge>Low</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Marine Protected Areas</CardTitle>
                <CardDescription>Conservation zones and restricted areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Gulf of Mannar</span>
                    <Badge variant="outline">Protected</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Sundarbans</span>
                    <Badge variant="outline">Protected</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Lakshadweep</span>
                    <Badge variant="outline">Protected</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fishing Zones</CardTitle>
                <CardDescription>Commercial fishing areas and restrictions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">EEZ Zone A</span>
                    <Badge>Open</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">EEZ Zone B</span>
                    <Badge variant="secondary">Restricted</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Coastal Waters</span>
                    <Badge>Regulated</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
