from fastapi import FastAPI
import uvicorn
from api.v1.endpoints import router as api_router
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings

app = FastAPI(
    title = settings.PROJECT_NAME,
    description = settings.PROJECT_DESCRIPTION,
    version = settings.API_VERSION,
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router,prefix=settings.API_V1_STR,tags=["Recommendation"])


@app.get("/")
async def root():
    return {"message": "Welcome to the Food AI Recommender API"}




if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

    # lsof -ti :8000 | xargs kill -9 
    # uvicorn app:app --reload --port 8000