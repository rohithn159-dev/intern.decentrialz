

# IMPORTS


from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func

from app.database import Base



# TODO DATABASE MODEL


class Todo(Base):           #Defines a database model.

    # Database table name
    __tablename__ = "todos"

    # Unique ID for each task
    id = Column(Integer, primary_key=True, index=True)

    # Task title
    title = Column(String(200), nullable=False)

    # Task description
    #description = Column(String(500), nullable=True)

    # Task completion status
    completed = Column(Boolean, default=False)

    # Task creation date and time
    created_at = Column(DateTime(timezone=True), server_default=func.now())        #Uses the database's current time when creating a task.
