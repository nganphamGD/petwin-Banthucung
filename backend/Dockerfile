# Sử dụng Node.js 20 làm base image
FROM node:20-alpine

# Thiết lập thư mục làm việc trong container
WORKDIR /app

# Copy package.json và cài đặt dependencies (chỉ production)
COPY package*.json ./
RUN npm install --only=production

# Copy toàn bộ mã nguồn vào container
COPY . .

# Chỉ định port mà ứng dụng sẽ lắng nghe
EXPOSE 5000

# Lệnh khởi động server
CMD ["node", "server.js"]