from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker, joinedload
from schemas import RestaurantOut, DishOut
from db_models import DBRestaurant
from fastapi import HTTPException

DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/testingdatabase"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)


def get_all_restaurants() -> list[RestaurantOut]:
    with SessionLocal() as session:
        stmt = select(DBRestaurant)
        restaurant_objects = session.scalars(stmt).all()
        restaurants: list[RestaurantOut] = []
        for restaurant in restaurant_objects:
            result = RestaurantOut(
                id=restaurant.id,
                name=restaurant.name,
                cuisine_id=restaurant.cuisine_id,
                price=restaurant.price,
                city=restaurant.city,
                image_url=restaurant.image_url,
                cuisine_name=restaurant.cuisine.name,
            )
            restaurants.append(result)
    return restaurants


def get_restaurant_with_dishes(restaurant_id: int) -> RestaurantOut | None:
    with SessionLocal() as session:
        stmt = (
            select(DBRestaurant)
            .options(joinedload(DBRestaurant.dishes), joinedload(DBRestaurant.cuisine))
            .where(DBRestaurant.id == restaurant_id)
        )

        restaurant = session.scalar(stmt)
        if restaurant is None:
            return None

        return RestaurantOut(
            id=restaurant.id,
            name=restaurant.name,
            cuisine_id=restaurant.cuisine_id,
            price=restaurant.price,
            city=restaurant.city,
            image_url=restaurant.image_url,
            cuisine_name=restaurant.cuisine.name,
            favorite_dishes=[
                DishOut(id=dish.id, name=dish.name) for dish in restaurant.dishes
            ],
        )


def delete_restaurant(restaurant_id: int) -> bool:
    with SessionLocal() as session:
        stmt = select(DBRestaurant).where(DBRestaurant.id == restaurant_id)
        restaurant_object = session.scalar(stmt)
        if restaurant_object is None:
            return False
        session.delete(restaurant_object)
        session.commit()
        return True
