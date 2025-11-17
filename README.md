# Travel Booking System - Kubernetes Deployment

This project demonstrates deploying a full-stack travel booking system using Kubernetes, Helm, and Ingress.

## Components
- Frontend: React App
- Backend: Node.js API
- Deployment: Helm Charts + Kubernetes

## Steps
1. Build Docker images
2. Push to Docker Hub
3. Deploy using Helm

## Commands
```bash
kubectl create namespace travel
helm install travel-booking ./helm-chart -n travel
kubectl get all -n travel
```
