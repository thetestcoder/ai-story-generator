from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from story.generator import generate_story

app = FastAPI()

app.add_middleware(
    CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"]
)


class Item(BaseModel):
    genre: str
    character: str
    plot_twist: str


@app.get("/")
async def root():
    return {"message": "Hello World"}


@app.post("/generate")
async def generate(item: Item):
    story = generate_story(item.genre, item.character, item.plot_twist)
    return {"story": story}
