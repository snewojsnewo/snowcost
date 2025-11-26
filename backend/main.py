from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth_routes, upload_routes, analysis_routes

app = FastAPI(title="Snowflake Cost Analyzer API")

# CORS Setup - Update allow_origins for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routes
app.include_router(auth_routes.router, prefix="/api/auth", tags=["Auth"])
app.include_router(upload_routes.router, prefix="/api/upload", tags=["Upload"])
app.include_router(analysis_routes.router, prefix="/api/analysis", tags=["Analysis"])

@app.get("/health")
def health_check():
    return {"status": "healthy"}
