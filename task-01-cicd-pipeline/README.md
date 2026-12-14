# Task 1: Automate Code Deployment Using CI/CD Pipeline

## Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline for a Node.js application using GitHub Actions and Docker.

As part of my DevOps Internship at Elevate Labs, I developed an automated workflow to build, test, containerize, and publish a Docker image whenever code changes are pushed to the GitHub repository.

## Objective

To automate the application build, testing, and Docker image publishing process using CI/CD practices.

## Technologies Used

- **Node.js** – Application runtime
- **Git and GitHub** – Version control and source code management
- **GitHub Actions** – CI/CD automation
- **Docker** – Application containerization
- **Docker Hub** – Docker image registry
- **Jest** – Automated application testing

## Project Structure

```text
task-01-cicd-pipeline/
│
├── src/
├── tests/
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

The GitHub Actions workflow is maintained at:

```text
.github/workflows/main.yml
```

## Implementation

### 1. Application Setup

Created a Node.js application with the following endpoints:

- `/` – Application welcome message
- `/health` – Application health check
- `/api/info` – Application information

### 2. Automated CI/CD Workflow

Configured GitHub Actions to execute the following stages:

1. **Checkout:** Retrieves the source code from GitHub.
2. **Setup Node.js:** Configures the Node.js environment.
3. **Install Dependencies:** Installs project dependencies using `npm ci`.
4. **Run Tests:** Executes automated tests using Jest.
5. **Docker Build:** Builds the application Docker image.
6. **Docker Hub Authentication:** Authenticates using GitHub repository secrets.
7. **Docker Image Push:** Publishes Docker images to Docker Hub.

### 3. Docker Image Management

Configured Docker Hub integration to publish two image tags:

- `latest`
- `sha-<commit-sha>`

Docker Hub repository:

`rssubham1830/elevate-labs-task-01`

GitHub Actions uses repository secrets for Docker Hub authentication rather than storing credentials directly in the workflow.

## Testing and Results

The application tests were executed successfully.

**Test results:**

```text
Test Suites: 1 passed
Tests:       3 passed
```

The GitHub Actions workflow completed successfully, confirming that the automated CI/CD workflow executed without errors.

## Key Learnings

Through this task, I gained practical experience with:

- Understanding CI/CD fundamentals.
- Automating application builds using GitHub Actions.
- Writing and executing automated tests.
- Containerizing Node.js applications using Docker.
- Publishing Docker images to Docker Hub.
- Managing CI/CD credentials using GitHub Secrets.
- Understanding automated software delivery workflows.

## Conclusion

This project provided hands-on experience in implementing a CI/CD pipeline and understanding how automation improves the consistency and reliability of software delivery.

## Internship Information

**Program:** DevOps Internship  
**Organization:** Elevate Labs  
**Task:** Task 1 – Automate Code Deployment Using CI/CD Pipeline

---

**Learning by building and automating software delivery!** 🚀