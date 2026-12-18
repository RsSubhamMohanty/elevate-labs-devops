\# Elevate Labs – DevOps Internship Projects



!\[DevOps](https://img.shields.io/badge/Domain-DevOps-blue)

!\[Git](https://img.shields.io/badge/Version\_Control-Git-orange)

!\[GitHub](https://img.shields.io/badge/Platform-GitHub-black)

!\[Docker](https://img.shields.io/badge/Containerization-Docker-blue)

!\[Terraform](https://img.shields.io/badge/IaC-Terraform-purple)



A collection of hands-on projects completed as part of the \*\*Elevate Labs DevOps Internship\*\*. This repository demonstrates practical experience with CI/CD automation, containerization, Jenkins pipelines, Infrastructure as Code, and Git-based collaboration workflows.



\---



\## 📌 About This Repository



This repository contains the tasks, implementation files, configuration, execution logs, and documentation developed throughout the DevOps internship.



Each task is organized into its own folder to make the project easy to navigate and review.



\## 📂 Internship Tasks



\### Task 01 – Automate Code Deployment Using CI/CD Pipeline



\*\*Objective:\*\* Automate application testing, Docker image creation, and deployment using GitHub Actions.



\*\*Tools and Technologies:\*\*

\- Node.js

\- GitHub Actions

\- Docker

\- Docker Hub

\- Jest



\*\*Implementation:\*\*

\- Created a Node.js application.

\- Configured automated tests using Jest.

\- Created a GitHub Actions workflow.

\- Automated Docker image building and publishing.

\- Configured GitHub repository secrets for Docker Hub authentication.



📁 \*\*\[View Task 01 – CI/CD Pipeline](https://github.com/RsSubhamMohanty/elevate-labs-devops/tree/main/task-01-cicd-pipeline)\*\*



\---



\### Task 02 – Create a Jenkins CI/CD Pipeline



\*\*Objective:\*\* Build a Jenkins pipeline to automate application checkout, Docker image building, testing, and deployment.



\*\*Tools and Technologies:\*\*

\- Jenkins

\- Docker

\- Jenkinsfile

\- Node.js

\- GitHub



\*\*Implementation:\*\*

\- Configured Jenkins using Docker.

\- Installed the required Jenkins plugins and tools.

\- Created a declarative Jenkinsfile.

\- Defined Checkout, Build, Test, and Deploy stages.

\- Configured Docker-based application deployment.



📁 \*\*\[View Task 02 – Jenkins CI/CD Pipeline](https://github.com/RsSubhamMohanty/elevate-labs-devops/tree/main/task-02-jenkins-pipeline)\*\*



\---



\### Task 03 – Infrastructure as Code (IaC) with Terraform



\*\*Objective:\*\* Provision and manage a Docker container using Terraform.



\*\*Tools and Technologies:\*\*

\- Terraform

\- Docker

\- HCL

\- PowerShell



\*\*Implementation:\*\*

\- Configured the Terraform Docker provider.

\- Created Terraform resources for a Docker image and container.

\- Executed `terraform init`, `terraform plan`, and `terraform apply`.

\- Verified the running Nginx container.

\- Inspected Terraform state.

\- Executed `terraform destroy` to clean up the infrastructure.

\- Documented execution logs and results.



📁 \*\*\[View Task 03 – Terraform IaC](https://github.com/RsSubhamMohanty/elevate-labs-devops/tree/main/task-03-terraform-iac)\*\*



\---



\### Task 04 – Build a Version-Controlled DevOps Project with Git



\*\*Objective:\*\* Manage a DevOps project using Git and GitHub best practices.



\*\*Tools and Technologies:\*\*

\- Git

\- GitHub

\- Markdown

\- PowerShell



\*\*Implementation:\*\*

\- Created and managed `main`, `dev`, and feature branches.

\- Followed a feature-to-development-to-main workflow.

\- Created and merged Pull Requests.

\- Used meaningful commit messages.

\- Documented Git commands and branching strategies.

\- Maintained a `.gitignore` file.



\*\*Pull Requests:\*\*

\- \[PR #1 – Feature branch into dev](https://github.com/RsSubhamMohanty/elevate-labs-devops/pull/1)

\- \[PR #2 – dev into main](https://github.com/RsSubhamMohanty/elevate-labs-devops/pull/2)



📁 \*\*\[View Task 04 – Git Workflow Documentation](https://github.com/RsSubhamMohanty/elevate-labs-devops/tree/main/docs)\*\*



📄 \[View Git Workflow Guide](https://github.com/RsSubhamMohanty/elevate-labs-devops/blob/main/docs/GIT\_WORKFLOW.md)



\---



\## 🛠️ Technologies and Tools



| Category | Technologies |

|---|---|

| Version Control | Git, GitHub |

| CI/CD | GitHub Actions, Jenkins |

| Containers | Docker |

| Infrastructure as Code | Terraform |

| Programming | Python, JavaScript, Node.js |

| Testing | Jest |

| Cloud/DevOps Concepts | CI/CD, IaC, Containerization |

| Documentation | Markdown |

| Operating Environment | Windows, PowerShell, WSL2 |



\## 📁 Repository Structure



```text

elevate-labs-devops/

│

├── .github/

│   └── workflows/

│       └── main.yml

│

├── task-01-cicd-pipeline/

│   ├── src/

│   ├── test/

│   ├── Dockerfile

│   ├── package.json

│   └── README.md

│

├── task-02-jenkins-pipeline/

│   ├── Jenkinsfile

│   └── README.md

│

├── task-03-terraform-iac/

│   ├── main.tf

│   ├── .terraform.lock.hcl

│   ├── execution-plan.txt

│   ├── state-list.txt

│   ├── container-state.txt

│   ├── docker-container-status.txt

│   └── README.md

│

├── docs/

│   └── GIT\_WORKFLOW.md

│

├── screenshots/

│

├── .gitignore

└── README.md

```



\## 🌿 Git Branching Strategy



The repository follows a three-level branching strategy:



| Branch | Purpose |

|---|---|

| `main` | Stable project branch |

| `dev` | Development and integration |

| `feature/task4-git-workflow` | Feature development |



\### Pull Request Workflow



```text

feature/task4-git-workflow

&#x20;            |

&#x20;            | Pull Request #1

&#x20;            v

&#x20;           dev

&#x20;            |

&#x20;            | Pull Request #2

&#x20;            v

&#x20;           main

```



Both Pull Requests were successfully merged.



\## 🎯 Key Learning Outcomes



Through these internship tasks, I gained practical experience in:



\- Automating software delivery using CI/CD pipelines.

\- Building and managing Docker images and containers.

\- Creating declarative Jenkins pipelines.

\- Provisioning infrastructure using Terraform.

\- Understanding Terraform state management.

\- Working with Git branches, commits, and Pull Requests.

\- Following version control best practices.

\- Writing technical documentation using Markdown.



\## 👨‍💻 Author



\*\*RsSubhamMohanty\*\*



GitHub Profile: \[@RsSubhamMohanty](https://github.com/RsSubhamMohanty)



\*\*Project Repository:\*\* \[Elevate Labs – DevOps Internship](https://github.com/RsSubhamMohanty/elevate-labs-devops)



\---



\*Built with hands-on learning, practical implementation, and continuous improvement.\*

