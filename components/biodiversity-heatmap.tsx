import React from "react";
import dynamic from "next/dynamic";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Flame } from "lucide-react";

const MapLibreMap = dynamic(() => import("./maplibre-map"), { ssr: false });

interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
}

interface BiodiversityHeatmapProps {
  points: HeatmapPoint[];
}

export const BiodiversityHeatmap: React.FC<BiodiversityHeatmapProps> = ({ points }) => {
  return (
    <Card className="mb-8 shadow-lg border-2 border-orange-300 bg-gradient-to-r from-orange-50 to-yellow-50">
      <CardHeader className="flex flex-row items-center gap-3">
        <Flame className="h-7 w-7 text-orange-500 animate-glow" />
        <CardTitle>Biodiversity Hotspots</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[350px] rounded-lg overflow-hidden">
          <MapLibreMap heatmapPoints={points} />
        </div>
      </CardContent>
    </Card>
  );
};

export default BiodiversityHeatmap;