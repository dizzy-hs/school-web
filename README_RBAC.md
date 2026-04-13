# RBAC 权限管理系统

基于 Vue 3 + Naive UI + Pinia + Vue Router 构建的完整 RBAC（基于角色的访问控制）权限管理系统。

## 🚀 技术栈

- **Vue 3.5.13** - 渐进式 JavaScript 框架
- **Vite 6.2.0** - 下一代前端构建工具
- **Naive UI** - 一个 Vue 3 组件库
- **Pinia** - Vue 官方推荐的状态管理库
- **Vue Router 4** - Vue.js 官方路由管理器
- **@vueuse/core** - Vue Composition API 工具集
- **@vicons/ionicons5** - 图标库

## ✨ 功能特性

### 核心功能
- ✅ **用户管理**：创建、编辑、删除用户，分配角色
- ✅ **角色管理**：定义角色，配置权限，查看角色权限详情
- ✅ **权限管理**：细粒度权限控制，支持菜单和按钮级别
- ✅ **动态菜单**：根据用户权限动态生成侧边栏菜单
- ✅ **路由守卫**：未授权访问自动跳转登录页
- ✅ **按钮级权限**：基于权限指令控制按钮显示/隐藏

### 系统特性
- ✅ 响应式布局，支持侧边栏折叠
- ✅ 深色/浅色主题自动切换
- ✅ 完整的登录/登出流程
- ✅ 本地持久化存储（localStorage）
- ✅ 模拟数据演示，开箱即用

## 📦 项目结构

```
src/
├── App.vue                 # 根组件
├── main.js                 # 应用入口
├── router/
│   └── index.js            # 路由配置
├── store/
│   ├── user.js             # 用户状态管理
│   └── role.js             # 角色和权限状态管理
├── views/
│   ├── Login.vue           # 登录页面
│   ├── Dashboard.vue       # 仪表盘
│   ├── UserManagement.vue  # 用户管理
│   ├── RoleManagement.vue  # 角色管理
│   ├── PermissionManagement.vue # 权限管理
│   └── NotFound.vue        # 404 页面
├── layouts/
│   └── MainLayout.vue      # 主布局组件
└── utils/
    └── index.js            # 工具函数
```

## 🛠️ 安装和使用

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 👤 测试账号

系统提供以下测试账号：

| 用户名 | 角色 | 权限说明 |
|--------|------|----------|
| admin | 超级管理员 | 拥有所有权限 (*) |
| manager | 管理员 | 用户管理、查看角色 |
| editor | 编辑 | 内容编辑权限 |
| viewer | 访客 | 只读权限（仅查看仪表盘） |

密码：任意输入

## 🔐 权限设计

### 权限格式
权限采用 `module:action` 格式，例如：
- `dashboard:view` - 查看仪表盘
- `user:create` - 创建用户
- `user:edit` - 编辑用户
- `user:delete` - 删除用户
- `user:manage` - 用户管理（包含所有用户操作）
- `role:manage` - 角色管理
- `permission:manage` - 权限管理

### 权限控制层级
1. **路由级**：通过路由元信息和路由守卫控制页面访问
2. **菜单级**：根据权限动态生成侧边栏菜单
3. **按钮级**：使用 `v-has-permission` 指令或 `hasPermission()` 方法控制按钮显示

## 📝 核心代码示例

### 权限检查
```javascript
// 在组件中
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

// 检查是否有某个权限
if (userStore.hasPermission('user:edit')) {
  // 执行操作
}

// 检查是否有某个角色
if (userStore.hasRole('admin')) {
  // 执行操作
}
```

### 路由配置
```javascript
{
  path: '/users',
  name: 'UserManagement',
  component: () => import('../views/UserManagement.vue'),
  meta: { 
    title: '用户管理', 
    permission: 'user:manage' // 需要此权限才能访问
  }
}
```

## 🎨 界面预览

系统包含以下主要页面：
- **登录页**：简洁的登录表单，带测试账号说明
- **仪表盘**：数据统计卡片、快速入口、系统信息
- **用户管理**：用户列表、搜索、创建/编辑用户、角色分配
- **角色管理**：角色列表、权限配置、查看权限详情
- **权限管理**：权限分类展示、搜索、创建新权限

## 🔄 后续优化建议

1. **API 集成**：替换模拟数据为真实 API 调用
2. **后端对接**：实现 JWT 认证、权限验证中间件
3. **数据验证**：添加更完善的表单验证规则
4. **国际化**：支持多语言切换
5. **日志审计**：记录用户操作日志
6. **数据导出**：支持 Excel 导出功能

## 📄 License

MIT
