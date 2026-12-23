# User Profile API

Machine Test 5 - File Upload + Profile API (CRUD + Multer + Static Serving)

Built using Node.js, Express, MongoDB (Mongoose), Multer and JWT.

## Features

- Register and login (password encrypted using bcrypt, JWT token on login)
- Create, get, update and delete profile
- Upload profile image using multer
- Only jpg / png images allowed (max 2MB)
- Image path stored in MongoDB
- Images served from the `uploads` folder as static files
- Centralized error middleware
- Same response format for every API

## Folder Structure

```
profile-api
├── config
│   └── db.js
├── controllers
│   ├── profileController.js
│   └── userController.js
├── middlewares
│   ├── authMiddleware.js
│   ├── errorMiddleware.js
│   └── multerMiddleware.js
├── models
│   ├── profileModel.js
│   └── userModel.js
├── routes
│   └── allRoutes.js
├── uploads
├── utils
│   └── customError.js
├── .env.example
├── index.js
└── package.json
```

## How to run

1. Clone the repo and install packages

```
npm install
```

2. Create a `.env` file in the root folder (see `.env.example`)

```
PORT=4000
DBCONNECTIONSTRING=mongodb://127.0.0.1:27017/profileDB
JWTSECRET=your_secret_key
```

3. Start the server

```
npm start
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /register | No | Register user (username, email, password) |
| POST | /login | No | Login and get token |
| POST | /profile | Yes | Create profile (form-data: fullName, phone, bio, profileImage) |
| GET | /profiles | Yes | Get all profiles |
| GET | /profile/:id | Yes | Get single profile |
| PUT | /profile/:id | Yes | Update profile (form-data, image optional) |
| DELETE | /profile/:id | Yes | Delete profile |

## Testing with Postman

A Postman collection is included in the repo: `Profile-API.postman_collection.json`

1. Open Postman, click **Import** and select the file
2. Run **Register**, then **Login** (token is saved automatically)
3. In **Create Profile**, go to Body and choose an image for `profileImage`, then send (profile id is saved automatically)
4. Now run Get All Profiles, Get Profile, Update Profile and Delete Profile

For protected routes add the token in header:

```
Authorization: Bearer <token>
```

Uploaded image can be viewed in browser using the path saved in db:

```
http://localhost:4000/uploads/Image-1797999257365-avatar.png
```

## Response Format

Success

```json
{
  "success": true,
  "message": "Profile created successfully",
  "data": {}
}
```

Error

```json
{
  "success": false,
  "message": "Only jpg and png images are allowed",
  "data": null
}
```

## Status Codes Used

- 200 - success
- 201 - created
- 400 - bad request (missing fields, invalid id, wrong file type, file too large)
- 401 - unauthorized (no token, invalid token, not the owner of profile)
- 404 - not found
- 500 - server error
