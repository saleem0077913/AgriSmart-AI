
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, ConfigDict
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Crop

router = APIRouter()


# ==============================
# CROP INPUT SCHEMA
# ==============================
class CropCreate(BaseModel):
    name: str
    area: float
    stage: str
    status: str


# ==============================
# CROP RESPONSE SCHEMA
# ==============================
class CropResponse(CropCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


# ==============================
# CROP LIST RESPONSE
# ==============================
class CropListResponse(BaseModel):
    count: int
    crops: list[CropResponse]


# ==============================
# GET ALL CROPS
# GET /api/crops/
# ==============================
@router.get("/", response_model=CropListResponse)
def get_crops(db: Session = Depends(get_db)):
    crops = db.query(Crop).all()

    return {
        "count": len(crops),
        "crops": crops
    }


# ==============================
# GET ONE CROP
# GET /api/crops/{crop_id}
# ==============================
@router.get("/{crop_id}", response_model=CropResponse)
def get_crop(
    crop_id: int,
    db: Session = Depends(get_db)
):
    crop = db.query(Crop).filter(Crop.id == crop_id).first()

    if crop is None:
        raise HTTPException(
            status_code=404,
            detail="Crop not found"
        )

    return crop


# ==============================
# ADD NEW CROP
# POST /api/crops/
# ==============================
@router.post(
    "/",
    response_model=CropResponse,
    status_code=201
)
def create_crop(
    crop_data: CropCreate,
    db: Session = Depends(get_db)
):
    crop = Crop(**crop_data.model_dump())

    db.add(crop)
    db.commit()
    db.refresh(crop)

    return crop


# ==============================
# EDIT / UPDATE CROP
# PUT /api/crops/{crop_id}
# ==============================
@router.put("/{crop_id}", response_model=CropResponse)
def update_crop(
    crop_id: int,
    crop_data: CropCreate,
    db: Session = Depends(get_db)
):
    crop = db.query(Crop).filter(Crop.id == crop_id).first()

    if crop is None:
        raise HTTPException(
            status_code=404,
            detail="Crop not found"
        )

    crop.name = crop_data.name
    crop.area = crop_data.area
    crop.stage = crop_data.stage
    crop.status = crop_data.status

    db.commit()
    db.refresh(crop)

    return crop


# ==============================
# DELETE CROP
# DELETE /api/crops/{crop_id}
# ==============================
@router.delete("/{crop_id}")
def delete_crop(
    crop_id: int,
    db: Session = Depends(get_db)
):
    crop = db.query(Crop).filter(Crop.id == crop_id).first()

    if crop is None:
        raise HTTPException(
            status_code=404,
            detail="Crop not found"
        )

    db.delete(crop)
    db.commit()

    return {
        "message": "Crop deleted successfully",
        "crop_id": crop_id
    }
