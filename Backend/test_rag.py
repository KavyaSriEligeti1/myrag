from agent import add_document, rag_agent

print("Adding document...")
add_document("Quantum computing is great for solving very hard math problems. It uses qubits.", metadata={"filename": "test.txt"})
print("Document added.")

print("Querying agent...")
res = rag_agent.run("What is quantum computing?")
print(res.content)
