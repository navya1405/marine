import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Gauge } from "lucide-react";

interface Metric {
  name: string;
  value: number;
  color: string;
}

interface OceanHealthScorecardProps {
  score: number;
  metrics: Metric[];
}

export const OceanHealthScorecard: React.FC<OceanHealthScorecardProps> = ({ score, metrics }) => {
  return (
    <Card className="mb-8 shadow-lg border-2 border-primary/40 bg-gradient-to-r from-blue-100 to-blue-50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-3 text-2xl">
          <Gauge className="h-8 w-8 text-primary animate-pulse" />
          Ocean Health Index
        </CardTitle>
        <span className="text-4xl font-bold text-primary drop-shadow-lg">{score}</span>
      </CardHeader>
      <CardContent>
        <div className="flex gap-6 justify-center">
          {metrics.map((metric) => (
            <div key={metric.name} className="flex flex-col items-center">
              <svg width="70" height="70" viewBox="0 0 70 70">
                <circle cx="35" cy="35" r="30" stroke="#e0e7ff" strokeWidth="8" fill="none" />
                <circle
                  cx="35"
                  cy="35"
                  r="30"
                  stroke={metric.color}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 30}
                  strokeDashoffset={2 * Math.PI * 30 * (1 - metric.value / 100)}
                  style={{ transition: "stroke-dashoffset 1s" }}
                />
                <text x="35" y="40" textAnchor="middle" fontSize="18" fill={metric.color} fontWeight="bold">
                  {metric.value}
                </text>
              </svg>
              <span className="mt-2 text-sm font-semibold text-muted-foreground">{metric.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default OceanHealthScorecard;