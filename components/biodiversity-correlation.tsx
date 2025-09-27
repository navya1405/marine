import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
// Placeholder for mapping tool (replace with Mapbox/Deck.gl integration)

const BiodiversityCorrelation: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  // Inputs removed, always show plots
  const [abundanceData] = useState([
    { name: "Sardinella", abundance: 120 },
    { name: "Thunnus", abundance: 95 },
    { name: "Lutjanus", abundance: 60 },
    { name: "Anchovy", abundance: 80 },
    { name: "Pomfret", abundance: 70 },
  ]);



  return (
    <Card className="mb-8 animate-fade-in shadow-xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <span role="img" aria-label="map" className="animate-bounce text-green-500">🗺</span>
          Biodiversity Correlation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full flex flex-col md:flex-row gap-8 animate-fade-in">
          <div className="flex-1 flex flex-col gap-6 justify-center">
            <Card className="bg-white/80 border border-green-300 shadow-lg">
              <CardHeader>
                <CardTitle className="text-green-700">Fish Abundance Plot</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={abundanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => [value, `${name} (individuals)`]} />
                      <Bar dataKey="abundance" fill="#059669" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/80 border border-blue-300 shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-700">Environmental Correlation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={abundanceData.map(d => ({ ...d, temp: 20 + Math.random() * 5 }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => [Number(value), `${name} (°C)`]} />
                      <Line type="monotone" dataKey="temp" stroke="#2563eb" strokeWidth={2} dot={true} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </CardContent>
      {/* Animated sample correlation data table for prototype */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-700 mb-2">Sample Biodiversity & Environmental Correlation Data</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-green-200 rounded-lg shadow animate-fade-in">
            <thead className="bg-green-100">
              <tr>
                <th className="p-2 text-left">Site</th>
                <th className="p-2 text-left">Abundance</th>
                <th className="p-2 text-left">Temperature (°C)</th>
                <th className="p-2 text-left">Salinity (ppt)</th>
                <th className="p-2 text-left">Correlation</th>
              </tr>
            </thead>
            <tbody>
              {[{ site: "Site A", abundance: 120, temp: 22.5, salinity: 35.1, correlation: 0.82 },
                { site: "Site B", abundance: 95, temp: 23.1, salinity: 34.8, correlation: 0.76 },
                { site: "Site C", abundance: 140, temp: 21.9, salinity: 35.4, correlation: 0.88 },
                { site: "Site D", abundance: 110, temp: 22.7, salinity: 35.0, correlation: 0.79 }].map((row, idx) => (
                <tr key={idx} className="border-b hover:bg-green-50 transition-colors animate-pulse">
                  <td className="p-2 font-semibold text-green-700">{row.site}</td>
                  <td className="p-2">{row.abundance}</td>
                  <td className="p-2">{row.temp}</td>
                  <td className="p-2">{row.salinity}</td>
                  <td className="p-2 font-bold text-blue-700">{row.correlation}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-2 text-sm text-green-800">
            <span className="font-bold">Tip:</span> Correlation values indicate how abundance relates to environmental factors.
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BiodiversityCorrelation;