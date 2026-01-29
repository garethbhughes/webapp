from pydantic import BaseModel, Field


class GreetingRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)


class GreetingResponse(BaseModel):
    id: int
    name: str
    message: str

    model_config = {"from_attributes": True}
