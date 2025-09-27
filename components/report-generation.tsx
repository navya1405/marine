"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { FileText, Download, BarChart3, PieChart, TrendingUp, Calendar, Settings } from "lucide-react"

export function ReportGeneration() {
  const [selectedAnalyses, setSelectedAnalyses] = useState<string[]>([]);
  // Removed reportType and customNotes state
  const [availableAnalyses, setAvailableAnalyses] = useState<any[]>([]);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  // Fetch available analyses and reports from backend
  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch("http://localhost:8000/history/").then((res) => res.json()),
      fetch("http://localhost:8000/reports/").then((res) => res.json()),
    ])
      .then(([analyses, reports]) => {
        setAvailableAnalyses(analyses);
        setRecentReports(reports);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch analyses or reports");
        setLoading(false);
      });
  }, []);

  const handleAnalysisToggle = (analysisId: string) => {
    setSelectedAnalyses((prev) =>
      prev.includes(analysisId) ? prev.filter((id) => id !== analysisId) : [...prev, analysisId]
    );
  };

  // Removed generateReport and related logic

  if (loading) {
    return <div className="text-muted-foreground">Loading analyses and reports...</div>;
  }
  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-8">


      {/* Report Templates (optional, can be removed or kept as UI) */}

      {/* Generate Report */}
      <Card>
        <CardHeader>
          <CardTitle>Generate Report</CardTitle>
          <CardDescription>Create your custom marine data analysis report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">
                  {selectedAnalyses.length} analyses selected
              </p>
              <p className="text-sm text-muted-foreground">
                Estimated generation time: 2-5 minutes depending on data complexity
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="bg-transparent">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Generation
              </Button>
                {/* Removed Generate Report button and logic */}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Previously generated analysis reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.isArray(recentReports) && recentReports.length === 0 ? (
              <div className="text-muted-foreground">No reports found.</div>
            ) : (
              Array.isArray(recentReports) &&
              recentReports.map((report: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-sm">{report.name || report.title || report.report_id}</p>
                      <p className="text-xs text-muted-foreground">
                        {report.date || report.created_at} • {report.type || report.report_type} • {report.size || ""}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => window.open(report.download_url || `http://localhost:8000/reports/${report.report_id}`)}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
