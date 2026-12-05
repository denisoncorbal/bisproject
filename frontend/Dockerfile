# ============================================================
# STAGE 1: BUILD
# ============================================================
FROM node:26.14.0-alpine AS build

WORKDIR /app

# Dependências primeiro para aproveitar o cache do Docker
COPY package.json package-lock.json ./

# Instalação reproduzível das dependências
RUN --mount=type=cache,target=/root/.npm \
    npm ci

# Copia o código-fonte
COPY . .

# Build otimizado para produção
RUN npm run build -- --configuration production


# ============================================================
# STAGE 2: PRODUCTION
# ============================================================
FROM nginxinc/nginx-unprivileged:alpine AS production

# Configuração do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia somente os artefatos compilados
# Ajuste o nome do projeto conforme seu angular.json
COPY --from=build /app/dist/frontend/browser/ /usr/share/nginx/html/

RUN sed -i.bak 's/listen\(.*\)80;/listen 4200;/' /etc/nginx/conf.d/default.conf && \
    sed -i.bak 's/^user/#user/' /etc/nginx/nginx.conf

# Garante execução sem privilégios
USER 101:101

# Nginx unprivileged utiliza a porta 8080
EXPOSE 4200

# Executa Nginx em foreground
ENTRYPOINT ["nginx", "-g", "daemon off;"]