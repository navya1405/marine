import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { CalendarDays, TrendingUp } from "lucide-react";
import { Slider } from "./ui/slider";

import PropTypes from "prop-types";

export const PredictiveInsightsWidget = ({ forecasts }) => {
PredictiveInsightsWidget.propTypes = {
  forecasts: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
    })
  ).isRequired,
};
  const [selectedDay, setSelectedDay] = useState(0);
  const forecast = forecasts[selectedDay];

  return (
    <Card className="mb-8 shadow-lg border-2 border-green-300 bg-gradient-to-r from-green-50 to-blue-50">
      <CardHeader className="flex flex-row items-center gap-3">
        <TrendingUp className="h-7 w-7 text-green-500 animate-pulse" />
        <CardTitle>Predictive Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <span className="font-semibold">{forecast.day}</span>
          </div>
          <span className="text-3xl font-bold text-green-600">{forecast.value}</span>
          <Slider
            min={0}
            max={forecasts.length - 1}
            value={[selectedDay]}
            onValueChange={([v]) => setSelectedDay(v)}
            step={1}
            className="w-2/3"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictiveInsightsWidget;