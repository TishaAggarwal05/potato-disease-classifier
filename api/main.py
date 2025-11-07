import uvicorn
from fastapi import FastAPI, UploadFile, File
from PIL import Image
import numpy as np
import io
from fastapi.responses import JSONResponse
import tensorflow as tf
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
load_dotenv()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ___________________________
# load model
#_____________________________
MODEL = tf.keras.models.load_model(os.getenv("MODEL_PATH"))
CLASS_NAME= ['Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy']


# ------------------------------
# Helper function
# ------------------------------

def readfile_as_img(file) -> np.ndarray:
    # Open the image from bytes
    img = Image.open(io.BytesIO(file))
    # Convert the image to a NumPy array
    img_array = np.asarray(img)
    return img_array

# _______________________
# prediction
# ________________________
@app.post("/predicts")
async def predicts(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        return JSONResponse(status_code=400, content={"error": "File must be an image"})

    file_bytes = await file.read()
    img_array = readfile_as_img(file_bytes)

    if img_array is None:
        return JSONResponse(status_code=400, content={"error": "Invalid image file"})

    try:
        predictions = MODEL.predict(np.expand_dims(img_array, 0))
        predicted_class = CLASS_NAME[np.argmax(predictions[0])]
        confidence = float(np.max(predictions[0]))
        print(predicted_class, confidence)
        return {
            "file": file.filename,
            "predicted_class": predicted_class,
            "confidence": round(confidence, 4)
        }
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)