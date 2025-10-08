# FastAPI
from fastapi import APIRouter, Body, HTTPException
# Repository
from app.features.users.infrastructure.UsersRepository import UsersRepository
# Application
from app.features.users.application.GetAllUsersUC import GetAllUsersUC
from app.features.users.application.GetUserByIdUC import GetUserByIdUC
from app.features.users.application.AddUserUC import AddUserUC
from app.features.users.application.ModifyUserUC import ModifyUserUC
from app.features.users.application.DeleteUserUC import DeleteUserUC
from app.features.users.application.ChangeStateUserUC import ChangeStateUserUC
# DTO
from app.features.users.DTOs.SendUsersDTO import SendUsersDTO
from app.features.users.DTOs.LoginDTO import LoginDTO

router = APIRouter()


def get_repository() -> UsersRepository:
    return UsersRepository()


@router.get("/GetAllUsers")
async def get_all_users(page_index: int, page_size: int):
    repository = get_repository()
    use_case = GetAllUsersUC(repository)
    return await use_case.execute_async(page_index, page_size)


@router.get("/GetUserById/{user_id}")
async def get_user_by_id(user_id: int):
    repository = get_repository()
    use_case = GetUserByIdUC(repository)
    return await use_case.execute_async(user_id)


@router.post("/AddUser")
async def add_user(user: SendUsersDTO):
    repository = get_repository()
    use_case = AddUserUC(repository)
    return await use_case.execute_async(user)


@router.post("/Login")
async def login(user: LoginDTO):
    repository = get_repository()
    result = await repository.login_user(user.correo, user.clave)
    if not result:
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")
    return result

# Alias en minúsculas por compatibilidad
@router.post("/login")
async def login_alias(user: LoginDTO):
    repository = get_repository()
    result = await repository.login_user(user.correo, user.clave)
    if not result:
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")
    return result


@router.put("/ModifyUser/{user_id}")
async def modify_user(user_id: int, user: SendUsersDTO):
    repository = get_repository()
    use_case = ModifyUserUC(repository)
    return await use_case.execute_async(user_id, user)


@router.delete("/DeleteUser/{user_id}")
async def delete_user(user_id: int):
    repository = get_repository()
    use_case = DeleteUserUC(repository)
    return await use_case.execute_async(user_id)


@router.patch("/ChangeStateUser/{user_id}")
async def change_state_user(
        user_id: int,
        new_state: bool = Body(...)
):
    repository = get_repository()
    use_case = ChangeStateUserUC(repository)
    return await use_case.execute_async(user_id, new_state)
