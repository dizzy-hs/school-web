import { defineStore } from 'pinia'
import { ref } from 'vue'

// 模拟角色数据
const mockRoles = [
  { id: 1, name: 'admin', label: '超级管理员', description: '拥有所有权限', permissions: ['*'], createdAt: '2024-01-01' },
  { id: 2, name: 'manager', label: '管理员', description: '拥有大部分管理权限', permissions: ['dashboard:view', 'user:manage', 'role:view'], createdAt: '2024-01-02' },
  { id: 3, name: 'editor', label: '编辑', description: '内容编辑权限', permissions: ['dashboard:view', 'content:edit'], createdAt: '2024-01-03' },
  { id: 4, name: 'viewer', label: '访客', description: '只读权限', permissions: ['dashboard:view'], createdAt: '2024-01-04' }
]

// 模拟权限数据
const mockPermissions = [
  { id: 1, name: 'dashboard:view', label: '查看仪表盘', category: '仪表盘' },
  { id: 2, name: 'user:view', label: '查看用户', category: '用户管理' },
  { id: 3, name: 'user:create', label: '创建用户', category: '用户管理' },
  { id: 4, name: 'user:edit', label: '编辑用户', category: '用户管理' },
  { id: 5, name: 'user:delete', label: '删除用户', category: '用户管理' },
  { id: 6, name: 'user:manage', label: '用户管理', category: '用户管理' },
  { id: 7, name: 'role:view', label: '查看角色', category: '角色管理' },
  { id: 8, name: 'role:create', label: '创建角色', category: '角色管理' },
  { id: 9, name: 'role:edit', label: '编辑角色', category: '角色管理' },
  { id: 10, name: 'role:delete', label: '删除角色', category: '角色管理' },
  { id: 11, name: 'role:manage', label: '角色管理', category: '角色管理' },
  { id: 12, name: 'permission:view', label: '查看权限', category: '权限管理' },
  { id: 13, name: 'permission:manage', label: '权限管理', category: '权限管理' },
  { id: 14, name: 'content:edit', label: '内容编辑', category: '内容管理' },
  { id: 15, name: 'content:publish', label: '内容发布', category: '内容管理' }
]

export const useRoleStore = defineStore('role', () => {
  const roles = ref(mockRoles)
  const permissions = ref(mockPermissions)

  function getRoles() {
    return roles.value
  }

  function getPermissions() {
    return permissions.value
  }

  function getPermissionsByCategory() {
    const categories = {}
    permissions.value.forEach(perm => {
      if (!categories[perm.category]) {
        categories[perm.category] = []
      }
      categories[perm.category].push(perm)
    })
    return categories
  }

  function addRole(role) {
    const newRole = {
      ...role,
      id: roles.value.length + 1,
      createdAt: new Date().toISOString().split('T')[0]
    }
    roles.value.push(newRole)
    return newRole
  }

  function updateRole(id, updates) {
    const index = roles.value.findIndex(r => r.id === id)
    if (index !== -1) {
      roles.value[index] = { ...roles.value[index], ...updates }
    }
  }

  function deleteRole(id) {
    const index = roles.value.findIndex(r => r.id === id)
    if (index !== -1) {
      roles.value.splice(index, 1)
    }
  }

  function getRoleById(id) {
    return roles.value.find(r => r.id === id)
  }

  return {
    roles,
    permissions,
    getRoles,
    getPermissions,
    getPermissionsByCategory,
    addRole,
    updateRole,
    deleteRole,
    getRoleById
  }
})
