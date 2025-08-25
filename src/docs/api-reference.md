# API Reference

This document serves as a comprehensive reference for developers integrating with the enterprise application API.

## Overview

The API allows for interaction with the enterprise application, enabling operations such as creating applications, managing users, and configuring integrations.

## Authentication

- **Method:** OAuth 2.0
- **Token Type:** JWT
- **Scopes:**
  - `read`: Access to read data
  - `write`: Access to modify data

## Endpoint Details

### Applications

#### GET /api/applications
- **Description:** Retrieve a list of all applications.
- **Query Parameters:**
  - `limit`: Maximum number of applications to return.
  - `offset`: Number of applications to skip before starting to collect the result set.
- **Response Codes:**
  - `200 OK`: Success with data
  - `401 Unauthorized`: Missing or invalid authentication

#### POST /api/applications
- **Description:** Create a new application.
- **Request Body:**
  - `name` (string): The name of the application.
  - `description` (string): A brief description of the application.
- **Response Codes:**
  - `201 Created`: Application successfully created
  - `400 Bad Request`: Invalid input
  - `401 Unauthorized`: Missing or invalid authentication

### Users

#### GET /api/users
- **Description:** Retrieve a list of all users.
- **Response Codes:**
  - `200 OK`: Success with data
  - `401 Unauthorized`: Missing or invalid authentication

#### POST /api/users
- **Description:** Create a new user.
- **Request Body:**
  - `email` (string): Email address of the user.
  - `role` (string): Role assigned to the user.
- **Response Codes:**
  - `201 Created`: User successfully created
  - `400 Bad Request`: Invalid input
  - `401 Unauthorized`: Missing or invalid authentication

## Error Handling

The API provides structured error responses with the following format:

```json
{
  "error": "error_code",
  "message": "A detailed message about the error."
}
```

## Rate Limiting

The API imposes rate limits on requests to protect against abuse. Standard limits are applied per endpoint and may vary based on subscription level.

## Changelog

- **v1.0.0:** Initial release with core features and endpoints.

For additional information, refer to our [User Guide](./user-guide.md) and [OpenAPI Specification](./openapi.yaml).
