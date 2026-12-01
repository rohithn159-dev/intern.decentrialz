
# =================================
# IMPORTS
# =================================

import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase


# =================================
# LOAD ENVIRONMENT VARIABLES
# =================================

load_dotenv()  #Loads database settings from .env.

DATABASE_URL = os.getenv("DATABASE_URL")


# =================================
# DATABASE ENGINE
# =================================

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is missing from .env file")

engine = create_engine(DATABASE_URL) #Creates the database connection engine.


# =================================
# DATABASE SESSION
# =================================

SessionLocal = sessionmaker(    #Creates database sessions for queries.
    autocommit=False,
    autoflush=False,
    bind=engine
)


# =================================
# BASE MODEL
# =================================

class Base(DeclarativeBase):   #Parent class for our future database models.
    pass


# =================================
# DATABASE DEPENDENCY
# =================================

def get_db():               #Provides a database session to API endpoints and closes it afterward.
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
