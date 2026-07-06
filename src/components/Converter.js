import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MAX_FILES = 25;

const Converter = () => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [converting, setConverting] = useState(false);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  const handleSelect = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length === 0) return;

    const combined = [...files, ...selected];
    if (combined.length > MAX_FILES) {
      toast.info(
        `You can add up to ${MAX_FILES} images. Extra ones were left out.`,
      );
    }
    setFiles(combined.slice(0, MAX_FILES));

    e.target.value = "";
  };

  const removeImage = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const clearAll = () => setFiles([]);

  const handleConvert = async () => {
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    try {
      setConverting(true);
      const res = await axios.post(`https://slickpdfbackend.onrender.com/convert`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const url = URL.createObjectURL(res.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "montage.pdf";
      link.click();
      URL.revokeObjectURL(url);

      toast.success("PDF ready");
      setFiles([]);
    } catch (error) {
      console.error(error);
      toast.error("Conversion failed");
    } finally {
      setConverting(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container" style={{ maxWidth: "900px" }}>
        <h1 className="fw-bold mb-1">Slick PDF</h1>
        <p className="text-secondary mb-4">
          Add up to {MAX_FILES} images/PDF and combine them into a single PDF.
        </p>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <label className="form-label fw-semibold">Choose images/pdf</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              multiple
              onChange={handleSelect}
            />
            <div className="form-text">
              {files.length}/{MAX_FILES} selected.
            </div>
          </div>
        </div>

        {files.length > 0 && (
          <>
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3">
              <h5 className="fw-bold mb-0">
                {files.length} image{files.length > 1 ? "s" : ""} selected
              </h5>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-secondary"
                  onClick={clearAll}
                >
                  Clear all
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleConvert}
                  disabled={converting}
                >
                  {converting ? "Converting…" : "Convert to PDF"}
                </button>
              </div>
            </div>

            <div className="row g-3">
              {files.map((file, i) => (
                <div className="col-6 col-md-4 col-lg-3" key={i}>
                  <div className="card border-0 shadow-sm h-100 position-relative">
                    <div className="ratio ratio-1x1">
                      <img
                        src={previews[i]}
                        alt={file.name}
                        style={{
                          objectFit: "cover",
                          width: "100%",
                          height: "100%",
                        }}
                        className="rounded-top"
                      />
                    </div>

                    <button
                      className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center border-0 position-absolute p-0 btn-danger"
                      style={{
                        width: "30px",
                        height: "30px",
                        top: "8px",
                        right: "8px",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        zIndex: 2,
                      }}
                      title="Remove"
                      onClick={() => removeImage(i)}
                    >
                      <i className="bi bi-trash-fill text-white"></i>
                    </button>

                    <div className="card-body py-2">
                      <p className="small mb-0" title={file.name}>
                        {file.name}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {files.length === 0 && (
          <div className="text-center text-secondary py-5">
            <p className="mb-0">
              No images added yet. Choose some to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Converter;
