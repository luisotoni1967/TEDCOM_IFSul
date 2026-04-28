"""
One-time script: generates the editorial hero illustration for
'Cultivar a colaboração docente' guide using Gemini Nano Banana.
Saves the image at /app/frontend/public/hero-collaborative-ecosystem.png
"""
import asyncio
import base64
import os
from pathlib import Path
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv("/app/backend/.env")

PROMPT = (
    "Editorial illustration of a collaborative educational design ecosystem: "
    "a circular composition of teachers and students gathered around large project tables "
    "with sketches, blueprints, models, plants, books, and warm lamps. "
    "Subtle network lines connect the figures and tools. "
    "Atelier atmosphere mixed with academic rigor. "
    "Color palette: deep petrol blue, sage green, warm terracotta, soft ochre, ivory off-white, graphite. "
    "Soft natural light, paper textures, fine line work, tasteful flat illustration with editorial magazine feel. "
    "Modern Brazilian academic context. "
    "No text, no logos, no letters. "
    "High readability, accessible, welcoming, contemporary, sophisticated."
)

OUTPUT = Path("/app/frontend/public/hero-collaborative-ecosystem.png")


async def main():
    api_key = os.getenv("EMERGENT_LLM_KEY")
    chat = LlmChat(
        api_key=api_key,
        session_id="hero-illustration-cultivar-colab",
        system_message="You are an editorial illustrator producing tasteful magazine-quality educational artwork.",
    )
    chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
        modalities=["image", "text"]
    )

    msg = UserMessage(text=PROMPT)
    text, images = await chat.send_message_multimodal_response(msg)
    print("Text response (first 200 chars):", (text or "")[:200])
    if not images:
        raise RuntimeError("No image returned by Gemini.")
    image_bytes = base64.b64decode(images[0]["data"])
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(image_bytes)
    print(f"Saved hero image to {OUTPUT} ({len(image_bytes)} bytes)")


if __name__ == "__main__":
    asyncio.run(main())
