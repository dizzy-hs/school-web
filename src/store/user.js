import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))
  const permissions = ref(JSON.parse(localStorage.getItem('permissions') || '[]'))
  const roles = ref(JSON.parse(localStorage.getItem('roles') || '[]'))

  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value.username || '')
  const avatar = computed(() => userInfo.value.avatar || '')

  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  function setPermissions(perms) {
    permissions.value = perms
    localStorage.setItem('permissions', JSON.stringify(perms))
  }

  function setRoles(roleList) {
    roles.value = roleList
    localStorage.setItem('roles', JSON.stringify(roleList))
  }

  function hasPermission(permission) {
    if (!permissions.value.length) return false
    return permissions.value.includes(permission) || permissions.value.includes('*')
  }

  function hasRole(role) {
    if (!roles.value.length) return false
    return roles.value.includes(role) || roles.value.includes('admin')
  }

  function logout() {
    token.value = ''
    userInfo.value = {}
    permissions.value = []
    roles.value = []
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    localStorage.removeItem('permissions')
    localStorage.removeItem('roles')
  }

  return {
    token,
    userInfo,
    permissions,
    roles,
    isLoggedIn,
    username,
    avatar,
    setToken,
    setUserInfo,
    setPermissions,
    setRoles,
    hasPermission,
    hasRole,
    logout
  }
})
