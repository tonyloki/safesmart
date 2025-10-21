import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import * as faceapi from "face-api.js";
import { Canvas, Image, ImageData, loadImage } from "canvas";
import * as tf from "@tensorflow/tfjs-node";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(cors());
const upload = multer({ dest: "uploads/" });

faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

// Load face-api.js models
const modelPath = path.join(__dirname, "models");
await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);

console.log("✅ Models loaded successfully");

// Load known faces
async function loadLabeledImages() {
  const faceDir = path.join(__dirname, "faces");
  const labels = fs.readdirSync(faceDir);

  return Promise.all(
    labels.map(async (label) => {
      const img = await loadImage(path.join(faceDir, label));
      const detections = await faceapi
        .detectSingleFace(img)
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detections) throw new Error(`No face found in ${label}`);
      return new faceapi.LabeledFaceDescriptors(label.split(".")[0], [
        detections.descriptor,
      ]);
    })
  );
}

const labeledDescriptors = await loadLabeledImages();
const faceMatcher = new faceapi.FaceMatcher(labeledDescriptors, 0.5);

console.log("✅ Faces loaded and ready for comparison");

// Verification route
app.post("/verify", upload.single("image"), async (req, res) => {
  const imagePath = path.join(__dirname, req.file.path);

  try {
    const img = await loadImage(imagePath);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    fs.unlinkSync(imagePath); // remove temp file

    if (!detection)
      return res.json({ success: false, msg: "No face detected" });

    const bestMatch = faceMatcher.findBestMatch(detection.descriptor);
    if (bestMatch.distance < 0.5)
      return res.json({ success: true, person: bestMatch.label });
    else return res.json({ success: false, msg: "Not recognized" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, msg: "Error during verification" });
  }
});

app.listen(5000, () =>
  console.log("🚀 Face Recognition Backend running on http://localhost:5000")
);
