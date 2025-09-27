import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

const years = Array.from({ length: 11 }, (_, i) => 2013 + i);
const ports = ["Mumbai", "Chennai", "Kochi", "Visakhapatnam", "Kandla", "Mangalore"];

const randomExport = () => Math.floor(50000 + Math.random() * 250000);
const exportData = years.flatMap((year) =>
  ports.map((port) => ({ year, port, export: randomExport() }))
);

export const ExportTrendsSection: React.FC = () => {
  const [sortBy, setSortBy] = useState<"year" | "export">("year");
  const [filterPort, setFilterPort] = useState<string>("");

  const filteredData = filterPort
    ? exportData.filter((row) => row.port === filterPort)
    : exportData;

  const sortedData = [...filteredData].sort((a, b) =>
    sortBy === "year" ? a.year - b.year : b.export - a.export
  );

  // Prepare graph data: group by port
  const graphData = years.map((year) => {
    const yearObj: any = { year };
    ports.forEach((port) => {
      const found = exportData.find((row) => row.year === year && row.port === port);
      yearObj[port] = found ? found.export : 0;
    });
    return yearObj;
  });

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Export Trends (2013–2023)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-3 items-center">
          <label className="text-sm font-medium">Sort by:</label>
          <select
            className="border rounded px-2 py-1 text-sm"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "year" | "export")}
          >
            <option value="year">Year</option>
            <option value="export">Export Volume</option>
          </select>
          <label className="ml-4 text-sm font-medium">Filter by Port:</label>
          <select
            className="border rounded px-2 py-1 text-sm"
            value={filterPort}
            onChange={(e) => setFilterPort(e.target.value)}
          >
            <option value="">All Ports</option>
            {ports.map((port) => (
              <option key={port} value={port}>{port}</option>
            ))}
          </select>
        </div>
        <div className="w-full h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={graphData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip formatter={(value: number, name: string, props: any) => `${props.payload.year}: ${value.toLocaleString()} tonnes`} />
              <Legend />
              {ports.map((port, idx) => (
                <Line key={port} type="monotone" dataKey={port} stroke={["#2563eb", "#d97706", "#3b82f6", "#6b7280", "#f59e0b", "#059669"][idx]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border rounded-lg text-sm">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-2 text-left">Year</th>
                <th className="p-2 text-left">Port Name</th>
                <th className="p-2 text-left">Total Fish Export (tonnes)</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.slice(0, 6).map((row, idx) => (
                <tr key={idx} className="border-b">
                  <td className="p-2">{row.year}</td>
                  <td className="p-2">{row.port}</td>
                  <td className="p-2">{row.export.toLocaleString("en-US")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExportTrendsSection;