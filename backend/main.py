from fastapi import FastAPI, HTTPException
from db import get_all_restaurants, get_restaurant_with_dishes, delete_restaurant
from schemas import RestaurantOut
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/restaurants")
def endpoint_get_all_restaurants() -> list[RestaurantOut]:
    return get_all_restaurants()


@app.get("/restaurants/{restaurant_id}")
def endpoint_get_restaurant(restaurant_id: int) -> RestaurantOut:
    restaurant = get_restaurant_with_dishes(restaurant_id)
    if restaurant is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return restaurant


@app.delete("/restaurants/{restaurant_id}")
def endpoint_delete_restaurant(restaurant_id: int):
    if not delete_restaurant(restaurant_id):
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return {"message": "Restaurant deleted successfully"}
