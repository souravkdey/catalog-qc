import axios from "axios";
import { useRef, useState } from "react";

export default function CSVUpload({ token, onImportSuccess }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const handleDownloadErrors = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/errors/export/json`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const blob = new Blob([JSON.stringify(res.data, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "qc-errors.json";
      link.click();

      URL.revokeObjectURL(url);
    } catch {
      setError("Unable to download QC error report");
    }
  };

  const handleImport = async () => {
    if (!file) return;

    setError("");
    setResult(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/products/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data);

      await onImportSuccess();

      // Reset the form for the next import
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err.response?.data?.message || "CSV import failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="csv-upload">
      <h3>Bulk Import</h3>

      {error && <p className="error-message">{error}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={(e) => {
          setFile(e.target.files[0] || null);
          setResult(null);
          setError("");
        }}
      />

      <button
        onClick={handleImport}
        className="btn btn-primary"
        disabled={!file || isUploading}
      >
        {isUploading ? "Importing..." : "Import CSV"}
      </button>

      {result && (
        <div className="import-summary">
          <h4>Import Summary</h4>

          <p>
            <strong>Total Rows:</strong> {result.total}
          </p>

          <p>
            <strong>Imported:</strong> {result.saved}
          </p>

          <p>
            <strong>Failed:</strong> {result.failed}
          </p>

          {result.failed > 0 && (
            <button
              onClick={handleDownloadErrors}
              className="btn btn-secondary"
            >
              Download QC Error Report
            </button>
          )}
        </div>
      )}
    </div>
  );
}
