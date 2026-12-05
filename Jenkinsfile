pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validar ambiente') {
            steps {
                sh '''
                    set -eu

                    echo "Verificando Docker..."
                    docker --version
                    docker compose version
                '''
            }
        }

        stage('Deploy') {
            steps {
              withCredentials([
                file(
                  credentialsId: 'bisproject-env',
                  variable: 'ENV_FILE'
                ),
                file(
                    credentialsId: 'bisproject-backend-env',
                    variable: 'BACKEND_ENV_FILE'
                ),
                string(
                    credentialsId: 'bisproject-postgres-password',
                    variable: 'POSTGRES_PASSWORD'
                )
              ]) {
                sh '''
                    set -eu

                    umask 077

                    rm -f .env
                    rm -f backend.env
                    rm -rf secrets

                    mkdir -p secrets

                    cp "$ENV_FILE" .env
                    cp "$BACKEND_ENV_FILE" backend.env
                    printf '%s' "$POSTGRES_PASSWORD" > secrets/postgres_password.txt

                    echo "Validando arquivo Compose..."
                    docker compose config -q

                    echo "Atualizando containers..."
                    docker compose up -d --build --remove-orphans --force-recreate

                    echo "Containers em execução:"
                    docker compose ps
                '''
              }
            }
        }
    }

    post {
        success {
            echo 'Deploy concluído com sucesso!'
        }

        failure {
            echo 'Falha no pipeline. Consulte os logs.'
        }
    }
}