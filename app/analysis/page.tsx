"use client";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import type React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnalysisUpload } from "@/components/data-upload-section";
import EDNAMatcher from "@/components/edna-matcher";
import BiodiversityCorrelation from "@/components/biodiversity-correlation";

export default function AnalysisPage() {
  // eDNA matcher state
  const [barcode, setBarcode] = useState("");
  const [species, setSpecies] = useState("");
  const [taxonomy, setTaxonomy] = useState<Record<string, string> | null>(null);
  const [ednaLoading, setEdnaLoading] = useState(false);
  const [ednaError, setEdnaError] = useState("");

  // Biodiversity state
  const [temperature, setTemperature] = useState(24);
  const [salinity, setSalinity] = useState(35);
  const [nutrient, setNutrient] = useState(5);
  const [biodivResult, setBiodivResult] = useState<{
    richness: number;
    evenness: number;
    params: { temperature: number; salinity: number; nutrient: number }
  } | null>(null);
  const [biodivLoading, setBiodivLoading] = useState(false);

  // eDNA matcher handler
  const handleEdnaSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
    setEdnaLoading(true);
    setEdnaError("");
    setTaxonomy(null);
    try {
      const res = await fetch("/api/edna/taxonomy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ barcode, species }),
      });
      const data = await res.json();
      if (data.success) setTaxonomy(data.taxonomy);
      else setEdnaError(data.error || "No taxonomy found.");
    } catch (err) {
      setEdnaError("Error connecting to backend.");
    }
    setEdnaLoading(false);
  };

  // Biodiversity handler
  const handleBiodivSubmit = async (e: React.FormEvent) => {
  (e as React.FormEvent).preventDefault();
    setBiodivLoading(true);
    setBiodivResult(null);
    try {
      const res = await fetch("/api/biodiversity/correlate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ temperature, salinity, nutrient }),
      });
      const data = await res.json();
      if (data.success) setBiodivResult(data.chart);
    } catch (err) {
      // ...error handling...
    }
    setBiodivLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Page Header - Match Market Style */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <Badge variant="secondary" className="mb-2">Analysis</Badge>
            <h1 className="text-4xl font-bold text-balance">Marine Data Analysis</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Upload, analyze, and track marine datasets with advanced tools and persistent history for research and decision-making.
            </p>
          </div>
        </div>
      </section>
      {/* Main Content - Match Market Style */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="mb-8 mt-8">
              <CardHeader>
                <CardTitle>Analysis Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="upload" className="space-y-8">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="upload">Upload Data</TabsTrigger>
                    <TabsTrigger value="edna">eDNA Matcher</TabsTrigger>
                    <TabsTrigger value="biodiv">Biodiversity Correlation</TabsTrigger>
                  </TabsList>
                  <TabsContent value="upload">
                    <AnalysisUpload />
                  </TabsContent>
                  <TabsContent value="edna">
                    <EDNAMatcher />
                  </TabsContent>
                  <TabsContent value="biodiv">
                    <BiodiversityCorrelation />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}