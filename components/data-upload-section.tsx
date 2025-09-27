/**
 * AnalysisUpload - Modern, accessible file upload component for Analysis section
 * Features: drag-and-drop, animated feedback, file preview, error handling
 */
'use client';
import React, { useRef, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UploadCloud, XCircle } from 'lucide-react';
import { toast } from 'sonner';

interface AnalysisUploadProps {
  onUpload?: (file: File) => void;
}

export const AnalysisUpload: React.FC<AnalysisUploadProps> = ({ onUpload }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setError(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] || null;
    setFile(dropped);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('No file selected');
      setConfirmation(null);
      return;
    }
    setLoading(true);
    setError(null);
    setConfirmation(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('analysis_type', 'edna');
      const res = await fetch('http://localhost:8000/upload/', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.message) {
        throw new Error(data.error || 'Upload failed');
      }
      toast.success(data.message);
      setConfirmation(data.message);
      onUpload?.(file);
      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Upload error');
      setConfirmation(null);
      toast.error(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-8 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UploadCloud className="h-6 w-6 text-primary" />
          Upload Data for Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className="border-2 border-dashed border-primary rounded-lg p-6 flex flex-col items-center justify-center transition hover:bg-primary/5 cursor-pointer"
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          tabIndex={0}
          aria-label="File upload dropzone"
        >
          {!file ? (
            <>
              <UploadCloud className="h-12 w-12 text-primary mb-2 animate-bounce" />
              <p className="text-muted-foreground mb-2">Drag & drop or click to select a file</p>
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
                aria-label="Upload file"
              />
            </>
          ) : (
            <div className="w-full flex flex-col items-center gap-2">
              <Badge className="px-4 py-2 text-sm font-medium">
                {file.name} ({Math.round(file.size / 1024)} KB)
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => setFile(null)}>
                <XCircle className="h-4 w-4 mr-1" /> Remove
              </Button>
            </div>
          )}
        </div>
  {error && <p className="text-destructive mt-2 text-sm">{error}</p>}
  {confirmation && <p className="text-green-700 mt-2 text-sm">{confirmation}</p>}
        <Button
          className="w-full mt-4"
          disabled={!file || loading}
          onClick={handleUpload}
        >
          {loading ? 'Uploading...' : 'Upload'}
        </Button>
      </CardContent>
    </Card>
  );
};