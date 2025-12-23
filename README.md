# potato-disease-classifier

# 🥔 Potato Disease Classifier

A full-stack **Deep Learning** project to detect and classify diseases in potato plant leaves using **image classification** with a Convolutional Neural Network (CNN). This tool automatically predicts whether a plant leaf is **Healthy** or affected by common diseases like **Early Blight** and **Late Blight**, helping in early diagnosis and crop management.


## 🔍 Project Overview

This repository contains an AI-powered system that:

✔️ Trains a deep learning model on potato leaf images  
✔️ Classifies leaf images into different disease categories  
✔️ Provides an interface (client + API) for interaction

Disease detection helps farmers and agricultural researchers diagnose plant health issues early and accurately. Most potato disease classification systems detect conditions such as Early Blight and Late Blight with high accuracy using CNN models trained on labeled image datasets. :contentReference[oaicite:0]{index=0}

---

## 🧠 How It Works

1. **Data Input:** Upload an image of a potato leaf.  
2. **Model Inference:** A pre-trained CNN model analyzes the image.  
3. **Classification:** The model predicts whether the leaf is *healthy* or has a disease.  
4. **Result Output:** The app displays the classification result.

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React (Client) |
| Backend | Node.js / Express API |
| Model | Python / TensorFlow / Keras |
| Notebook | Jupyter Notebook (`training.ipynb`) |


---

## ⚙️ Setup & Installation

### 1. Clone the Repository

```bash
git clone https://github.com/TishaAggarwal05/potato-disease-classifier.git
cd potato-disease-classifier
