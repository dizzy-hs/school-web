import { h } from 'vue'
import { NIcon } from 'naive-ui'

// 图标映射
export const icons = {
  DashboardOutline: () => import('@vicons/ionicons5').then(m => h(NIcon, null, { default: () => h(m.DashboardOutline) })),
  PeopleOutline: () => import('@vicons/ionicons5').then(m => h(NIcon, null, { default: () => h(m.PeopleOutline) })),
  ShieldOutline: () => import('@vicons/ionicons5').then(m => h(NIcon, null, { default: () => h(m.ShieldOutline) })),
  KeyOutline: () => import('@vicons/ionicons5').then(m => h(NIcon, null, { default: () => h(m.KeyOutline) }))
}

// 权限指令
export const hasPermission = {
  mounted(el, binding) {
    const { value } = binding
    const permissions = JSON.parse(localStorage.getItem('permissions') || '[]')
    
    if (value && !permissions.includes(value) && !permissions.includes('*')) {
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
}

// 格式化日期
export function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

// 深拷贝
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}
