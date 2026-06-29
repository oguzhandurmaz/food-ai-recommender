from pydantic import BaseModel
from typing import Optional

class UserFormInput(BaseModel):
    latitude: float
    longitude: float
    language: str = "en"
    radius: int = 1500
    mood: Optional[str] = None
    cuisine_preference: Optional[str] = None
    budget: Optional[str] = None
    dietary_restrictions: Optional[str] = None