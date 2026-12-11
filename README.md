# Jenkins CI/CD Pipeline for Node.js App

This repository contains my Task 2 submission for the Elevate Labs DevOps Internship. In this task, I set up a local Jenkins pipeline to automatically build, test, and deploy a basic Node.js application inside a Docker container.

## Files in this Repo
- `app.js` - Basic HTTP server running on port 3000
- `package.json` - Project details and npm scripts
- `test.js` - Simple test script to verify before deployment
- `Dockerfile` - Instructions to create the Docker image for the app
- `Jenkinsfile` - Declarative pipeline script with Checkout, Build, Test, and Deploy stages
- `screenshots/` - Output screenshots from Jenkins and browser

## How I Did It
1. Installed Jenkins LTS on macOS using Homebrew and started the service on port 8080.
2. Installed the Docker Pipeline plugin in Jenkins and added Homebrew and Docker paths to Jenkins environment variables.
3. Created a new Pipeline job in Jenkins and connected it to this GitHub repository using `Pipeline script from SCM`.
4. Enabled `Poll SCM` (`* * * * *`) so Jenkins checks for new commits and runs the pipeline automatically.
5. Pushed the code to GitHub and verified that all stages passed in the Jenkins dashboard.
6. Checked `http://localhost:3000` in the browser to confirm the container is running properly.

## Output Screenshots

### Jenkins Pipeline Stages
![Jenkins Pipeline](screenshots/jenkins-pipeline.png)

### Application Running in Browser
![App Running](screenshots/app-running.png)