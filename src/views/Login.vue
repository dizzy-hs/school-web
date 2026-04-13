<template>
  <n-card class="login-card" :bordered="false">
    <div class="login-header">
      <h1>RBAC 管理系统</h1>
      <p>基于 Vue3 + Naive UI 的权限管理系统</p>
    </div>
    
    <n-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-placement="top"
      size="large"
    >
      <n-form-item label="用户名" path="username">
        <n-input
          v-model:value="formData.username"
          placeholder="请输入用户名 (admin/manager/editor/viewer)"
          clearable
        >
          <template #prefix>
            <n-icon :component="PersonOutline" />
          </template>
        </n-input>
      </n-form-item>
      
      <n-form-item label="密码" path="password">
        <n-input
          v-model:value="formData.password"
          type="password"
          placeholder="请输入密码 (任意密码)"
          show-password-on="click"
        >
          <template #prefix>
            <n-icon :component="LockClosedOutline" />
          </template>
        </n-input>
      </n-form-item>
      
      <n-form-item>
        <n-button
          type="primary"
          size="large"
          block
          :loading="loading"
          @click="handleLogin"
        >
          登录
        </n-button>
      </n-form-item>
    </n-form>
    
    <div class="login-tips">
      <n-alert type="info" :bordered="false">
        <template #header>测试账号说明</template>
        <ul>
          <li><strong>admin</strong> - 超级管理员 (所有权限)</li>
          <li><strong>manager</strong> - 管理员 (用户管理、查看角色)</li>
          <li><strong>editor</strong> - 编辑 (内容编辑)</li>
          <li><strong>viewer</strong> - 访客 (只读权限)</li>
        </ul>
      </n-alert>
    </div>
  </n-card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { PersonOutline, LockClosedOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const router = useRouter()
const message = useMessage()
const userStore = useUserStore()
const roleStore = useRoleStore()

const loading = ref(false)
const formRef = ref(null)

const formData = reactive({
  username: '',
  password: ''
})

const formRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3-20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 1, message: '密码不能为空', trigger: 'blur' }
  ]
}

// 模拟用户数据
const mockUsers = {
  admin: { id: 1, username: 'admin', avatar: '', roles: ['admin'] },
  manager: { id: 2, username: 'manager', avatar: '', roles: ['manager'] },
  editor: { id: 3, username: 'editor', avatar: '', roles: ['editor'] },
  viewer: { id: 4, username: 'viewer', avatar: '', roles: ['viewer'] }
}

async function handleLogin() {
  try {
    await formRef.value?.validate()
    loading.value = true
    
    // 模拟登录请求
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = mockUsers[formData.username]
    if (!user) {
      message.error('用户名不存在，请使用测试账号：admin/manager/editor/viewer')
      loading.value = false
      return
    }
    
    // 获取用户角色和权限
    const role = roleStore.roles.find(r => r.name === user.roles[0])
    if (!role) {
      message.error('用户角色不存在')
      loading.value = false
      return
    }
    
    // 保存登录信息
    userStore.setToken('mock-token-' + Date.now())
    userStore.setUserInfo(user)
    userStore.setPermissions(role.permissions || [])
    userStore.setRoles(user.roles)
    
    message.success('登录成功')
    router.push('/')
  } catch (error) {
    console.error('登录失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-card {
  max-width: 440px;
  margin: 100px auto;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h1 {
  margin: 0 0 10px;
  font-size: 28px;
  color: #18a058;
}

.login-header p {
  margin: 0;
  color: #999;
  font-size: 14px;
}

.login-tips {
  margin-top: 20px;
}

.login-tips ul {
  margin: 0;
  padding-left: 20px;
}

.login-tips li {
  margin: 5px 0;
  font-size: 13px;
}
</style>
