# Assignment 5: Student Records REST API

Node.js, Express and MongoDB (Mongoose).

## Setup

1. Install Node.js 18+ and either run MongoDB locally or create a MongoDB Atlas cluster.
2. `npm install`
3. `cp .env.example .env` (Windows: `copy .env.example .env`) and set `MONGO_URI`.
4. `npm start`

## Student fields

| Field | Type | Rules |
|---|---|---|
| name | String | required |
| email | String | required, unique |
| age | Number | required, minimum 18 |
| course | String | required |
| enrollmentDate | Date | defaults to now |

## API

| Method | Route | Purpose |
|---|---|---|
| POST | `/students` | Create (201) |
| GET | `/students?minAge=20` | List, optional minimum age |
| GET | `/students/:id` | Fetch one |
| PUT | `/students/:id` | Update using `$set` |
| DELETE | `/students/:id` | Delete |

Errors: 400 for invalid ID, invalid data or duplicate email; 404 when not found.

```bash
curl -X POST http://localhost:5000/students -H "Content-Type: application/json" \
  -d '{"name":"Asha","email":"asha@example.com","age":21,"course":"BCA"}'
curl "http://localhost:5000/students?minAge=20"
curl -X PUT http://localhost:5000/students/STUDENT_ID -H "Content-Type: application/json" -d '{"age":22}'
curl -X DELETE http://localhost:5000/students/STUDENT_ID
```

On Windows, use Postman or Thunder Client for these requests.

## Push to GitHub

Create an empty repository on GitHub, then run inside this folder:

```bash
git init
git add .
git commit -m "Student records REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-records-api.git
git push -u origin main
```

`.gitignore` keeps `node_modules` and `.env` out of the repository.
