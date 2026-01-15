from fastapi import FastAPI, HTTPException
from db import get_all_restaurants
from schemas import RestaurantOut
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],  # your React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/restaurants")
def endpoint_get_all_restaurants() -> list[RestaurantOut]:
    return get_all_restaurants()
