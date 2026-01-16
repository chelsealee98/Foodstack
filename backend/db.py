from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker, joinedload
from schemas import RestaurantOut, DishOut, RestaurantCreate, RestaurantUpdate
from db_models import DBRestaurant


DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/restaurants"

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


def add_restaurant(restaurant_data: RestaurantCreate) -> RestaurantOut:
    with SessionLocal() as session:
        db_restaurant = DBRestaurant(**restaurant_data.model_dump())
        # convert pydantic model into sqlalchemy object so it can be added to database
        session.add(db_restaurant)
        session.commit()
        session.refresh(db_restaurant)
    # can remove after makingg cuisine_name optional in pydantic model:
    # db_restaurant = (
    #     session.query(DBRestaurant)
    #     .options(joinedload(DBRestaurant.cuisine), joinedload(DBRestaurant.dishes))
    #     .filter(DBRestaurant.id == db_restaurant.id)
    #     .one()
    # )
    # fetch restaurant including its related objects (cuisine and dishes) into a single query
    # initial db_restaurant object doesnt have cuisine or dishes loaded so if you try to access db_restaurant.cuisine.name
    # or db_restaurant.dishes it wont work
    # so this is needed if you want to return cuisine_name or favorite_dishes immediately
    return RestaurantOut(
        # convert sqlalchemy object back into pydantic model for fastAPI to return as JSON
        id=db_restaurant.id,
        name=db_restaurant.name,
        cuisine_id=db_restaurant.cuisine_id,
        price=db_restaurant.price,
        city=db_restaurant.city,
        image_url=db_restaurant.image_url,
        # cuisine_name=db_restaurant.cuisine.name,
        # favorite_dishes=[
        #     DishOut(id=dish.id, name=dish.name) for dish in db_restaurant.dishes
        # ],
    )


def update_restaurant(
    restaurant_id: int, restaurant: RestaurantUpdate
) -> RestaurantOut | None:
    with SessionLocal() as session:
        stmt = select(DBRestaurant).where(DBRestaurant.id == restaurant_id)
        db_restaurant = session.scalar(stmt)
        if db_restaurant is None:
            return None
        if restaurant.name is not None:
            db_restaurant.name = restaurant.name
        if restaurant.cuisine_id is not None:
            db_restaurant.cuisine_id = restaurant.cuisine_id
        if restaurant.price is not None:
            db_restaurant.price = restaurant.price
        if restaurant.city is not None:
            db_restaurant.city = restaurant.city
        if restaurant.image_url is not None:
            db_restaurant.image_url = restaurant.image_url

        session.commit()
        session.refresh(db_restaurant)

        return RestaurantOut(
            id=db_restaurant.id,
            name=db_restaurant.name,
            cuisine_id=db_restaurant.cuisine_id,
            price=db_restaurant.price,
            city=db_restaurant.city,
            image_url=db_restaurant.image_url,
            cuisine_name=db_restaurant.cuisine.name,
            favorite_dishes=[
                DishOut(id=dish.id, name=dish.name) for dish in db_restaurant.dishes
            ],
        )
