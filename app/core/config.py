import os
from pydantic_settings import BaseSettings, SettingsConfigDict

# Get the path to the root directory where .env is located
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV_FILE = os.path.join(BASE_DIR, ".env")

class Settings(BaseSettings):
    GOOGLE_API_KEY: str
    GOOGLE_PLACES_API_KEY: str
    PROJECT_NAME: str = "AI Food Recommender API"
    PROJECT_DESCRIPTION: str = "AI-powered restaurant recommendation system"
    API_VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    model_config = SettingsConfigDict(
        env_file = ENV_FILE,
        env_file_encoding = "utf-8",
    )

settings = Settings()