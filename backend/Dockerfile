FROM node:22-alpine AS BUILD_IMAGE

# Install necessary packages and update npm
RUN apk add --no-cache libc6-compat openssl ca-certificates
RUN npm i npm@latest -g

# Copy just the package files so we skip install if nothing changed
WORKDIR /app
COPY package.json package-lock.json /app/

# Set npm config to use legacy SSL
RUN npm config set legacy-peer-deps true
RUN npm config set strict-ssl false
RUN npm i --production

# Copy over all other files
COPY . /app

## Release Stage

FROM node:22-alpine
WORKDIR /app

# copy from build image
COPY --from=BUILD_IMAGE /app /server

WORKDIR /server

# Actually run the service
EXPOSE 4000/tcp
CMD [ "npm", "start" ]