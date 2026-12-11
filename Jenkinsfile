pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/sai-teja-rapuru/elevate-labs-devops-task2.git'
            }
        }

        stage('Build') {
            steps {
                sh 'npm install'
                sh 'docker build -t nodejs-jenkins-app:latest .'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker stop node-jenkins-container || true'
                sh 'docker rm node-jenkins-container || true'
                sh 'docker run -d --name node-jenkins-container -p 3000:3000 nodejs-jenkins-app:latest'
            }
        }
    }
}