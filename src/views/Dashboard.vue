<template>
  <div class="dashboard">
    <n-grid :cols="4" :x-gap="20" :y-gap="20">
      <n-grid-item>
        <n-card :bordered="false" class="stat-card">
          <n-statistic label="用户总数">
            <template #prefix>
              <n-icon :component="PeopleOutline" color="#18a058" />
            </template>
            {{ stats.userCount }}
          </n-statistic>
        </n-card>
      </n-grid-item>
      
      <n-grid-item>
        <n-card :bordered="false" class="stat-card">
          <n-statistic label="角色数量">
            <template #prefix>
              <n-icon :component="ShieldOutline" color="#2080f0" />
            </template>
            {{ stats.roleCount }}
          </n-statistic>
        </n-card>
      </n-grid-item>
      
      <n-grid-item>
        <n-card :bordered="false" class="stat-card">
          <n-statistic label="权限数量">
            <template #prefix>
              <n-icon :component="KeyOutline" color="#f0a020" />
            </template>
            {{ stats.permissionCount }}
          </n-statistic>
        </n-card>
      </n-grid-item>
      
      <n-grid-item>
        <n-card :bordered="false" class="stat-card">
          <n-statistic label="在线用户">
            <template #prefix>
              <n-icon :component="PersonAddOutline" color="#d03050" />
            </template>
            {{ stats.onlineUsers }}
          </n-statistic>
        </n-card>
      </n-grid-item>
    </n-grid>
    
    <n-grid :cols="2" :x-gap="20" :y-gap="20" class="mt-20">
      <n-grid-item>
        <n-card title="快速入口" :bordered="false">
          <n-space>
            <n-button v-if="hasPermission('user:manage')" @click="$router.push('/users')">
              <template #icon>
                <n-icon :component="PeopleOutline" />
              </template>
              用户管理
            </n-button>
            <n-button v-if="hasPermission('role:manage')" @click="$router.push('/roles')">
              <template #icon>
                <n-icon :component="ShieldOutline" />
              </template>
              角色管理
            </n-button>
            <n-button v-if="hasPermission('permission:manage')" @click="$router.push('/permissions')">
              <template #icon>
                <n-icon :component="KeyOutline" />
              </template>
              权限管理
            </n-button>
          </n-space>
        </n-card>
      </n-grid-item>
      
      <n-grid-item>
        <n-card title="系统信息" :bordered="false">
          <n-descriptions bordered :column="1">
            <n-descriptions-item label="系统名称">RBAC 管理系统</n-descriptions-item>
            <n-descriptions-item label="版本">v1.0.0</n-descriptions-item>
            <n-descriptions-item label="技术栈">Vue 3 + Naive UI + Pinia</n-descriptions-item>
            <n-descriptions-item label="当前用户">{{ userStore.username }}</n-descriptions-item>
          </n-descriptions>
        </n-card>
      </n-grid-item>
    </n-grid>
    
    <n-card title="欢迎使用" class="mt-20" :bordered="false">
      <p>欢迎使用基于 Vue3 + Naive UI 构建的 RBAC 权限管理系统。本系统提供完整的用户、角色、权限管理功能，支持动态菜单和按钮级权限控制。</p>
      <n-divider />
      <h3>主要功能：</h3>
      <ul>
        <li>✅ 用户管理：创建、编辑、删除用户，分配角色</li>
        <li>✅ 角色管理：定义角色，配置权限</li>
        <li>✅ 权限管理：细粒度权限控制，支持菜单和按钮级别</li>
        <li>✅ 动态菜单：根据用户权限动态生成侧边栏菜单</li>
        <li>✅ 路由守卫：未授权访问自动跳转登录页</li>
      </ul>
    </n-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { PeopleOutline, ShieldOutline, KeyOutline, PersonAddOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const userStore = useUserStore()
const roleStore = useRoleStore()

const stats = computed(() => ({
  userCount: 128,
  roleCount: roleStore.roles.length,
  permissionCount: roleStore.permissions.length,
  onlineUsers: 23
}))

function hasPermission(permission) {
  return userStore.hasPermission(permission) || userStore.hasPermission('*')
}
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.stat-card {
  text-align: center;
}

.mt-20 {
  margin-top: 20px;
}

ul {
  padding-left: 20px;
}

ul li {
  margin: 8px 0;
  line-height: 1.6;
}
</style>
