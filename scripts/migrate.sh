#!/bin/bash

# Database migration script for the enterprise application

# Run migrations using Knex.js
npx knex migrate:latest --knexfile ./knexfile.js

# Display migration completion message
echo "Database migrations completed successfully."