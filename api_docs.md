# Restaurant & Hotel Booking Backend API

## Base URL

http://localhost:5000

## Authentication

POST /signup
POST /auth/login

## Restaurant

POST /api/restaurant
GET /api/restaurant
GET /api/restaurant/:id
PUT /api/restaurant/:id
PATCH /api/restaurant/:id/cancel

## Hotel

POST /api/hotel
GET /api/hotel
GET /api/hotel/:id
PUT /api/hotel/:id
PATCH /api/hotel/:id/cancel

## Admin

GET /api/admin/restaurant/pending
PATCH /api/admin/restaurant/:id/accept
PATCH /api/admin/restaurant/:id/reject

GET /api/admin/hotel/pending
PATCH /api/admin/hotel/:id/accept
PATCH /api/admin/hotel/:id/reject