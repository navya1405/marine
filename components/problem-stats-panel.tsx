import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { AlertTriangle, Fish, Database, Users } from "lucide-react";

interface Stat {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}

interface ProblemStatsPanelProps {
  stats: Stat[];
}

export const ProblemStatsPanel: React.FC<ProblemStatsPanelProps> = ({ stats }) => (
  <Card className="mb-8 shadow-lg border-2 border-red-300 bg-gradient-to-r from-red-50 to-yellow-50">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-lg">
        <AlertTriangle className="h-6 w-6 text-red-500 animate-pulse" />
        Problem Statement Stats
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-lg bg-white/70 shadow">
            <div className={`mb-2 text-${stat.color}`}>{stat.icon}</div>
            <span className="text-xl font-bold">{stat.value}</span>
            <span className="text-sm text-muted-foreground mt-1">{stat.label}</span>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default ProblemStatsPanel;