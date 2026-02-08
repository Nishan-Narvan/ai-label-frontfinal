import { useId, useState } from "react";

function ImageUpload() {
  const inputId = useId();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ---- LOGIC UNCHANGED ----
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    if (!validTypes.includes(selectedFile.type)) {
      setError("Please upload a valid image or PDF");
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setError("File size must be less than 50MB");
      return;
    }

    setFile(selectedFile);
    setError("");
    setResult(null);

    if (selectedFile.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://ai-label-extractor-back.vercel.app/api/extract",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      if (!data.success) throw new Error(data.error);

      setResult(data.data);
    } catch (err) {
      setError(err.message || "Failed to analyze. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  const formatLabel = (value) =>
    value
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

  const orderedFields = [
    "medicine_name",
    "strength",
    "manufacturer",
    "usage",
    "composition",
    "dosage_form",
    "pack_size",
    "batch_number",
    "expiry_date",
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full px-4 py-8">
        <div className="bg-gradient-to-br from-slate-50/90 to-white/90 backdrop-blur-sm border border-slate-300 rounded-xl p-6 sm:p-8 mb-8 shadow-md border-white/50">
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-6 ">
            Upload Label
          </h2>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
            <label
              htmlFor={inputId}
              className="block text-sm font-semibold text-slate-700 mb-3 ml-1"
            >
              Label File
            </label>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <input
                id={inputId}
                name="labelFile"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,application/pdf"
                onChange={handleFileChange}
                aria-describedby={`${inputId}-help`}
                className="block flex-1 text-sm text-slate-600
                  file:mr-3 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:bg-emerald-600 file:text-white
                  file:font-semibold file:cursor-pointer
                  file:transition-all file:duration-150
                  hover:file:bg-emerald-500
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              />
              {file && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-emerald-50 whitespace-nowrap">
                  <svg
                    className="w-4 h-4 text-emerald-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-xs font-medium text-emerald-800">
                    {file.name.length > 18
                      ? file.name.substring(0, 15) + "…"
                      : file.name}
                  </span>
                </div>
              )}
            </div>
            <p id={`${inputId}-help`} className="ml-1 mt-2 text-xs text-slate-500">
              Accepted formats: JPG, PNG, WEBP, or PDF. Max size 50&nbsp;MB.
            </p>
          </div>

          {preview && (
            <div className="mt-6">
              <img
                src={preview}
                alt="Label preview"
                width="640"
                height="360"
                className="max-w-full h-auto max-h-64 rounded-xl border border-slate-200"
              />
            </div>
          )}

          {file && (
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3">
              <button
                onClick={handleUpload}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md
                  text-sm font-semibold text-white bg-blue-700 hover:bg-blue-600
                  transition-transform duration-300 ease-out hover:scale-105 active:scale-95
                  disabled:opacity-50"
              >
                {loading ? "Analyzing…" : "Analyze Label"}
              </button>

              <button
                onClick={handleReset}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md
                  text-sm font-semibold text-white bg-slate-700 border border-slate-700
                  hover:bg-slate-600 transition-transform duration-300 ease-out hover:scale-105
                  active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reset
              </button>
            </div>
          )}

          <div aria-live="polite" className="mt-4">
            {error && (
              <p className="text-red-600 text-sm" role="status">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-300 rounded-xl p-6 sm:p-8 shadow-md">
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-6">
            Extracted Information
          </h2>

          {!result && !loading && (
            <p className="text-slate-500 text-center py-10">
              No data yet. Upload a label to see structured results.
            </p>
          )}

          {loading && (
            <p className="text-slate-600 text-center py-10" role="status">
              Processing your label…
            </p>
          )}

          {result && (
            <div className="space-y-6 min-w-0">
              {(result.medicines || []).length === 0 && (
                <p className="text-slate-500 text-center py-10">
                  No medicines detected yet.
                </p>
              )}

              {(result.medicines || []).map((medicine, index) => {
                const displayedFields = orderedFields
                  .filter((field) => field in medicine)
                  .map((field) => ({
                    key: field,
                    label: formatLabel(field),
                    value: medicine[field] || "—",
                  }));
                const additionalFields = Object.keys(medicine)
                  .filter((field) => !orderedFields.includes(field))
                  .map((field) => ({
                    key: field,
                    label: formatLabel(field),
                    value: medicine[field] || "—",
                  }));

                return (
                  <section
                    key={index}
                    className="border border-slate-300 rounded-xl p-6 bg-slate-50 space-y-4"
                  >
                    <div className="p-4 bg-white rounded-xl border border-slate-200">
                      <p className="text-xs text-slate-500 uppercase mb-1 tracking-wide">
                        Medicine Name
                      </p>
                      <p className="text-xl font-semibold text-slate-900 break-words">
                        {medicine.medicine_name || "—"}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
                      {displayedFields
                        .filter((item) => item.key !== "medicine_name")
                        .map((item) => (
                          <div
                            key={item.key}
                            className="p-4 bg-white rounded-xl border border-slate-200"
                          >
                            <p className="text-xs text-slate-500 uppercase mb-1 tracking-wide">
                              {item.label}
                            </p>
                            <p className="break-words text-slate-800">
                              {item.value}
                            </p>
                          </div>
                        ))}
                    </div>

                    {additionalFields.length > 0 && (
                      <div className="p-4 bg-white rounded-xl border border-slate-200">
                        <p className="text-xs text-slate-500 uppercase mb-3 tracking-wide">
                          Additional Details
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
                          {additionalFields.map((item) => (
                            <div key={item.key} className="min-w-0">
                              <p className="text-xs text-slate-500 uppercase mb-1 tracking-wide">
                                {item.label}
                              </p>
                              <p className="text-sm text-slate-800 break-words">
                                {item.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImageUpload;
