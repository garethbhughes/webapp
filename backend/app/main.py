from fastapi import FastAPI

from app.routers import greeting, health

app = FastAPI(title="Webapp API")

app.include_router(health.router, prefix="/api")
app.include_router(greeting.router, prefix="/api")
