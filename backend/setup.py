from setuptools import setup, find_packages

setup(
    name="todo-backend",
    version="1.0.0",
    packages=find_packages(),
    install_requires=[
        "fastapi>=0.128.0",
        "uvicorn>=0.40.0",
        "sqlmodel>=0.0.31",
        "pydantic>=2.12.5",
        "pydantic-settings>=2.7.0",
        "python-dotenv>=1.2.1",
        "passlib[bcrypt]>=1.7.4",
        "python-jose[cryptography]>=3.3.0",
        "pytest>=9.0.2",
        "requests>=2.32.3"
    ],
    author="Todo App Team",
    description="Todo Application Backend",
    python_requires=">=3.7",
)