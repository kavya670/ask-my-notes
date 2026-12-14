# Ask My Notes 📚

**An AI-powered Notes Assistant that helps students interact with their study materials and find answers easily.**

## 🚀 About the Project

Ask My Notes is an AI-powered application designed to make studying easier. Students can use their notes as a knowledge source and ask questions to retrieve relevant information.

Instead of manually searching through lengthy PDF documents, users can ask questions and get answers based on their uploaded study materials.

## ✨ Features

- Ask questions based on study notes.
- Process PDF study materials.
- Retrieve relevant information from documents.
- Display answers through a user-friendly interface.
- Use AI-powered question answering.

## 🛠️ Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- React
- Vite

**Backend**
- Python
- FastAPI
- ChromaDB

**AI Integration**
- Groq API

## 📂 Project Structure

```text
ask-my-notes/
│
├── backend/
│   ├── docs/
│   ├── main.py
│   ├── ingest.py
│   ├── test_search.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kavya670/ask-my-notes.git
cd ask-my-notes
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

### 4. Run the Backend

From the backend directory:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🎯 Project Goal

The main goal of Ask My Notes is to help students study more efficiently by making their learning materials searchable and interactive through AI.

## 👩‍💻 Developer

**Kavya Suresh**

GitHub: [@kavya670](https://github.com/kavya670)

---

*Ask My Notes – Making learning smarter and easier!*
