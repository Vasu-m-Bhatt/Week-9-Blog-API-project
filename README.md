# Blog API (Node.js + Express)

## Overview

This project is a simple RESTful API for a blogging platform built using Node.js and Express.
It supports CRUD operations for blog posts.

## Tech Stack

* Node.js
* Express.js
* Postman (API testing)

## Installation

1. Clone the repository
2. Install dependencies

```
npm install
```

3. Start the server

```
npm run dev
```

Server runs on:

```
http://localhost:5000
```

## API Endpoints

### Get all posts

```
GET /api/posts
```

### Create a post

```
POST /api/posts
```

Example body:

```
{
"title": "My First Post",
"content": "Hello Backend"
}
```

### Update a post

```
PUT /api/posts/:id
```

### Delete a post

```
DELETE /api/posts/:id
```

## Testing

API endpoints were tested using Postman.
