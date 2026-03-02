from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from agent import rag_agent, init_db, add_document, get_stats as get_pg_stats
import time

app = FastAPI(title="RAG Application API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    chat_id: str | None = None

@app.on_event("startup")
async def startup_event():
    # Initialize pgvector database tables
    try:
        init_db()
        print("Database initialized successfully.")
    except Exception as e:
        print(f"Error initializing DB: {e}")

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    start_time = time.time()
    try:
        # Run agent query
        response = rag_agent.run(request.message)
        
        # Calculate time
        elapsed = time.time() - start_time
        
        # Create response format
        return {
            "response": response.content if hasattr(response, 'content') else str(response),
            "sources": [], # Can extract retrieved docs if provided by the agent
            "tokens": 0, # Depending on Ollama API
            "time": f"{elapsed:.1f}s"
        }
    except Exception as e:
        return {"response": f"Error interacting with agent: {str(e)}", "sources": [], "tokens": 0, "time": "0.0s"}

def process_and_store_document(content: bytes, filename: str):
    text = content.decode('utf-8', errors='ignore')
    add_document(text, metadata={"filename": filename})

@app.post("/api/upload")
async def upload_document(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
):
    content = await file.read()
    background_tasks.add_task(process_and_store_document, content, file.filename)
    return {"message": "Document uploaded and processing started."}

@app.get("/api/stats")
async def get_stats():
    stats = get_pg_stats()
    return stats

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
