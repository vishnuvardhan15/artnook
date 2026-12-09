import React, { useState } from "react";
import { loadConfig } from "../config";

function FileSelect({ setImageURL }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (event) => {
    const imageFile = event.target.files[0];
    if (!imageFile) return;

    try {
      setError("");
      setUploading(true);
      const { cloudinaryCloudName, cloudinaryUploadPreset } = await loadConfig();
      if (!cloudinaryCloudName || !cloudinaryUploadPreset) {
        throw new Error("Cloudinary is not configured on the server");
      }

      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("upload_preset", cloudinaryUploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinaryCloudName}/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || "Upload failed");
      setImageURL(data.secure_url);
    } catch (err) {
      console.error("Error uploading the image:", err);
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {uploading && <small>Uploading...</small>}
      {error && <small style={{ color: "#CC2533" }}>{error}</small>}
    </div>
  );
}

export default FileSelect;
