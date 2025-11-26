from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class LoginRequest(BaseModel):
    username: str
    password: str

@router.post("/login")
def login(creds: LoginRequest):
    # In production, validate against DB and return JWT
    if creds.username and creds.password:
        return {"token": "demo-jwt-token", "role": "admin"}
    raise HTTPException(status_code=401, detail="Invalid credentials")
