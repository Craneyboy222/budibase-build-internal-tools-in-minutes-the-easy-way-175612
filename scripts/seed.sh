#!/bin/bash

# Database seeding script for the enterprise application

# Seed the database using Knex.js
npx knex seed:run --knexfile ./knexfile.js

# Display seeding completion message
echo "Database seeding completed successfully."