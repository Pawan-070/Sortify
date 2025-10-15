import StatsCard from "../StatsCard";
import { Scan, Recycle, TrendingUp } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="max-w-4xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatsCard
        title="Total Scans"
        value={42}
        description="Items classified"
        icon={Scan}
      />
      <StatsCard
        title="Items Recycled"
        value={18}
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
  );
}
