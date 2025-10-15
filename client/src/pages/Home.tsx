import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import CameraScanner from "@/components/CameraScanner";
import ClassificationResult from "@/components/ClassificationResult";
import EducationalPanel from "@/components/EducationalPanel";
import HistoryCard from "@/components/HistoryCard";
import StatsCard from "@/components/StatsCard";
import Header from "@/components/Header";
import { Scan, Recycle, TrendingUp } from "lucide-react";
import { WasteCategory } from "@/components/ClassificationResult";
import { useToast } from "@/hooks/use-toast";

interface ScanResult {
  id: string;
  category: WasteCategory;
  itemName: string;
  confidence: number;
  description: string;
  imageUrl: string;
  timestamp: string | Date;
}

export default function Home() {
  const [currentResult, setCurrentResult] = useState<ScanResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const { data: scanHistory = [] } = useQuery<ScanResult[]>({
    queryKey: ["/api/scans"],
  });

  const handleCapture = async (imageData: string) => {
    setIsAnalyzing(true);
    setCurrentResult(null);

    try {
      const response = await apiRequest("POST", "/api/classify-waste", { imageData });
      const result = await response.json() as ScanResult;
      
      setCurrentResult(result);
      queryClient.invalidateQueries({ queryKey: ["/api/scans"] });
      
      toast({
        title: "Classification Complete",
        description: `Identified as ${result.itemName}`,
      });
    } catch (error) {
      console.error("Classification failed:", error);
      toast({
        title: "Classification Failed",
        description: "Unable to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const totalScans = scanHistory.length;
  const recycledItems = scanHistory.filter((s) => s.category === "recyclable").length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">
              Smart Waste Segregation
            </h2>
            <p className="text-muted-foreground">
              Scan any waste item to learn how to dispose of it properly
            </p>
          </div>

          <CameraScanner onCapture={handleCapture} />

          {isAnalyzing && (
            <div className="text-center py-8">
              <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-muted-foreground">Analyzing waste item...</p>
            </div>
          )}

          {currentResult && !isAnalyzing && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ClassificationResult
                category={currentResult.category}
                itemName={currentResult.itemName}
                confidence={currentResult.confidence}
                description={currentResult.description}
              />
              <EducationalPanel category={currentResult.category} />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatsCard
              title="Total Scans"
              value={totalScans}
              description="Items classified"
              icon={Scan}
            />
            <StatsCard
              title="Items Recycled"
              value={recycledItems}
              description="Environmental impact"
              icon={Recycle}
            />
            <StatsCard
              title="CO2 Saved"
              value="2.4kg"
              description="This month"
              icon={TrendingUp}
            />
          </div>

          {scanHistory.length > 0 && (
            <div>
              <h3 className="text-xl font-display font-semibold mb-4">Recent Scans</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {scanHistory.slice(0, 6).map((scan) => (
                  <HistoryCard
                    key={scan.id}
                    id={scan.id}
                    category={scan.category}
                    itemName={scan.itemName}
                    imageUrl={scan.imageUrl}
                    timestamp={new Date(scan.timestamp)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
