# Task 3: Infrastructure as Code (IaC) with Terraform

## Overview

This project demonstrates Infrastructure as Code (IaC) by provisioning and managing a local Docker container using Terraform.

As part of my DevOps Internship at Elevate Labs, I used Terraform to automate the creation of a Docker image and an Nginx container, demonstrating how infrastructure can be defined, provisioned, verified, and managed through configuration files.

## Objective

To provision a local Docker container using Terraform and understand the fundamentals of Infrastructure as Code.

## Technologies Used

- **Terraform** – Infrastructure provisioning and management
- **Docker Desktop** – Local container environment
- **Docker Provider** – `kreuzwerker/docker`
- **Nginx** – Web server running inside the container
- **PowerShell** – Command-line execution environment

## Project Structure

```text
task-03-terraform-iac/
│
├── main.tf
├── README.md
├── execution-plan.txt
├── state-list.txt
├── container-state.txt
├── docker-container-status.txt
│
└── screenshots/
```

## Infrastructure Configuration

The Terraform configuration in `main.tf` defines the Docker provider and provisions the following resources:

| Resource | Configuration |
|---|---|
| Docker Image | nginx:latest |
| Container Name | terraform-nginx-task3 |
| Internal Port | 80 |
| External Port | 8081 |
| Network Mode | Bridge |

The Nginx web server was accessible locally at:

**http://localhost:8081**

## Implementation Steps

### 1. Terraform Initialization

Initialized the Terraform working directory and downloaded the required Docker provider.

```powershell
terraform init
```

### 2. Configuration Validation

Validated the Terraform configuration.

```powershell
terraform validate
```

### 3. Infrastructure Planning

Generated an execution plan to preview the infrastructure changes before provisioning.

```powershell
terraform plan
```

**Initial execution plan:**

```text
Plan: 2 to add, 0 to change, 0 to destroy.
```

### 4. Infrastructure Provisioning

Applied the Terraform configuration to create the Docker image and container.

```powershell
terraform apply
```

**Execution result:**

```text
Apply complete! Resources: 2 added, 0 changed, 0 destroyed.
```

### 5. Container Verification

Verified the running Docker container.

```powershell
docker ps --filter "name=terraform-nginx-task3"
```

Verified the Nginx web server using:

```powershell
Invoke-WebRequest http://localhost:8081
```

**HTTP response:** `200 OK`

### 6. Terraform State Management

Listed the resources managed by Terraform.

```powershell
terraform state list
```

**Output:**

```text
docker_container.nginx
docker_image.nginx
```

Inspected the container's Terraform state:

```powershell
terraform state show docker_container.nginx
```

The state confirmed the container ID, image, network configuration, and port mapping.

## Execution Logs

The following files contain the generated execution evidence:

| File | Description |
|---|---|
| `execution-plan.txt` | Terraform execution plan output |
| `state-list.txt` | List of Terraform-managed resources |
| `container-state.txt` | Detailed Docker container state |
| `docker-container-status.txt` | Docker container status and port mapping |

## Screenshots

Screenshots documenting Terraform initialization, execution planning, successful provisioning, Docker container status, and Nginx web server verification are maintained in the `screenshots/` directory.

## Infrastructure Cleanup

After successful deployment and verification, the Terraform-managed infrastructure was destroyed using:

```powershell
terraform destroy
```

**Execution result:**

```text
Destroy complete! Resources: 2 destroyed.
```

### Cleanup Verification

The cleanup process was verified using the following commands:

**1. Check Docker containers:**

```powershell
docker ps -a --filter "name=terraform-nginx-task3"
```

The container was successfully removed.

**2. Verify Terraform state:**

```powershell
terraform state list
```

No Terraform-managed resources remained in the state.

**3. Verify application availability:**

```powershell
Invoke-WebRequest http://localhost:8081 -UseBasicParsing
```

The connection failed as expected because the Nginx container had been removed.

This confirms successful infrastructure provisioning, verification, and cleanup using Terraform.

## Key Learnings

Through this task, I gained practical experience with:

- Understanding Infrastructure as Code (IaC).
- Working with Terraform providers and resources.
- Provisioning Docker containers using Terraform.
- Understanding `terraform init`, `validate`, `plan`, and `apply`.
- Inspecting and managing Terraform state.
- Verifying container deployment and application availability.
- Managing the infrastructure lifecycle using `terraform destroy`.

## Internship Information

**Program:** DevOps Internship  
**Organization:** Elevate Labs  
**Task:** Task 3 – Infrastructure as Code (IaC) with Terraform

---

**Learning by building. Automating infrastructure, one task at a time!** 🚀