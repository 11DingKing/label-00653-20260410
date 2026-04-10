# 使用跨平台 nginx 镜像 (支持 ARM64 和 AMD64)
FROM --platform=$BUILDPLATFORM nginx:alpine

# 复制静态文件到 nginx 默认目录
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY main.js /usr/share/nginx/html/

# 复制 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80

# 启动 nginx
CMD ["nginx", "-g", "daemon off;"]
