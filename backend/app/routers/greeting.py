from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models.greeting import Greeting
from app.schemas.greeting import GreetingRequest, GreetingResponse

router = APIRouter(prefix="/greetings", tags=["greetings"])


@router.post("", response_model=GreetingResponse)
async def create_greeting(
    request: GreetingRequest,
    db: AsyncSession = Depends(get_db),
) -> GreetingResponse:
    greeting = Greeting(name=request.name)
    db.add(greeting)
    await db.commit()
    await db.refresh(greeting)

    return GreetingResponse(
        id=greeting.id,
        name=greeting.name,
        message=f"Hello, {greeting.name}! Welcome to Webapp.",
    )
