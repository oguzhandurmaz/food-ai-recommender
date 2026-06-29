from typing import List
from pydantic import BaseModel
from schemas.restaurant_recommendation import RestaurantRecommendation

class RecommendationList(BaseModel):
    recommendations: List[RestaurantRecommendation]
