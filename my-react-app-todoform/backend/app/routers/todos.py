

# IMPORTS


from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, Schemas as schemas



# TODO ROUTER CONFIGURATION


router = APIRouter(
    prefix="/todos",
    tags=["Todos"]
)



# CREATE TODO


@router.post("/", response_model=schemas.TodoResponse,
             status_code=status.HTTP_201_CREATED)
def create_todo(todo: schemas.TodoCreate, db: Session = Depends(get_db)):

    # Create a new database object
    new_todo = models.Todo(
        title=todo.title,
        #description=todo.description
    )

    # Save the task
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)

    return new_todo



# GET ALL TODOS


@router.get("/", response_model=list[schemas.TodoResponse])
def get_todos(db: Session = Depends(get_db)):

    # Get all tasks from database
    todos = db.query(models.Todo).all()

    return todos



# GET TODO BY ID


@router.get("/{todo_id}", response_model=schemas.TodoResponse)
def get_todo(todo_id: int, db: Session = Depends(get_db)):

    # Search for task using ID
    todo = db.query(models.Todo).filter(
        models.Todo.id == todo_id
    ).first()

    # Check if task exists
    if todo is None:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    return todo



# UPDATE TODO


@router.put("/{todo_id}", response_model=schemas.TodoResponse)
def update_todo(
    todo_id: int,
    todo_data: schemas.TodoUpdate,
    db: Session = Depends(get_db)
):

    # Find existing task
    todo = db.query(models.Todo).filter(
        models.Todo.id == todo_id
    ).first()

    if todo is None:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    # Get only the fields sent by the client
    update_data = todo_data.model_dump(exclude_unset=True)

    # Do not allow null for required fields
    if "title" in update_data and update_data["title"] is None:
        raise HTTPException(status_code=422, detail="Title cannot be null")

    if "completed" in update_data and update_data["completed"] is None:
        raise HTTPException(status_code=422, detail="Completed cannot be null")

    # Update task fields
    for key, value in update_data.items():
        setattr(todo, key, value)

    # Save changes
    db.commit()
    db.refresh(todo)

    return todo



# DELETE TODO


@router.delete("/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):

    # Find task
    todo = db.query(models.Todo).filter(
        models.Todo.id == todo_id
    ).first()

    if todo is None:
        raise HTTPException(
            status_code=404,
            detail="Todo not found"
        )

    # Delete task
    db.delete(todo)
    db.commit()

    return {
        "message": "Todo deleted successfully"
    }
