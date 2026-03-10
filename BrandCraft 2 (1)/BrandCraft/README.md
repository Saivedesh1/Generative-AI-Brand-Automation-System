git commit -m "Initial commit"# BrandCraft AI - Generative Branding Suite

BrandCraft AI is a premium, state-of-the-art branding toolkit designed to help entrepreneurs and creators build a complete brand identity in minutes. Powered by Groq (Llama 3.3) and Hugging Face (FLUX.1-schnell), it offers a seamless experience for generating names, logos, content, and strategy.

---

## 🎨 Features

1.  **Brand Name Generator**: High-speed brainstorming for catchy, industry-specific names.
2.  **Logo Creator**: Advanced AI image generation for professional-grade logos.
3.  **Content Automation**: Instant social media copy and marketing materials.
4.  **Sentiment Analysis**: Emotional pulse-check for brand feedback and reviews.
5.  **AI Branding Assistant**: 24/7 strategic consulting for brand growth.

---

## 🛠️ Tech Stack

-   **Frontend**: Vite, Vanilla JavaScript, Premium Glassmorphism CSS.
-   **Backend**: FastAPI (Python), Uvicorn.
-   **AI Engines**: 
    -   Text: **Groq Cloud** (Llama-3.3-70b-versatile)
    -   Images: **Hugging Face** (black-forest-labs/FLUX.1-schnell)

---

## 🚀 Getting Started

### 1. Prerequisites
-   **Python 3.10+**
-   **Node.js & npm**
-   **Groq API Key**: Get it from [console.groq.com](https://console.groq.com/)
-   **Hugging Face API Key**: Get it from [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

### 2. Backend Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Create and activate a virtual environment:
    ```bash
    python3 -m venv venv
    # On Unix/Mac:
    source venv/bin/activate
    # On Windows (PowerShell):
    venv\Scripts\Activate.ps1
    # On Windows (Command Prompt):
    venv\Scripts\activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment Variables:
    Create a `.env` file in the `backend/` folder:
    ```env
    GROQ_API_KEY=your_groq_key_here
    HUGGINGFACE_API_KEY=your_hf_key_here
    ```

### 3. Frontend Setup
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

---

## 🏃‍♂️ Running the Project

To run the full suite locally on Windows, it is highly recommended to use the standard Command Prompt (`cmd.exe`) if PowerShell fails due to execution policy restrictions. Start two separate terminals.

### Start the Backend (API)
Open a terminal (Command Prompt) in the root directory:
```cmd
cd backend
venv\Scripts\activate.bat
uvicorn main:app --host 127.0.0.1 --port 8000 --reload

REM If activation fails due to policy or path issues, run directly via python:
REM .\venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*API will be live at: [http://127.0.0.1:8000](http://127.0.0.1:8000)*

### Start the Frontend (UI)
Open a **new** terminal (Command Prompt) in the root directory:
```cmd
cd frontend
npm run dev -- --host 127.0.0.1 --port 5173
```
*UI will be live at: [http://127.0.0.1:5173](http://127.0.0.1:5173)*

---

## 💡 Usage Tips

-   **Logo Generation**: Be descriptive! Instead of "logo", try "Minimalist geometric mountain logo, vector style, blue and gold."
-   **Connection Issues**: Ensure you use `127.0.0.1` instead of `localhost` in your browser to avoid IPv6 resolution delays.
-   **API Quotas**: If Groq returns an error, check your rate limits at the Groq Console.

---
*Built with ❤️ by BrandCraft AI Team.*
