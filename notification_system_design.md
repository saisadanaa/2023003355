# Stage 1

## Core Actions
- Create notification
- Get notifications
- Mark notification as read
- Delete notification

## API Endpoints

### Create Notification
POST /notifications

Request:
{
  "studentId": 1042,
  "type": "Placement",
  "message": "Company shortlisted you"
}

Response:
{
  "notificationId": "123",
  "status": "created"
}

### Get Notifications
GET /notifications/{studentId}

Response:
[
 {
   "id":"1",
   "message":"Placement update",
   "isRead":false
 }
]

### Mark Read
PUT /notifications/{id}/read

### Real Time Design
- WebSockets for live notifications
- Queue for async processing
- Retry mechanism for failures

# Stage 2

## Database Choice
PostgreSQL

## Tables

students
- studentId
- name

notifications
- id
- studentId
- notificationType
- message
- isRead
- createdAt

Problems:
- Large volume
- Slow queries

Solutions:
- Indexing
- Partitioning
- Caching

# Stage 3

Problem:
Query scans too many rows.

Better Index:

CREATE INDEX idx_notifications
ON notifications(studentId,isRead,createdAt DESC);

Query for placement notifications:

SELECT *
FROM notifications
WHERE notificationType='Placement'
AND createdAt >= NOW() - INTERVAL '7 DAYS';

# Stage 4

Use:
- Redis cache
- Pagination
- Lazy loading

Tradeoff:
- More complexity
- Faster response

# Stage 5

Problems:
- Sequential processing
- Failure stops execution

Better:

Queue -> Workers -> Email/App Service

Use retries and dead letter queue.

# Stage 6

Priority Order:

Placement > Result > Event

Use heap / priority queue.

Top 10 notifications maintained using priority queue.