**Finance Dashboard Backend API**

A scalable and well-structured backend system for managing financial records with role-based access control and analytics APIs.

**Features**

- JWT-based Authentication (Register/Login)
- Role-Based Access Control (Admin, Analyst, Viewer)
- Financial Records Management (CRUD)
- Filtering (type, category, date range)
- Pagination support
- Dashboard APIs (summary, category-wise, trends)
- Input validation and error handling

**Tech Stack**

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (Authentication)
- bcrypt (Password hashing)

**Project Structure**

src/

controllers/

models/

routes/

middleware/

config/

utils/

server.js

**Setup Instructions**

**1\. Clone the repository**

git clone &lt;your-repo-link&gt;

cd finance-backend

**2\. Install dependencies**

npm install

**3\. Create .env file**

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

**4\. Run the server**

npm run dev

Server will run on:

<http://localhost:5000>

**Authentication APIs**

**Register**

POST /api/auth/register

**Login**

POST /api/auth/login

**Financial Records APIs**

**Create Record**

POST /api/records

**Get Records (with filters + pagination)**

GET /api/records?page=1&limit=5&type=income

**Update Record**

PATCH /api/records/:id

**Delete Record**

DELETE /api/records/:id

**Dashboard APIs**

**Summary**

GET /api/dashboard/summary

**Category-wise Summary**

GET /api/dashboard/category

**Monthly Trends**

GET /api/dashboard/trends

**Role-Based Access Control**

| **Role** | **Permissions**                      |
| -------- | ------------------------------------ |
| Viewer   | View data only                       |
| Analyst  | View records + analytics             |
| Admin    | Full access (CRUD + user management) |

**Postman Collection**

Download the collection from the repository:

postman/finance-backend.postman_collection.json

**How to Use**

- Open Postman
- Click Import
- Upload the collection file or paste the link
- Set the environment variable:

token = your_jwt_token

- Add header in protected routes:

Authorization: Bearer {{token}}

**Assumptions**

- Each user manages their own financial records
- Admin can access all records
- Authentication is required for protected routes

**Future Improvements**

- API Documentation using Swagger
- Deployment (Render / Railway)
- Unit and Integration Testing
- Rate limiting and security enhancements

**Conclusion**

This project demonstrates backend design principles including clean architecture, role-based access control, data modeling, and API development for a real-world finance dashboard system.
