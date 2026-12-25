FROM python:3.11-slim

WORKDIR /app
RUN pip install --no-cache-dir flask flask-cors python-dotenv requests sqlalchemy psycopg2-binary gunicorn

COPY . .
EXPOSE 4000
CMD ["gunicorn", "--bind", "0.0.0.0:4000", "app:app"]
