#!/bin/bash

# Build script for the enterprise application

# Build the backend
npm run build:backend

# Build the frontend
npm run build:frontend

# Display build completion message
echo "Build completed successfully."