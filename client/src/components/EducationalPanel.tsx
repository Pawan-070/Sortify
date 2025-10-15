import { Card } from "@/components/ui/card";
import { Lightbulb, CheckCircle2 } from "lucide-react";
import { WasteCategory } from "./ClassificationResult";

interface EducationalPanelProps {
  category: WasteCategory;
}

const educationalContent = {
  dry: {
    title: "Dry Waste Disposal",
    description: "Items that don't decompose and can't be recycled easily.",
    instructions: [
      "Dispose in designated dry waste bins (usually marked in green)",
      "Keep dry and free from food contamination",
      "Common items: plastic wrappers, covers, tetra packs",
      "These items typically go to landfills or waste-to-energy plants",
    ],
  },
  wet: {
    title: "Wet Waste Composting",
    description: "Organic biodegradable waste that can be composted.",
    instructions: [
      "Dispose in wet waste bins (usually marked in green or brown)",
      "Ideal for home composting to create nutrient-rich soil",
      "Separate from packaging and non-organic materials",
      "Turns into compost in 45-60 days when properly managed",
    ],
  },
  recyclable: {
    title: "Recycling Guidelines",
    description: "Materials that can be processed and reused.",
    instructions: [
      "Clean and dry items before recycling",
      "Remove caps and labels when possible",
      "Dispose in blue recycling bins",
      "Recycling saves energy and reduces landfill waste significantly",
    ],
  },
};

export default function EducationalPanel({ category }: EducationalPanelProps) {
  const content = educationalContent[category];

  return (
    <Card className="p-6 bg-accent/50" data-testid="card-educational">
      <div className="flex items-start gap-3 mb-4">
        <Lightbulb className="w-5 h-5 text-primary mt-0.5" />
        <div>
          <h4 className="font-semibold mb-1">{content.title}</h4>
          <p className="text-sm text-muted-foreground">{content.description}</p>
        </div>
      </div>
      <ul className="space-y-2">
        {content.instructions.map((instruction, index) => (
          <li key={index} className="flex items-start gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <span>{instruction}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
