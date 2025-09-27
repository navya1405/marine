import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Checkbox } from "./ui/checkbox";

const portsData = [
  { name: "Mumbai", location: "Maharashtra", fish: ["Tuna", "Sardine", "Mackerel"], export: 220000 },
  { name: "Chennai", location: "Tamil Nadu", fish: ["Sardine", "Pomfret", "Mackerel"], export: 180000 },
  { name: "Kochi", location: "Kerala", fish: ["Anchovy", "Mackerel", "Shrimp"], export: 95000 },
  { name: "Visakhapatnam", location: "Andhra Pradesh", fish: ["Tuna", "Shrimp", "Mackerel"], export: 120000 },
  { name: "Kandla", location: "Gujarat", fish: ["Pomfret", "Sardine", "Anchovy"], export: 75000 },
  { name: "Mangalore", location: "Karnataka", fish: ["Mackerel", "Shrimp", "Tuna"], export: 105000 },
];

export const PortsComparisonSection: React.FC = () => {
  const [selectedPorts, setSelectedPorts] = useState<string[]>(["Mumbai", "Chennai"]);

  const handlePortToggle = (port: string) => {
    setSelectedPorts((prev) =>
      prev.includes(port) ? prev.filter((p) => p !== port) : [...prev, port]
    );
  };

  const filteredPorts = portsData.filter((port) => selectedPorts.includes(port.name));

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Compare Ports</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-3">
          {portsData.map((port) => (
            <label key={port.name} className="flex items-center gap-2">
              <Checkbox
                checked={selectedPorts.includes(port.name)}
                onCheckedChange={() => handlePortToggle(port.name)}
              />
              <span className="text-sm font-medium">{port.name}</span>
            </label>
          ))}
        </div>
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full border rounded-lg text-sm">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-2 text-left">Port Name</th>
                <th className="p-2 text-left">Location</th>
                <th className="p-2 text-left">Types of Fish Produced</th>
                <th className="p-2 text-left">Avg. Annual Export (tonnes)</th>
              </tr>
            </thead>
            <tbody>
              {filteredPorts.map((port) => (
                <tr key={port.name} className="border-b">
                  <td className="p-2 font-semibold">{port.name}</td>
                  <td className="p-2">{port.location}</td>
                  <td className="p-2">{port.fish.join(", ")}</td>
                  <td className="p-2">{port.export.toLocaleString("en-US")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filteredPorts}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `${value.toLocaleString()} tonnes`} />
              <Bar dataKey="export" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default PortsComparisonSection;