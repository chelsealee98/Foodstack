from pydantic import BaseModel, ConfigDict


# class MyBaseModel(BaseModel):
#     """
#     By creating our own base model
#     we can add the from_attributes config
#     which allows us to use model_validate on any
#     of our pydantic models
#     """

#     model_config = ConfigDict(from_attributes=True)


class RestaurantCreate(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    name: str
    cuisine_id: int
    price: int
    city: str
    image_url: str


class RestaurantOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    cuisine_id: int
    price: int
    city: str
    image_url: str
    cuisine_name: str


class DishCreate(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    name: str


class DishOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
