from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Message(BaseModel):
    message: str   # ✅ lowercase

@app.get("/")
def read_root():
    return {"message": "Python API working"}

@app.post("/chat")
def chat(data: Message):
    return {
        "reply": "Message received",
        "userMessage": data.message
    }