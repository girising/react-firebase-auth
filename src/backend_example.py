"""
FastAPI backend example — verifying Firebase JWTs server-side.

This shows how the backend validates the token the frontend sends
in the Authorization: Bearer <token> header.
"""
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import firebase_admin
from firebase_admin import auth, credentials

app = FastAPI()
security = HTTPBearer()

# Initialize Firebase Admin SDK once at startup
# In production, load credentials from an environment variable
cred = credentials.Certificate("serviceAccount.json")
firebase_admin.initialize_app(cred)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    """
    Dependency that verifies the Firebase ID token from the Authorization header.

    Firebase Admin SDK checks:
      - Token signature (signed by Google)
      - Token expiry
      - Token audience matches your Firebase project
    """
    token = credentials.credentials
    try:
        decoded = auth.verify_id_token(token)
        return decoded  # { uid, email, name, picture, ... }
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )


@app.get("/api/me")
def get_me(user: dict = Depends(get_current_user)):
    """Protected endpoint — returns the verified user's profile."""
    return {
        "uid":   user["uid"],
        "email": user.get("email"),
        "name":  user.get("name"),
    }
