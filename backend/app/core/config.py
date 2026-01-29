from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/webapp"
    secret_key: str = "change-me-in-production"
    debug: bool = True

    class Config:
        env_file = ".env"


settings = Settings()
