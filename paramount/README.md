# Paramount Institute website

## Chalane ka tarika
    pip install -r backend/requirements.txt
    uvicorn main:app --app-dir backend
Browser mein http://localhost:8000 kholein.

## Photos
Instagram ki photos download karke `photos/` folder mein daalein (jpg, png, webp). Website unhe apne aap dikhayegi.

## AI chatbot
Server chalane se pehle `ANTHROPIC_API_KEY` set karein. Key ke bina chatbot basic jawab deta hai.
Key kabhi frontend mein na daalein.

## Enquiry
Form ki entries `enquiries.jsonl` mein save hoti hain.
