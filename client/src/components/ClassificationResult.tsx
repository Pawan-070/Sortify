import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trash2, Droplet, Recycle } from "lucide-react";

export type WasteCategory = "dry" | "wet" | "recyclable";

interface ClassificationResultProps {
  category: WasteCategory;
  itemName: string;
  confidence: number;
  description: string;
}

const categoryConfig = {
  dry: {
    label: "Dry Waste",
    color: "bg-[hsl(35,85%,55%)] text-white",
    icon: Trash2,
  },
  wet: {
    label: "Wet Waste",
    color: "bg-[hsl(25,85%,50%)] text-white",
    icon: Droplet,
  },
  recyclable: {
    label: "Recyclable",
    color: "bg-[hsl(210,80%,55%)] text-white",
    icon: Recycle,
  },
};

export default function ClassificationResult({
  category,
  itemName,
  confidence,
  description,
}: ClassificationResultProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <Card className="p-6" data-testid={`card-result-${category}`}>
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-full ${config.color}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <Badge className={`${config.color} mb-2`} data-testid="badge-category">
              {config.label}
            </Badge>
            <h3 className="text-2xl font-display font-semibold mb-1" data-testid="text-item-name">
              {itemName}
            </h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Confidence</span>
            <span className="font-medium" data-testid="text-confidence">
              {Math.round(confidence * 100)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className={`h-full ${config.color} transition-all duration-500`}
              style={{ width: `${confidence * 100}%` }}
              data-testid="progress-confidence"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
