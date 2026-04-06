FROM python:3.12-slim AS base
WORKDIR /app
RUN pip install --no-cache-dir pip setuptools
COPY app/ai-engine/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY app/ai-engine/src ./src
COPY app/ai-engine/main.py ./main.py
COPY configs ./configs
ENV PYTHONPATH=/app
EXPOSE 8000
CMD ["uvicorn", "src.app:app", "--host", "0.0.0.0", "--port", "8000"]
