# React Todo List Demo

一个基于 React + TypeScript + Vite 的前端与 Hono + TypeScript 后端实现的 Todo List 完整示例，用于 React 实战训练。

## 功能特性

- 添加、编辑、删除任务
- 标记任务完成 / 未完成
- 一键全选 / 取消全选
- 按状态过滤：全部、未完成、已完成
- 实时任务计数
- 一键清除已完成任务（带二次确认弹窗）
- 拖拽手动排序
- 全局加载与错误提示

## 技术栈

- **前端**：React 19、TypeScript、Vite、use-immer
- **后端**：Hono、TypeScript、@hono/node-server

## 项目结构

```text
react-demos/
├── my-app/                 # 前端项目
│   ├── src/
│   │   ├── api/            # 后端 API 调用
│   │   ├── components/     # React 组件
│   │   ├── reducers/       # useImmerReducer 状态逻辑
│   │   ├── App.tsx
│   │   └── ...
│   └── package.json
└── my-app-server/          # 后端项目
    ├── src/
    │   ├── routes/         # Hono 路由
    │   ├── store.ts        # 内存数据存储
    │   ├── types.ts        # 类型定义
    │   └── index.ts        # 服务入口
    └── package.json
```

## 快速开始

### 1. 安装依赖

```bash
# 后端
cd my-app-server
npm install

# 前端
cd ../my-app
npm install
```

### 2. 启动服务

```bash
# 终端 1：启动后端（默认端口 3000）
cd my-app-server
npm run dev

# 终端 2：启动前端（默认端口 5173）
cd my-app
npm run dev
```

### 3. 访问应用

打开浏览器访问 <http://localhost:5173>。

## API 接口

| 方法   | 路径                  | 说明                 |
| ------ | --------------------- | -------------------- |
| GET    | `/api/todos`          | 获取所有任务         |
| POST   | `/api/todos`          | 创建任务             |
| PATCH  | `/api/todos/:id`      | 更新指定任务         |
| DELETE | `/api/todos/:id`      | 删除指定任务         |
| POST   | `/api/todos/reorder`  | 拖拽排序             |
| PATCH  | `/api/todos/toggle-all` | 全选 / 取消全选     |
| DELETE | `/api/todos/completed` | 清除已完成任务       |

## 说明

- 后端使用内存存储，服务重启后任务数据会清空，后续可替换为 SQLite / 数据库。
- 后端 CORS 已配置为允许 `http://localhost:5173` 访问。
