/**
 * API Documentation using Swagger.
 *
 * This documentation provides details about the available API endpoints of the enterprise application.
 * It includes information on request parameters, response formats, and error handling.
 */

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Enterprise Application API',
    version: '1.0.0',
    description: 'API documentation for the enterprise application featuring drag-and-drop UI builder, real-time collaboration, and more.',
  },
  paths: {
    '/api/applications': {
      get: {
        summary: 'Retrieve all applications',
        responses: {
          '200': {
            description: 'A list of applications',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Application'
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Create a new application',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Application'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Application created successfully'
          },
          '400': {
            description: 'Invalid input'
          }
        }
      }
    },
    '/api/users': {
      get: {
        summary: 'Retrieve all users',
        responses: {
          '200': {
            description: 'A list of users'
          }
        }
      },
      post: {
        summary: 'Create a new user',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/User'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'User created successfully'
          },
          '400': {
            description: 'Invalid input'
          }
        }
      }
    }
    // Additional endpoints...
  },
  components: {
    schemas: {
      Application: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The unique identifier for the application'
          },
          name: {
            type: 'string',
            description: 'The name of the application'
          }
          // Additional properties...
        }
      },
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The unique identifier for the user'
          },
          email: {
            type: 'string',
            description: 'The email of the user'
          }
          // Additional properties...
        }
      }
      // Additional schemas...
    }
  }
};

export default swaggerDocument;
