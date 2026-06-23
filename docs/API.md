# API Documentation

## Base URL

```
https://minecrafthub.com/api
```

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints Reference

### Versions

#### List Versions
```
GET /versions?page=1&limit=20&edition=JAVA&releaseType=RELEASE
```

**Query Parameters**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20, max: 100)
- `edition` (string): JAVA or BEDROCK
- `releaseType` (string): SNAPSHOT, PRE_RELEASE, RELEASE, BETA

**Response**
```json
{
  "data": [
    {
      "id": "uuid",
      "versionNumber": "1.21",
      "edition": "JAVA",
      "releaseType": "RELEASE",
      "releaseDate": "2024-06-13T00:00:00Z",
      "description": "...",
      "highlights": ["feature1", "feature2"]
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "pageSize": 20,
    "totalPages": 8
  }
}
```

#### Get Version Details
```
GET /versions/:id
```

### Records

#### List World Records
```
GET /records?page=1&category=ANY_PERCENT&limit=20
```

**Query Parameters**
- `page` (number): Page number
- `category` (string): ANY_PERCENT, GLITCHLESS, RANDOM_SEED, etc.
- `playerId` (string): Filter by player
- `limit` (number): Items per page

**Response**
```json
{
  "data": [
    {
      "id": "uuid",
      "player": "dream",
      "category": "ANY_PERCENT",
      "timeMs": 342000,
      "timeDisplay": "5:42",
      "date": "2024-01-15T00:00:00Z",
      "version": "1.21",
      "seed": "seed123",
      "videoUrl": "https://youtube.com/watch?v=...",
      "isWorldRecord": true
    }
  ],
  "pagination": { ... }
}
```

### Tournaments

#### List Tournaments
```
GET /tournaments?page=1&status=UPCOMING
```

**Query Parameters**
- `status` (string): UPCOMING, ONGOING, COMPLETED, CANCELLED
- `page` (number): Page number
- `limit` (number): Items per page

**Response**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Minecraft Championship 35",
      "slug": "mcc-35",
      "date": "2024-07-20T00:00:00Z",
      "location": "Online",
      "organizer": "Noxcrew",
      "prizePool": 50000,
      "currency": "USD",
      "status": "UPCOMING",
      "teams": [...],
      "standings": {...}
    }
  ],
  "pagination": { ... }
}
```

### Wiki

#### Search Wiki
```
GET /wiki?category=Blocks&search=diamond
```

**Query Parameters**
- `category` (string): Blocks, Items, Mobs, Biomes, etc.
- `search` (string): Search query
- `page` (number): Page number
- `limit` (number): Items per page

**Response**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Diamond Ore",
      "slug": "diamond-ore",
      "category": "Blocks",
      "summary": "...",
      "content": "...",
      "viewCount": 1500,
      "meta": {
        "type": "BLOCK",
        "image": "url",
        "drops": {...}
      }
    }
  ],
  "pagination": { ... }
}
```

### Search

#### Global Search
```
GET /search?q=dream&type=PLAYER,RECORD
```

**Query Parameters**
- `q` (string): Search query (min 2 chars)
- `type` (string): Comma-separated: VERSION, RECORD, PLAYER, TOURNAMENT, WIKI

**Response**
```json
{
  "data": [
    {
      "type": "PLAYER",
      "id": "uuid",
      "title": "dream",
      "description": "Speedrunner",
      "url": "/records?player=uuid"
    }
  ]
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Server Error

## Rate Limiting

- 60 requests per minute (public)
- 600 requests per minute (authenticated)

## Error Response

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

## Pagination

All list endpoints support pagination:

```json
{
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 1,
    "pageSize": 20,
    "totalPages": 8
  }
}
```
