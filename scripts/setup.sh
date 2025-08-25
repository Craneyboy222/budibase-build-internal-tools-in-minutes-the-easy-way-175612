#!/bin/bash

# Setup script for the enterprise application

# Ensure all required packages are installed
npm install

# Run initial database migrations
./scripts/migrate.sh

# Seed the database with initial data
./scripts/seed.sh

# Build the application
./scripts/build.sh

# Perform initial tests
./scripts/test.sh

# Display successful setup message
echo "Setup completed successfully."