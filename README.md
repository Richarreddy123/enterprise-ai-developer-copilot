# Enterprise AI Developer Copilot

An AI-powered developer assistant that allows users to upload project files and ask intelligent questions about the codebase using Retrieval-Augmented Generation (RAG).

## Features

- Upload project files
- Ingest files into vector database
- Ask AI questions about uploaded content
- Semantic search using embeddings
- Beautiful React UI
- FastAPI backend

## Tech Stack

### Frontend
- React.js
- Vite
- Axios

### Backend
- FastAPI
- Python
- LangChain
- FAISS Vector Store
- HuggingFace Embeddings
- OpenAI API

## Project Structure

```bash
enterprise-ai-developer-copilot/
│── backend/
│   ├── main.py
│   ├── ingest.py
│   ├── query.py
│   ├── requirements.txt
│   ├── uploads/
│   ├── rag/
│   └── .env
│
│── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
│── data/
│── docs/
│── README.md
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd enterprise-ai-developer-copilot
```

### Backend Setup

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt

python -m uvicorn main:app --reload
```

Backend runs at:

```bash
http://127.0.0.1:8000
```

### Frontend Setup

```bash
cd frontend

npm install
npm install axios

npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

## API Endpoints

### Upload File

```http
POST /upload
```

### Ingest File

```http
POST /ingest/{filename}
```

### Ask AI Question

```http
POST /ask
```

Example Request:

```json
{
  "question": "What is Kafka used for?"
}
```

## Sample Questions

- What is this project about?
- What is Kafka used for?
- Explain authentication service
- Which database is used?
- What services are included?

## Future Improvements

- PDF support
- Code summarization
- Chat history
- Authentication
- Multi-file analysis

## Author

Richa Reddy Badala