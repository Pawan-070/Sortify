import { useRef, useState } from "react";
import { Camera, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CameraScannerProps {
  onCapture: (imageData: string) => void;
}

export default function CameraScanner({ onCapture }: CameraScannerProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraActive(true);
      }
    } catch (error) {
      console.error("Camera access denied:", error);
      alert("Unable to access camera. Please grant camera permissions or use file upload.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL("image/jpeg");
        setPreview(imageData);
        stopCamera();
        onCapture(imageData);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setPreview(imageData);
        onCapture(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {!preview && !cameraActive && (
          <div className="border-2 border-dashed border-border rounded-xl p-12 text-center">
            <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Scan Waste Item</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Capture or upload an image to classify waste
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={startCamera} data-testid="button-start-camera">
                <Camera className="w-4 h-4 mr-2" />
                Open Camera
              </Button>
              <Button
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                data-testid="button-upload-image"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              data-testid="input-file-upload"
            />
          </div>
        )}

        {cameraActive && (
          <div className="relative rounded-xl overflow-hidden bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full aspect-video object-cover"
              data-testid="video-camera-preview"
            />
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
              <Button
                size="icon"
                className="w-16 h-16 rounded-full"
                onClick={captureImage}
                data-testid="button-capture-image"
              >
                <Camera className="w-8 h-8" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                onClick={stopCamera}
                data-testid="button-stop-camera"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {preview && (
          <div className="relative rounded-xl overflow-hidden">
            <img
              src={preview}
              alt="Captured waste item"
              className="w-full aspect-video object-cover rounded-xl"
              data-testid="img-preview"
            />
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-4 right-4"
              onClick={clearPreview}
              data-testid="button-clear-preview"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
