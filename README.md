# Backend – World Cities API

Simple Node.js + Express backend that serves an array of items (world cities) through several API endpoints.

The backend mirrors the behaviour of the Vue.js frontend: a current item, next/previous navigation and direct access by index.

## Project structure

```text
backend/
├─ data/
│  └─ cities.js
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md
```

## Data

The file `data/cities.js` exports an array called `items`.  
Each object has at least three properties:

- `title`: city name  
- `desc`: short description  
- `img`: URL to a free image

You can change this data to match any topic you want (sports, movies, games, etc.).

## Installation

1. Open a terminal in the `backend` folder.
2. Install dependencies:

```bash
npm install
```

This installs:

- `express`
- `cors`
- `nodemon` (dev dependency)

## Running the server

### Production mode

```bash
npm start
```

### Development mode (with auto‑reload)

```bash
npm run dev
```

The server listens on:

```
http://localhost:3000
```

## API endpoints

All responses include:

- `index`: current item index  
- `item`: the item object  
- `total`: total number of items  

### `GET /item`

Returns the current item.

### `GET /item/next`

Moves to the next item.  
If the current item is the last one, it wraps to the first item.

### `GET /item/prev`

Moves to the previous item.  
If the current item is the first one, it wraps to the last item.

### `GET /item/:id`

Returns the item at the given index and updates the current index.  

- `:id` must be between `0` and `total - 1`.  
- Returns `400` if the index is invalid.

Example:

```bash
curl http://localhost:3000/item/2
```

## Testing

You can test the endpoints with:

- A web browser (for simple GET requests)
- Postman, Insomnia, Hoppscotch or any other API client

Examples:

- `http://localhost:3000/item`
- `http://localhost:3000/item/next`
- `http://localhost:3000/item/prev`
- `http://localhost:3000/item/0`

## GitHub submission

The repository should contain:

- `data/` folder
- `server.js`
- `package.json`
- `.gitignore`
- `README.md`

Push the project to GitHub, then submit **only the GitHub link** on Moodle.
List all student names in the Moodle comment section.
