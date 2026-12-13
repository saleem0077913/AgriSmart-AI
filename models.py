from sqlalchemy import Column, Integer, String, Float, Boolean

from .database import Base


class Crop(Base):

    __tablename__ = "crops"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    area = Column(
        Float,
        nullable=False
    )

    stage = Column(
        String,
        nullable=False
    )

    status = Column(
        String,
        nullable=False
    )
    # ==============================
# USER MODEL
# ==============================

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    full_name = Column(String, nullable=False)

    email = Column(String, unique=True, index=True, nullable=False)

    hashed_password = Column(String, nullable=False)

    is_active = Column(Boolean, default=True)