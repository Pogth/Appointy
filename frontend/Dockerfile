FROM node:22-alpine as build-deps
RUN apk add --no-cache libc6-compat openssl ca-certificates
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm config set legacy-peer-deps true
RUN npm config set strict-ssl false
RUN npm i
COPY . ./
RUN npm run build

FROM nginx:1.21-alpine
COPY --from=build-deps /usr/src/app/dist /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]