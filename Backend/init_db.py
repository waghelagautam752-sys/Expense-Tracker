
from database import engine, Base
from model import Expense

Base.metadata.create_all(bind=engine)

print("Tables created successfully!")
