# URL Shortener Microservice

A simple URL Shortener microservice that converts long URLs into short ones and redirects users to the original address.

## Features

- Shorten any valid URL.

- Redirect users using the generated short URL.

- Validate input URLs to ensure they are valid and reachable.

## Endpoints
Creates a shortened URL.
```
POST /api/shorturl
```
Request Body (JSON or form-urlencoded):
```
{
  "url": "https://www.example.com"
}
```

Successful Response:
```
{
  "original_url": "https://www.example.com",
  "short_url": 1
}
```

Invalid URL Response:
```
{
  "error": "invalid url"
}
```
Redirects to the original URL associated with the provided short URL ID.
```
GET /api/shorturl/:short_url
```

Example:
```
GET /api/shorturl/1
```

Redirects the user to:

`https://www.example.com`

## Installation and Usage

Clone the repository:
```
git clone https://github.com/gamma1711/URL-Shortener-Microservice.git
cd URL-Shortener-Microservice
```

Install dependencies:
```
npm install
```

Start the server:
```
npm start
```

The app will run by default on:
```
http://localhost:3000
```
## Technologies Used

- Node.js

- Express.js

- DNS Module for URL validation

## License

This project is licensed under the MIT License.