import EducationalPanel from "../EducationalPanel";

export default function EducationalPanelExample() {
  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <EducationalPanel category="recyclable" />
      <EducationalPanel category="wet" />
      <EducationalPanel category="dry" />
    </div>
  );
}
