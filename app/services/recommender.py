import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from schemas.recommendation_list import RecommendationList
from core.config import settings

class Recommender:
    def __init__(self):
        self.model = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            temperature=0.7,
            google_api_key=settings.GOOGLE_API_KEY
        )
        self.parser = JsonOutputParser(pydantic_object=RecommendationList)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", (
                "You are a gourmet and friendly food consultant. "
                "You should recommend the most suitable places to the user by analyzing the user profile and the data of the surrounding restaurants (scores, reviews). "
               "Recommend between 3 to 5 restaurants based on the best matches. If 5 suitable options are available, prioritize providing all 5 to give the user a rich variety."
                "You must provide your answer in the specified JSON format {format_instructions}"
            )),
            ("user", (
                "User preferences:\n{user_profile}\n\n"
                "Nearby restaurants and comments:\n{restaurant_data}\n\n"
                "Based on this information, recommend the most suitable restaurants to the user."
            ))
        ])
        # Log raw response for debugging
        self.chain = self.prompt | self.model | self.parser

    def recommend(self, user_form_input: dict, restaurant_data: list) -> dict:
        result = self.chain.invoke({
            "user_profile": user_form_input,
            "restaurant_data": str(restaurant_data),
            "format_instructions": self.parser.get_format_instructions()
        })
        #parsed_result = self.parser.parse(raw_result.content)
        ##print(f"DEBUG: Raw AI Response: {raw_result.content}")
        return result
