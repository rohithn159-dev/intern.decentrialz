

# IMPORTS


from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field



# TODO CREATE SCHEMA


class TodoCreate(BaseModel):

    # Task title is required
    title: str = Field(min_length=1, max_length=200)

    # Task description is optional
    #description: str | None = Field(default=None, max_length=500)


# TODO UPDATE SCHEMA


class TodoUpdate(BaseModel):

    # All fields are optional during updates
    title: str | None = Field(default=None, min_length=1, max_length=200)

    #description: str | None = Field(default=None, max_length=500)

    completed: bool | None = None



# TODO RESPONSE SCHEMA


class TodoResponse(BaseModel):

    # Database fields returned to frontend
    id: int
    title: str
    #description: str | None
    completed: bool
    created_at: datetime

    # Allow Pydantic to read SQLAlchemy objects
    model_config = ConfigDict(from_attributes=True)
