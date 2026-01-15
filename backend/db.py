from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from schemas import RestaurantOut
from db_models import DBRestaurant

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
