# String Analyzer API

A robust REST API for analyzing and managing strings with advanced filtering capabilities, including natural language query support.

## Live Demo

The API is deployed and accessible at:
**https://string-analyzer-api-production-52ad.up.railway.app/**

## Features

- **Create String Analysis**: Store strings with computed properties (length, palindrome status, character frequency, SHA-256 hash, etc.)
- **Retrieve Strings**: Get individual strings or all stored strings
- **Advanced Filtering**: Filter strings by multiple criteria
- **Natural Language Queries**: Use plain English to filter strings (e.g., "all single word palindromic strings")
- **Delete Strings**: Remove strings from the system
- **Duplicate Detection**: Prevents storing duplicate strings

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js v5
- **Database**: MongoDB (Mongoose ODM)
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **Development**: Nodemon, ts-node

## Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database (local or cloud instance)
- Git

### Local Setup

1. **Clone the repository**
   ```bash
   git clone `https://github.com/Belladihno/string-analyzer-api.git`
   cd string-analyzer-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=9000
   MONGO_URI=mongodb+srv://<username>:<password>@backenddb.vw3ea.mongodb.net/STRING_ANALYZER?retryWrites=true&w=majority&appName=BackendDB
   ```

4. **Run the application**
   
   Development mode (with hot reload):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm run build
   npm start
   ```

5. **Access the API**
   
   The server will start at `http://localhost:9000`

## API Endpoints

### Base URL
```
Local: http://localhost:9000
Production: https://string-analyzer-api-production-52ad.up.railway.app/
```

### Endpoints

#### 1. Health Check
```http
GET /
```
Returns API status and version information.

#### 2. Create String
```http
POST /strings
Content-Type: application/json

{
  "value": "your string here"
}
```
**Response**: String analysis with computed properties.

#### 3. Get All Strings
```http
GET /strings
```
**Optional Query Parameters**:
- `is_palindrome` (boolean): Filter palindromes
- `min_length` (number): Minimum string length
- `max_length` (number): Maximum string length
- `word_count` (number): Exact word count
- `contains_character` (string): Single character to search for

**Example**:
```
GET /strings?is_palindrome=true&min_length=5
```

#### 4. Get String by Value
```http
GET /strings/:string_value
```
Retrieve a specific string's analysis.

#### 5. Natural Language Filter
```http
GET /strings/filter-by-natural-language?query=your natural language query
```
**Example Queries**:
- "all single word palindromic strings"
- "strings longer than 10 characters"
- "two word strings containing letter a"
- "palindromes with exactly 5 characters"

#### 6. Delete String
```http
DELETE /strings/:string_value
```
Removes the string from the system.

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NODE_ENV` | Environment mode (development/production) | No | development |
| `PORT` | Server port | No | 9000 |
| `MONGO_URI` | MongoDB connection string | Yes | - |

## Project Structure

```
string-analyzer-api/
├── src/
│   ├── @types/          # TypeScript interfaces
│   ├── config/          # Configuration files
│   ├── controller/      # Request handlers
│   ├── model/           # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.ts        # Entry point
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md
```

## Example Usage

### Create a String
```bash
curl -X POST https://string-analyzer-api-production-52ad.up.railway.app/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "racecar"}'
```

### Filter with Natural Language
```bash
curl "https://string-analyzer-api-production-52ad.up.railway.app/strings/filter-by-natural-language?query=single%20word%20palindromes"
```

### Get All Palindromes
```bash
curl "https://string-analyzer-api-production-52ad.up.railway.app/strings?is_palindrome=true"
```

## Response Examples

### String Analysis Response
```json
{
  "id": "abc123...",
  "value": "hello world",
  "properties": {
    "length": 11,
    "is_palindrome": false,
    "unique_characters": 8,
    "word_count": 2,
    "sha256_hash": "abc123...",
    "character_frequency_map": {
      "h": 1,
      "e": 1,
      "l": 3,
      "o": 2,
      " ": 1,
      "w": 1,
      "r": 1,
      "d": 1
    }
  },
  "created_at": "2025-10-21T12:00:00.000Z"
}
```

## Deployment

The application is deployed on Railway. To deploy your own instance:

1. Create a Railway account
2. Connect your GitHub repository
3. Add environment variables in Railway dashboard
4. Deploy automatically on push to main branch

## License

ISC

## Author

Abimbola Omisakin
