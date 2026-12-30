import json, os, time
from pathlib import Path
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "frontend-react" / "dist"
app = FastAPI()
app.mount("/photos", StaticFiles(directory=ROOT / "photos"), name="photos")
if (DIST / "assets").exists():
    app.mount("/assets", StaticFiles(directory=DIST / "assets"), name="assets")

INFO = """You are the assistant of Paramount Institute, Bhopal (since 2006). Reply briefly in the user's language.
Courses: SET spoken English (Seed, Sapling, Plant), CET competitive English, Personality Development,
Campus Recruitment Training, Career Counselling. Timing 8AM-8PM.
Address: Plot 131, Narula Complex, opposite FCI office, Zone-II, M.P. Nagar. Phone 9826781481, 6269600185.
Never invent fees or batch dates; ask the user to call."""
hits: dict = {}

class Msg(BaseModel):
    role: str = Field(pattern="^(user|assistant)$")
    content: str = Field(max_length=1000)

class Chat(BaseModel):
    messages: list[Msg] = Field(max_length=10)

class Enquiry(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    phone: str = Field(pattern=r"^\d{10}$")
    course: str = Field(max_length=80)

@app.get("/")
def home():
    if (DIST / "index.html").exists():
        return FileResponse(DIST / "index.html")
    return FileResponse(ROOT / "frontend" / "index.html")

@app.get("/api/photos")
def photos():
    return [f"/photos/{p.name}" for p in sorted((ROOT / "photos").iterdir())
            if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}]

@app.get("/api/videos")
def videos():
    return [f"/photos/{p.name}" for p in sorted((ROOT / "photos").iterdir())
            if p.suffix.lower() in {".mp4", ".webm", ".mov"}]

@app.post("/api/chat")
def chat(body: Chat, request: Request):
    if not os.getenv("ANTHROPIC_API_KEY"):
        raise HTTPException(503, "AI key not set")  # frontend uses built-in answers
    ip, now = request.client.host, time.time()
    hits[ip] = [t for t in hits.get(ip, []) if now - t < 60]
    if len(hits[ip]) >= 10:
        raise HTTPException(429, "Too many messages")
    hits[ip].append(now)
    from anthropic import Anthropic
    msgs = [m.model_dump() for m in body.messages]
    while msgs and msgs[0]["role"] != "user":
        msgs.pop(0)
    res = Anthropic().messages.create(model="claude-haiku-5-5", max_tokens=400, system=INFO, messages=msgs)
    return {"reply": "".join(b.text for b in res.content if b.type == "text")}

@app.post("/api/enquiry")
def enquiry(e: Enquiry):
    data = e.model_dump()
    data["time"] = time.strftime("%Y-%m-%d %H:%M")
    with open(ROOT / "enquiries.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(data, ensure_ascii=False) + "\n")
    return {"ok": True}

@app.get("/api/enquiries")
def list_enquiries(request: Request):
    admin_id = os.getenv("ADMIN_ID", "admin")
    secret = os.getenv("ADMIN_PASSWORD", "paramount2006")
    if request.headers.get("x-admin-id") != admin_id or request.headers.get("x-admin-key") != secret:
        raise HTTPException(401, "Invalid Admin ID or Password")
    path = ROOT / "enquiries.jsonl"
    if not path.exists():
        return []
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    return list(reversed(rows))
