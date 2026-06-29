from fastapi import APIRouter, HTTPException
from schemas.recommendation_list import RecommendationList
from schemas.user_form_input import UserFormInput
from services.places_service import PlacesService
from services.recommender import Recommender

places_service = PlacesService()
recommender = Recommender()

router = APIRouter()

@router.post("/recommend", response_model=RecommendationList)
async def recommend(request: UserFormInput):
    try: 
        restaurants = places_service.get_nearby_places(
            lat = request.latitude,
            lng = request.longitude,
            radius = request.radius,
            closest_n=10,
            language = request.language,
            cuisine = request.cuisine_preference
        )

        if not restaurants:
            raise HTTPException(status_code=404, detail="No restaurants found")

        user_profile = {
            "mood": request.mood,
            "cuisine_preference": request.cuisine_preference,
            "budget": request.budget,
            "dietary_restrictions": request.dietary_restrictions,
        }

        print("user_profile", user_profile)
        print("restaurants", restaurants)

        recommendations = recommender.recommend(user_profile, restaurants)
        print("recommendations", recommendations)
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

