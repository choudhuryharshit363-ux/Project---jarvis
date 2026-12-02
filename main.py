
import os
from typing import List, Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel, Field

app = FastAPI(title="JARVIS AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)

class ChatRequest(BaseModel):
    messages: List[Message] = Field(min_length=1, max_length=20)

@app.get("/")
def home():
    return {"status": "online", "assistant": "JARVIS"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="JARVIS AI is not configured yet."
        )

    try:
        client = OpenAI(api_key=api_key)

        messages = [
            {
                "role": "system",
                "content": (
                    "You are JARVIS, a helpful, friendly personal AI "
                    "assistant. Give clear, useful and concise answers."
                )
            }
        ]

        messages.extend(
            message.model_dump() for message in request.messages
        )

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            max_tokens=600
        )

        return {
            "reply": response.choices[0].message.content
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="JARVIS encountered an error. Please try again."
        )
      
