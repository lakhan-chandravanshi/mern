# Backend (Node.js + Express + MongoDB)

Instructions:
1. cd backend
2. npm install
3. create .env from .env.sample and set MONGO_URI and JWT_SECRET
4. npm run dev

APIs:
- POST /api/auth/register {name,email,password}
- POST /api/auth/login {email,password}
- POST /api/shops/ (auth) {name,description}
- PUT /api/shops/:id (auth) {name,description}
- GET /api/shops/ => returns shops with products
- POST /api/products/ (auth) {shopId,name,price,description}
- PUT /api/products/:id (auth) {name,price,description}
