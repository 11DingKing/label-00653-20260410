# 用户端前端 (frontend-user)

个人展示页面 - 静态 HTML/CSS 网站

## 技术栈

- HTML5
- CSS3
- Vanilla JavaScript
- Nginx (生产环境)

## 本地开发

直接在浏览器中打开 `index.html` 即可预览。

## Docker 构建

```bash
docker build -t frontend-user .
docker run -p 8081:80 frontend-user
```

## 功能特性

- 响应式设计，支持移动端
- 个人信息展示
- 技能展示
- 工作经历时间线
- 社交链接（LinkedIn、微信、邮箱）
- 微信二维码弹窗
- 邮箱一键复制
