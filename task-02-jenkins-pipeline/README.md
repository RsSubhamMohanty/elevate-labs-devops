# Task 2: Create a Simple Jenkins Pipeline for CI/CD

## Overview

This project demonstrates the setup and configuration of a Jenkins-based CI/CD pipeline to automate the build, testing, and deployment process of a Node.js application using Docker.

As part of my DevOps Internship at Elevate Labs, I configured Jenkins locally using Docker and created a declarative Jenkins pipeline using a `Jenkinsfile`.

## Objective

To set up a basic Jenkins pipeline that automates the application build and deployment process.

## Technologies Used

- **Jenkins** – CI/CD automation server
- **Docker Desktop** – Containerization platform
- **Docker** – Application image building and deployment
- **Git and GitHub** – Source code management
- **Node.js** – Application runtime
- **npm** – Dependency management and testing
- **Groovy** – Jenkins Pipeline syntax

## Project Structure

```text
task-02-jenkins-pipeline/
│
├── Jenkinsfile
└── README.md
```

## Jenkins Environment Setup

Jenkins was installed and configured locally using Docker.

The setup included:

- Running Jenkins using the official Jenkins LTS Docker image.
- Configuring the Jenkins administrator account.
- Installing the required Jenkins plugins.
- Configuring Git and GitHub integration.
- Installing Docker CLI inside the Jenkins container.
- Configuring Docker socket access to communicate with Docker Desktop.
- Installing Node.js and npm inside the Jenkins container.

Jenkins dashboard:

`http://localhost:8080`

## Jenkins Pipeline Implementation

Created a declarative `Jenkinsfile` containing the following stages:

### 1. Checkout

Retrieves the source code from the configured GitHub repository using:

```groovy
checkout scm
```

### 2. Build

Builds a Docker image for the Node.js application.

```bash
docker build -t elevate-labs-task-02:latest .
```

### 3. Test

Installs the application dependencies and executes automated tests.

```bash
npm ci
npm test
```

### 4. Deploy

Removes any previous container with the deployment name and starts a new Docker container.

```bash
docker rm -f elevate-labs-task-02 || true
```

The application container is configured to expose:

- Host port: 3001
- Container port: 3000

## Pipeline Configuration

The Jenkins pipeline is maintained in:

`task-02-jenkins-pipeline/Jenkinsfile`

The pipeline uses the existing Node.js application from Task 1:

`task-01-cicd-pipeline/`

This allows the same application to be reused for Jenkins-based CI/CD automation.

## Key Learnings

Through this task, I gained practical experience with:

- Understanding Jenkins architecture and configuration.
- Setting up Jenkins using Docker.
- Creating declarative Jenkins pipelines.
- Writing and understanding Jenkinsfiles.
- Integrating Jenkins with GitHub.
- Automating Docker image builds.
- Executing application tests through pipeline stages.
- Deploying applications using Docker containers.
- Understanding CI/CD automation using Jenkins.

## Conclusion

This task helped me understand how Jenkins can be used to automate software build, testing, and deployment workflows. It also provided practical experience in integrating Jenkins, GitHub, Node.js, and Docker.

## Internship Information

**Program:** DevOps Internship  
**Organization:** Elevate Labs  
**Task:** Task 2 – Create a Simple Jenkins Pipeline for CI/CD

---

**Building automated pipelines and strengthening my DevOps skills!** 🚀