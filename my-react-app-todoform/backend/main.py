

# IMPORTS


from fastapi import FastAPI

from app.database import engine, Base
from app import models as models
from app.routers import todos
from fastapi.middleware.cors import CORSMiddleware



# CREATE DATABASE TABLES


Base.metadata.create_all(bind=engine)



# APPLICATION CONFIGURATION


app = FastAPI(
    title="Todo List API",
   # description="Backend for my Todo List project",
    version="1.0.0"
)






# CORS CONFIGURATION


origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,                              #Enables CORS handling

    # Allow requests from React frontend
    allow_origins=origins,                       #	Specifies which frontend addresses are allowed

    # Allow credentials                            #	Allows credentials such as cookies when needed
    allow_credentials=True,

    # Allow HTTP methods                          #	Allows HTTP methods such as GET, POST, PUT and DELETE
    allow_methods=["*"],

    # Allow request headers                  #	Allows request headers
    allow_headers=["*"]
)




# HOME ROUTE


@app.get("/")
def home():
    return {
        "message": "Welcome to Todo List Backend!"
    }



# REGISTER TODO ROUTER


app.include_router(todos.router)
