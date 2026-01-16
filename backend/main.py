from fastapi import FastAPI, HTTPException
from db import (
    get_all_restaurants,
    get_restaurant_with_dishes,
    delete_restaurant,
    add_restaurant,
    update_restaurant,
)
from schemas import RestaurantOut, RestaurantCreate, RestaurantUpdate
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# get list of restaurants
@app.get("/restaurants")
def endpoint_get_all_restaurants() -> list[RestaurantOut]:
    return get_all_restaurants()


# get a restaurant by id with its dishes
@app.get("/restaurants/{restaurant_id}")
def endpoint_get_restaurant(restaurant_id: int) -> RestaurantOut:
    restaurant = get_restaurant_with_dishes(restaurant_id)
    if restaurant is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return restaurant


# delete a restaurant by id
@app.delete("/restaurants/{restaurant_id}")
def endpoint_delete_restaurant(restaurant_id: int):
    if not delete_restaurant(restaurant_id):
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return {"message": "Restaurant deleted successfully"}


# create a restaurant
@app.post("/restaurants")
def endpoint_new_restaurant(restaurant: RestaurantCreate) -> RestaurantOut:
    return add_restaurant(restaurant)


# update a restaurant
@app.put("/restaurabts/{restaurant_id}")
async def endpoint_update_restaurant(
    restaurant_id: int, restaurant: RestaurantUpdate
) -> RestaurantOut:
    updated_restaurant = update_restaurant(restaurant_id, restaurant)
    if updated_restaurant is None:
        raise HTTPException(status_code=404, detail="Restaurantnot found")
    return updated_restaurant


# delete a dish by id
# create a dish
# update a dish by id
