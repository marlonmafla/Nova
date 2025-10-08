# Python
import time
# FastAPI
from fastapi import APIRouter
# Cloudinary
import cloudinary.uploader
# Settings
from app.core.settings import settings
# DTOs
from app.shared.DTOs.SignatureRequestDTO import SignatureRequest
# Exceptions
from app.shared.exceptions.general.SignatureException import SignatureException

router = APIRouter()


@router.post("/SignUpload")
async def sign_upload(signature_request: SignatureRequest):
    try:
        timestamp = int(time.time())

        params_to_sign = {
            "timestamp": timestamp,
            "folder": signature_request.folder
        }

        if signature_request.public_id:
            params_to_sign["public_id"] = signature_request.public_id

        signature = cloudinary.utils.api_sign_request(
            params_to_sign,
            settings.cloudinary_api_secret
        )

        return {
            "timestamp": timestamp,
            "signature": signature,
            "api_key": settings.cloudinary_api_key,
            "cloud_name": settings.cloudinary_cloud_name,
            "folder": signature_request.folder,
            "public_id": signature_request.public_id
        }

    except Exception as e:
        raise SignatureException(detail="Error guardando la imagen")
