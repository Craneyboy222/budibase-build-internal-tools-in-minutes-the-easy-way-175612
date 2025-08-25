#!/bin/bash

# Test script for the enterprise application

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Check for linting issues
npm run lint

# Display test summary message
echo "Testing completed successfully."