"""Version 1 API router aggregating all NetGuru domain endpoints."""

from fastapi import APIRouter

from app.api.v1.endpoints import contact, exams, health, portals, services

api_v1_router = APIRouter()

api_v1_router.include_router(health.router)
api_v1_router.include_router(services.router)
api_v1_router.include_router(portals.router)
api_v1_router.include_router(exams.router)
api_v1_router.include_router(contact.router)
