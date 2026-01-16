from sqlalchemy import ForeignKey
from sqlalchemy.orm import (
    # declarative_base,
    DeclarativeBase,
    Mapped,
    mapped_column,
    relationship,
)


class Base(DeclarativeBase):
    pass


class DBRestaurant(Base):
    __tablename__ = "restaurants"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()
    cuisine_id: Mapped[int] = mapped_column(ForeignKey("cuisines.id"))
    cuisine: Mapped["DBCuisine"] = relationship(back_populates="restaurants")
    price: Mapped[int] = mapped_column()
    city: Mapped[str] = mapped_column()
    image_url: Mapped[str] = mapped_column()

    dishes: Mapped[list["DBDish"]] = relationship(
        "DBDish", back_populates="restaurant", cascade="all, delete-orphan"
    )
    # if restaurant is deleted, all its dishes are deleted too


class DBDish(Base):
    __tablename__ = "dishes"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()
    restaurant_id: Mapped[int] = mapped_column(ForeignKey("restaurants.id"))
    restaurant: Mapped["DBRestaurant"] = relationship(back_populates="dishes")


class DBCuisine(Base):
    __tablename__ = "cuisines"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()
    restaurants: Mapped[list["DBRestaurant"]] = relationship(back_populates="cuisine")


# one to many. one cuisine can have many restaurants
