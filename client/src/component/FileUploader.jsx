import React, { useState } from "react";
import axios from "axios";
import startImg from "../assets/start.png";
import healthyImg from "../assets/healthy.png";
import diseaseImg from "../assets/disease.png";
export default function FileUploader() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  function handleFileChange(e) {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPrediction("");
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile)); // just for showing preview
    }
  }

  async function handlePredict() {
    if (!file) return alert("Please upload an image first!");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // Change this URL to your backend prediction route
      const res = await axios.post("http://localhost:8000/predicts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPrediction(res.data.predicted_class);
    } catch (err) {
      console.error(err);
      alert("Error while predicting");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto text-center space-y-6">
      <h2 className="text-3xl font-bold" style={{ color: "#043915" }}>
        POTATO DISEASE PREDICTION
      </h2>

      <div className="flex items-center justify-center gap-10">
        {/* Left: Image area */}
        <div className="flex flex-col items-center">
          <div className="relative w-48 h-48">
            <img
              src={
                prediction
                  ? prediction === "Potato___healthy"
                    ? healthyImg
                    : diseaseImg
                  : preview
                    ? preview
                    : startImg
              }
              alt="preview"
              className="w-full h-full object-contain rounded-md transition-all duration-300"
            />

            {/* Text positioned on the wooden board */}
            {prediction && (
              <p className="absolute bottom-[32%] left-1/2 -translate-x-1/2 text-sm font-bold text-[#3b2a14] bg-[#d7b37a]/70 px-2 py-1 rounded-md text-center whitespace-nowrap">
                Result: {prediction}
              </p>
            )}
          </div>


        </div>

        {/* Right: Upload + Controls */}
        <div className="flex flex-col items-center space-y-4">
          {!prediction && (
            <>
              <label htmlFor="file-upload" className="upload-icon-btn cursor-pointer">
                <i className="fa-solid fa-upload text-2xl"></i>
              </label>

              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {file && (
                <button
                  onClick={handlePredict}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md"
                >
                  {loading ? "Predicting..." : "Predict"}
                </button>
              )}
            </>
          )}

          {/* {prediction && (
            <p className="text-lg font-medium text-green-600">
              Result: {prediction}
            </p>
          )} */}

          {(file || preview || prediction) && (
            <button
              onClick={() => {
                setFile(null);
                setPreview(null);
                setPrediction("");
              }}
              className="px-4 py-2 bg-gray-600 text-white rounded-md"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );

}
