import React, { useRef, useEffect, useState } from "react";

export default function FaceRecognition() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [captured, setCaptured] = useState(null);
  const [status, setStatus] = useState("");

  // Start webcam
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setStatus("⚠️ Cannot access webcam. Please allow permission.");
    }
  };

  // Capture photo from video
  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg");
    setCaptured(dataUrl);
  };

  // Send captured image to backend
  const sendToServer = async () => {
    if (!captured) {
      setStatus("⚠️ Capture an image first!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/verify-face", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: captured }),
      });

      const data = await response.json();
      setStatus(data.message || (data.match ? "✅ Match Found" : "❌ No Match"));
    } catch (err) {
      console.error("Error sending image:", err);
      setStatus("❌ Error contacting server");
    }
  };

  useEffect(() => {
    startCamera();
  }, []);

  return (
    <div className="flex flex-col items-center p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">👷 Worker Face Verification</h1>

      <div className="relative border rounded-xl overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="rounded-xl w-[500px] h-[400px] bg-black"
        />
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex gap-4 mt-6">
        <button
          onClick={captureImage}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
        >
          📸 Capture
        </button>

        <button
          onClick={sendToServer}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600"
        >
          🔍 Verify
        </button>
      </div>

      {captured && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Captured Image:</h2>
          <img
            src={captured}
            alt="Captured"
            className="w-[200px] rounded-md shadow"
          />
        </div>
      )}

      {status && <p className="mt-4 text-lg font-medium">{status}</p>}
    </div>
  );
}

