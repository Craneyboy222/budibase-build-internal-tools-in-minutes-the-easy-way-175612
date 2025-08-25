#!/bin/bash

# Deployment script for the enterprise application

# Build the Docker image
docker build -t enterprise-app .

# Push the Docker image to the registry
docker tag enterprise-app:latest registry.example.com/enterprise-app:latest
docker push registry.example.com/enterprise-app:latest

# Apply Kubernetes configurations
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Confirm deployment status
kubectl rollout status deployment/enterprise-app

# Display successful deployment message
echo "Deployment completed successfully."