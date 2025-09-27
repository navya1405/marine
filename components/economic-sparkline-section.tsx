import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { DollarSign } from "lucide-react";

interface SparklineData {
  name: string;
  data: { x: number; y: number }[];
  color: string;
}

interface EconomicSparklineSectionProps {
  sparklines: SparklineData[];
}

export const EconomicSparklineSection: React.FC<EconomicSparklineSectionProps> = ({ sparklines }) => (
  <Card className="mb-8 shadow-lg border-2 border-yellow-300 bg-gradient-to-r from-yellow-50 to-blue-50">
    <CardHeader className="flex flex-row items-center gap-3">
      <DollarSign className="h-7 w-7 text-yellow-500 animate-pulse" />
      <CardTitle>Economic Trends</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sparklines.map((spark, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="font-semibold mb-2 text-muted-foreground">{spark.name}</span>
            <ResponsiveContainer width="100%" height={60}>
              <LineChart data={spark.data}>
                <Line type="monotone" dataKey="y" stroke={spark.color} strokeWidth={2} dot={false} isAnimationActive={true} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default EconomicSparklineSection;