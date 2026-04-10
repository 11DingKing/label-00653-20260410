# 个人展示页面项目

基于 Docker 的个人展示页面项目，支持多平台部署（ARM64/AMD64）。

## How to Run

```bash
# 构建并启动所有服务
docker-compose up --build -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## Services

| 服务 | 端口 | 描述 |
|------|------|------|
| frontend-user | 8081 | 用户端前端 - 个人展示页面 |

## 测试账号

本项目为静态展示页面，无需登录账号。

## 题目内容

个人展示页面项目，包含以下功能：
- 个人信息展示（头像、姓名、职位）
- 联系方式（邮箱、电话、地址）
- 个人简介
- 核心技能展示
- 工作经历时间线
- 社交链接（微信、邮箱）

---

## 项目结构

```
.
├── docker-compose.yml      # Docker Compose 配置
├── .gitignore              # Git 忽略文件
├── README.md               # 项目说明
└── frontend-user/          # 用户端前端
    ├── Dockerfile          # Docker 构建文件
    ├── README.md           # 子项目说明
    ├── nginx.conf          # Nginx 配置
    ├── index.html          # 主页面
    └── style.css           # 样式文件
```

## 访问地址

- 用户端前端: http://localhost:8081

## 子项目文档

- [frontend-user/README.md](./frontend-user/README.md) - 用户端前端说明
