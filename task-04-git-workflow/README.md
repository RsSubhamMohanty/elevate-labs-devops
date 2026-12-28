# Git Workflow - Task 4



## Objective

Manage a DevOps project using Git and GitHub best practices.



## Branching Strategy



    - main: Contains stable project code.
    
    - dev: Used for development and integration.
    
    - feature/task4-git-workflow: Used to develop and document new features.



## Development Workflow



    1. Create a feature branch from the dev branch.
    
    2. Make changes in the feature branch.
    
    3. Review changes using `git diff`.
    
    4. Commit changes with a meaningful commit message.
    
    5. Push the feature branch to GitHub.
    
    6. Open a Pull Request from the feature branch into dev.
    
    7. Review and merge the Pull Request.
    
    8. Merge tested development changes into main through another Pull Request.



## Useful Git Commands



      ```bash
      
      git branch
      
      git switch dev
      
      git switch -c feature/feature-name
      
      git status
      
      git add .
      
      git commit -m "Describe your changes"
      
      git push
      
      git log --oneline --graph --all
      
      ```



## Best Practices



    - Use meaningful commit messages.
    
    - Keep feature branches focused on one change.
    
    - Never commit passwords, tokens, or secrets.
    
    - Use `.gitignore` to exclude unnecessary files.
    
    - Review changes before merging Pull Requests.
    
    - Use Git tags to identify important project versions.

