import ClassificationResult from "../ClassificationResult";

export default function ClassificationResultExample() {
  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <ClassificationResult
        category="recyclable"
        itemName="Plastic Bottle"
        confidence={0.95}
        description="Clear plastic bottle suitable for recycling"
      />
      <ClassificationResult
        category="wet"
        itemName="Banana Peel"
        confidence={0.88}
        description="Organic food waste for composting"
      />
      <ClassificationResult
        category="dry"
        itemName="Plastic Wrapper"
        confidence={0.92}
        description="Non-recyclable plastic packaging"
      />
    </div>
  );
}
