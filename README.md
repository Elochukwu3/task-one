# String Analyzer API

## Overview
The String Analyzer API is a RESTful service designed to analyze strings and provide various properties and functionalities related to string manipulation. This API allows users to store, retrieve, filter, and delete strings while also providing insights into their characteristics.

## Features
- Analyze strings for properties such as length, palindrome status, unique character count, word count, SHA-256 hash, and character frequency.
- Store and retrieve strings with their analyzed properties.
- Filter strings based on natural language queries.
- Delete specific strings from the storage.

## Endpoints
- **POST /strings**: Analyze and store a new string.
- **GET /strings/{string_value}**: Retrieve properties of a specific string.
- **GET /strings**: Retrieve all stored strings with optional filtering.
- **GET /strings/filter-by-natural-language**: Filter strings based on natural language queries.
- **DELETE /strings/{string_value}**: Remove a specific string from storage.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd string-analyzer-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env` file and configure your environment variables.

4. Run the application:
   ```
   npm start
   ```

## Testing
To run the tests, use the following command:
```
npm test
```

## Dependencies
- Express: Web framework for Node.js
- Jest: Testing framework for JavaScript
- dotenv: Module to load environment variables from a `.env` file

## License
This project is licensed under the MIT License.