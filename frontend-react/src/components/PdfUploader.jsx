import { useState } from "react";

export default function PdfUploader({ onUpload }) {
  const [fileName, setFileName] = useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    onUpload(file);
  };

  return (
    <div className="border-2 border-dashed border-gray-400 p-6 rounded-xl text-center hover:border-blue-500 transition">
      <input
        type="file"
        accept="application/pdf"
        className="hidden"
        id="resumeFile"
        onChange={handleFile}
      />

      <label
        htmlFor="resumeFile"
        className="cursor-pointer text-lg font-medium text-gray-700"
      >
        {fileName ? (
          <span className="text-green-600">Uploaded: {fileName}</span>
        ) : (
          "Click to upload resume PDF"
        )}
      </label>
    </div>
  );
}
