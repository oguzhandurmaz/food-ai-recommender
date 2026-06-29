import requests
from core.config import settings

class PlacesService:
    def __init__(self):
        self.base_url = "https://maps.googleapis.com/maps/api/place/nearbysearch/json"

    def get_nearby_places(
        self, 
        lat: float,
        lng: float,
        radius: int = 1500,
        closest_n: int = 10,
        language: str = "en", #tr
        query: str = "restaurant",
        cuisine: str = None
        ) -> list:
        params = {
            "location": f"{lat},{lng}",
            "radius": radius,
            "type": query,
            "key": settings.GOOGLE_PLACES_API_KEY
        }
        if cuisine:
            params["keyword"] = cuisine
        response = requests.get(self.base_url, params=params).json()
        raw_results = response.get("results", [])[:closest_n]

        print("raw_results", raw_results)

        restaurants = []

        for place in raw_results:
            detail = self.get_place_details(place["place_id"], language)
            restaurants.append(detail)
        

        return restaurants

    def get_place_details(self, place_id: str, language: str = "en") -> dict:
        details_url = "https://maps.googleapis.com/maps/api/place/details/json"
        params = {
            "place_id": place_id,
            "fields": "name,formatted_address,rating,reviews,price_level,vicinity,formatted_phone_number,website,opening_hours",
            "key": settings.GOOGLE_PLACES_API_KEY,
            "language": language
        }
        full_response = requests.get(details_url, params=params).json()
        print(f"DEBUG: Place Details response for {place_id}: {full_response}")
        response = full_response.get("result", {})

        reviews = [rev.get("text", "") for rev in response.get("reviews", []) if rev.get("text")]

        formatted_reviews = "\n".join(reviews)

        return {
            "name": response.get("name"),
            "address": response.get("formatted_address"),
            "rating": response.get("rating","-"),
            "price_level": response.get("price_level","-"),
            "vicinity": response.get("vicinity"),
            "formatted_phone_number": response.get("formatted_phone_number"),
            "website": response.get("website"),
            "opening_hours": response.get("opening_hours"),
            "reviews": formatted_reviews[:3],
            "map_url": f"https://www.google.com/maps/search/?api=1&query={response.get('name')}"
        }
    