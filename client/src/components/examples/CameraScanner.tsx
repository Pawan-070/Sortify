import CameraScanner from "../CameraScanner";

export default function CameraScannerExample() {
  const handleCapture = (imageData: string) => {
    console.log("Image captured:", imageData.substring(0, 50) + "...");
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <CameraScanner onCapture={handleCapture} />
    </div>
  );
}
