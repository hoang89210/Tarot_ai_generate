from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.services.storage import save_upload

router = APIRouter(prefix="/upload", tags=["upload"])


@router.post("")
async def upload_image(file: UploadFile = File(...)):
    try:
        url = await save_upload(file)
        return {"image_url": url}
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )
