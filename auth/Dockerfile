FROM node:alpine

WORKDIR /app
cOPY package.json .
RUN npm install
COPY . .

CMD ["npm", "start"]
