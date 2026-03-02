import os
from agno.agent import Agent
from agno.knowledge.knowledge import Knowledge
from agno.vectordb.pgvector import PgVector
from agno.models.ollama import Ollama
from agno.knowledge.embedder.ollama import OllamaEmbedder

# PostgreSQL connection DB URI
DB_URL = "postgresql+psycopg://raguser:ragpassword@localhost:5432/ragdb"

# Setting up the vector database using pgvector
vector_db = PgVector(
    db_url=DB_URL,
    table_name="rag_documents",
    embedder=OllamaEmbedder(id="nomic-embed-text:latest", dimensions=768),
)

# Creating the knowledge base
knowledge_base = Knowledge(
    vector_db=vector_db,
)

# Creating the Agno Agent with Ollama
rag_agent = Agent(
    model=Ollama(id="qwen2.5:7b"),
    knowledge=knowledge_base,
    search_knowledge=True,
)

def init_db():
    """Ensure the database and tables are created"""
    knowledge_base.load(recreate=False)
    
def add_document(text: str, metadata: dict = None):
    """Add a document to the knowledge base"""
    # Agno typically expects Document objects, but we can load from text or files
    from agno.knowledge.document.base import Document
    doc = Document(content=text, meta_data=metadata or {})
    knowledge_base.load_documents([doc])
    
def get_stats():
    """Get stats from pgvector"""
    # Simple mock for now
    return {
        "documents": 0, # TODO: implement count
        "embeddings_status": "Ready",
        "last_updated": "Just now"
    }
