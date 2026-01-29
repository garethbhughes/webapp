from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


from .greeting import Greeting  # noqa: E402, F401
