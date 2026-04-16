FROM node:18
WORKDIR /app
ENV NODE_TLS_REJECT_UNAUTHORIZED=0
COPY package*.json ./
COPY prisma ./prisma/
RUN npm install && npm install -g tsx
COPY . .
RUN npx prisma generate
CMD ["tsx", "main.ts"]