from pydantic import BaseModel, Field

class RestaurantRecommendation(BaseModel):
    restaurant_name: str = Field(description="Name of the restaurant")
    match_score: int = Field(description="User requests match percentage (0-100)")
    short_comment: str = Field(description="A witty and friendly 1-2 sentence recommendation comment addressed to the user")
    why_suited: str = Field(description="A brief explanation of which of the user's criteria this place matches (budget, mood, etc.)")
    price_level: str = Field(description="Price level of the restaurant (e.g., cheap, moderate, expensive)")
    rating: float = Field(description="Rating of the restaurant (e.g., 4.5)")
    map_url: str = Field(description="Map URL of the restaurant")