// eDNA matcher
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Table } from "./ui/table";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./ui/accordion";
import { useToast } from "@/hooks/use-toast";

interface MatchResult {
  sequenceId: string;
  species: string;
  confidence: number;
  taxonomy: string[];
}

const EDNAMatcher: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  // Otolith sample data for prototype
  const [otolithResults] = useState([
    { id: "OTO001", species: "Lutjanus campechanus", age: 3, length: 42, weight: 1.2 },
    { id: "OTO002", species: "Sardinella longiceps", age: 2, length: 28, weight: 0.7 },
    { id: "OTO003", species: "Thunnus albacares", age: 4, length: 55, weight: 2.1 },
  ]);
  const [input, setInput] = useState("");
  const [results, setResults] = useState<MatchResult[]>([]);
  const { toast } = useToast();
  const [showCard, setShowCard] = useState(false);

  const handleUpload = async () => {
    setShowCard(true);
    setTimeout(() => {
      setResults([
        {
          sequenceId: "SEQ001",
          species: "Sardinella longiceps",
          confidence: 98.7,
          taxonomy: ["Animalia", "Chordata", "Actinopterygii", "Clupeiformes", "Clupeidae", "Sardinella", "longiceps"],
        },
        {
          sequenceId: "SEQ002",
          species: "Thunnus albacares",
          confidence: 95.2,
          taxonomy: ["Animalia", "Chordata", "Actinopterygii", "Perciformes", "Scombridae", "Thunnus", "albacares"],
        },
        {
          sequenceId: "SEQ003",
          species: "Lutjanus campechanus",
          confidence: 92.4,
          taxonomy: ["Animalia", "Chordata", "Actinopterygii", "Perciformes", "Lutjanidae", "Lutjanus", "campechanus"],
        },
      ]);
      toast({ title: "✅ Data uploading successful", description: "eDNA file processed and matched!" });
      if (onSuccess) onSuccess();
    }, 1200);
  };

  return (
    <Card className="mb-8 animate-fade-in shadow-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <span role="img" aria-label="dna" className="animate-spin text-blue-500">🧬</span>
          eDNA Matcher
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <Input
            placeholder="Paste eDNA details or upload file (CSV/FASTA/XLSX)"
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1"
          />
          <Button onClick={handleUpload} className="min-w-[120px] bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold shadow-lg hover:scale-105 transition-transform">Upload/Match</Button>
        </div>
        {showCard && (
          <>
            <div className="mb-6 p-4 rounded-xl bg-blue-100/60 border border-blue-300 shadow-lg animate-fade-in">
              <h3 className="text-xl font-bold mb-2 text-blue-900">Barcode Match Results</h3>
              <Table className="mb-4">
                <thead className="bg-blue-200">
                  <tr>
                    <th className="p-2 text-left">Sequence ID</th>
                    <th className="p-2 text-left">Matched Species</th>
                    <th className="p-2 text-left">Confidence %</th>
                    <th className="p-2 text-left">Taxonomic Hierarchy</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-blue-50 transition-colors">
                      <td className="p-2 font-mono font-semibold text-blue-700">{row.sequenceId}</td>
                      <td className="p-2 font-semibold text-green-700">{row.species}</td>
                      <td className="p-2 text-blue-900">{row.confidence.toFixed(1)}</td>
                      <td className="p-2">
                        <Accordion type="single" collapsible>
                          <AccordionItem value={`tax-${idx}`}>
                            <AccordionTrigger className="text-xs text-blue-700">View Taxonomy</AccordionTrigger>
                            <AccordionContent>
                              <ul className="ml-4 list-disc text-xs text-blue-900">
                                {row.taxonomy.map((tax, i) => (
                                  <li key={i}>{tax}</li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <div className="mt-4 text-sm text-blue-800">
                <span className="font-bold">Tip:</span> Click "View Taxonomy" to expand the full taxonomic tree for each match.
              </div>
            </div>
            {/* Otolith Analysis Card */}
            <div className="mb-6 p-4 rounded-xl bg-green-100/60 border border-green-300 shadow-lg animate-fade-in">
              <h3 className="text-xl font-bold mb-2 text-green-900">Otolith Analysis Results</h3>
              <Table className="mb-4">
                <thead className="bg-green-200">
                  <tr>
                    <th className="p-2 text-left">Otolith ID</th>
                    <th className="p-2 text-left">Species</th>
                    <th className="p-2 text-left">Age (years)</th>
                    <th className="p-2 text-left">Length (cm)</th>
                    <th className="p-2 text-left">Weight (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {otolithResults.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-green-50 transition-colors">
                      <td className="p-2 font-mono font-semibold text-green-700">{row.id}</td>
                      <td className="p-2 font-semibold text-blue-700">{row.species}</td>
                      <td className="p-2">{row.age}</td>
                      <td className="p-2">{row.length}</td>
                      <td className="p-2">{row.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <div className="mt-4 text-sm text-green-800">
                <span className="font-bold">Tip:</span> Otolith analysis helps estimate fish age and growth for population studies.
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default EDNAMatcher;