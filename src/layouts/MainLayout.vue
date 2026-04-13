<template>
  <n-layout class="layout" has-sider>
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <div class="logo">
        <h2 v-if="!collapsed">RBAC 管理系统</h2>
        <h2 v-else>R</h2>
      </div>
      <n-menu
        v-model:value="activeKey"
        :options="menuOptions"
        :collapsed="collapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        @update:value="handleMenuSelect"
      />
    </n-layout-sider>
    
    <n-layout>
      <n-layout-header bordered class="header">
        <div class="header-left">
          <n-button quaternary circle @click="toggleCollapsed">
            <template #icon>
              <n-icon :component="MenuOutline" />
            </template>
          </n-button>
        </div>
        <div class="header-right">
          <n-dropdown :options="userDropdownOptions" @select="handleUserAction">
            <n-button quaternary>
              <template #icon>
                <n-icon :component="PersonCircleOutline" />
              </template>
              <span class="username">{{ userStore.username || '管理员' }}</span>
            </n-button>
          </n-dropdown>
        </div>
      </n-layout-header>
      
      <n-layout-content class="content">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup>
import { ref, computed, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useMessage } from 'naive-ui'
import { MenuOutline, PersonCircleOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const router = useRouter()
const route = useRoute()
const message = useMessage()
const userStore = useUserStore()
const roleStore = useRoleStore()

const collapsed = ref(false)
const activeKey = ref(route.name)

// 生成菜单选项
const menuOptions = computed(() => {
  const routes = router.options.routes.find(r => r.path === '/')?.children || []
  return routes
    .filter(route => {
      // 根据权限过滤菜单
      if (!route.meta?.permission) return true
      return userStore.hasPermission(route.meta.permission) || userStore.hasPermission('*')
    })
    .map(route => ({
      label: route.meta?.title || route.name,
      key: route.name,
      icon: () => h('n-icon', { component: getMenuIcon(route.meta?.icon) })
    }))
})

function getMenuIcon(iconName) {
  const iconMap = {
    DashboardOutline: () => import('@vicons/ionicons5').then(m => m.DashboardOutline),
    PeopleOutline: () => import('@vicons/ionicons5').then(m => m.PeopleOutline),
    ShieldOutline: () => import('@vicons/ionicons5').then(m => m.ShieldOutline),
    KeyOutline: () => import('@vicons/ionicons5').then(m => m.KeyOutline)
  }
  return iconMap[iconName] || null
}

// 用户下拉菜单
const userDropdownOptions = [
  { label: '个人中心', key: 'profile' },
  { label: '修改密码', key: 'password' },
  { type: 'divider' },
  { label: '退出登录', key: 'logout' }
]

function toggleCollapsed() {
  collapsed.value = !collapsed.value
}

function handleMenuSelect(key) {
  router.push({ name: key })
}

function handleUserAction(key) {
  if (key === 'logout') {
    message.info('退出登录成功')
    userStore.logout()
    router.push('/login')
  } else if (key === 'profile') {
    message.info('个人中心功能开发中')
  } else if (key === 'password') {
    message.info('修改密码功能开发中')
  }
}
</script>

<style scoped>
.layout {
  height: 100vh;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 64px;
  background-color: #001529;
  color: white;
  transition: all 0.3s;
}

.logo h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 64px;
  background-color: white;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.username {
  margin-left: 8px;
}

.content {
  padding: 20px;
  background-color: #f0f2f5;
}
</style>
