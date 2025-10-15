import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Trash2, Droplet, Recycle } from "lucide-react";
import { WasteCategory } from "./ClassificationResult";

interface HistoryCardProps {
  id: string;
  category: WasteCategory;
  itemName: string;
  imageUrl: string;
  timestamp: Date;
}

const categoryConfig = {
  dry: {
    label: "Dry",
    color: "bg-[hsl(35,85%,55%)] text-white",
    icon: Trash2,
  },
  wet: {
    label: "Wet",
    color: "bg-[hsl(25,85%,50%)] text-white",
    icon: Droplet,
  },
  recyclable: {
    label: "Recyclable",
    color: "bg-[hsl(210,80%,55%)] text-white",
    icon: Recycle,
  },
};

export default function HistoryCard({
  id,
  category,
  itemName,
  imageUrl,
  timestamp,
}: HistoryCardProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <Card className="p-4 hover-elevate" data-testid={`card-history-${id}`}>
      <div className="flex gap-3">
        <img
          src={imageUrl}
          alt={itemName}
          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
          data-testid={`img-history-${id}`}
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium truncate mb-1" data-testid={`text-name-${id}`}>
            {itemName}
          </h4>
          <Badge className={`${config.color} text-xs mb-2`}>
            <Icon className="w-3 h-3 mr-1" />
            {config.label}
          </Badge>
          <p className="text-xs text-muted-foreground" data-testid={`text-timestamp-${id}`}>
            {timeAgo(timestamp)}
          </p>
        </div>
      </div>
    </Card>
  );
}
