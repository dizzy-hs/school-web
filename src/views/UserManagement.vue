<template>
  <n-card title="用户管理" :bordered="false">
    <template #header-extra>
      <n-space>
        <n-input
          v-model:value="searchValue"
          placeholder="搜索用户名"
          clearable
          style="width: 200px"
          @input="handleSearch"
        >
          <template #prefix>
            <n-icon :component="SearchOutline" />
          </template>
        </n-input>
        <n-button type="primary" @click="showCreateModal = true">
          <template #icon>
            <n-icon :component="AddCircleOutline" />
          </template>
          新建用户
        </n-button>
      </n-space>
    </template>

    <n-data-table
      :columns="columns"
      :data="filteredUsers"
      :pagination="pagination"
      :loading="loading"
      striped
    />

    <!-- 创建/编辑用户弹窗 -->
    <n-modal
      v-model:show="showCreateModal"
      preset="dialog"
      :title="editingUser ? '编辑用户' : '新建用户'"
      :style="{ width: '500px' }"
    >
      <n-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-placement="left"
        label-width="80"
      >
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="formData.username" placeholder="请输入用户名" />
        </n-form-item>
        <n-form-item label="邮箱" path="email">
          <n-input v-model:value="formData.email" placeholder="请输入邮箱" />
        </n-form-item>
        <n-form-item label="角色" path="role">
          <n-select
            v-model:value="formData.role"
            :options="roleOptions"
            placeholder="请选择角色"
          />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="formData.status" />
        </n-form-item>
      </n-form>
      <template #action>
        <n-space justify="end">
          <n-button @click="showCreateModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>
  </n-card>
</template>

<script setup>
import { ref, reactive, computed, h } from 'vue'
import { useMessage, NButton, NTag, NSwitch } from 'naive-ui'
import { SearchOutline, AddCircleOutline, CreateOutline, TrashBinOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const message = useMessage()
const userStore = useUserStore()
const roleStore = useRoleStore()

const loading = ref(false)
const searchValue = ref('')
const showCreateModal = ref(false)
const editingUser = ref(null)
const formRef = ref(null)

// 模拟用户数据
const users = ref([
  { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', status: true, createdAt: '2024-01-01' },
  { id: 2, username: 'manager', email: 'manager@example.com', role: 'manager', status: true, createdAt: '2024-01-02' },
  { id: 3, username: 'editor', email: 'editor@example.com', role: 'editor', status: true, createdAt: '2024-01-03' },
  { id: 4, username: 'viewer', email: 'viewer@example.com', role: 'viewer', status: false, createdAt: '2024-01-04' },
  { id: 5, username: 'test', email: 'test@example.com', role: 'viewer', status: true, createdAt: '2024-01-05' }
])

const formData = reactive({
  username: '',
  email: '',
  role: '',
  status: true
})

const formRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }]
}

const roleOptions = roleStore.roles.map(r => ({ label: r.label, value: r.name }))

const filteredUsers = computed(() => {
  if (!searchValue.value) return users.value
  return users.value.filter(u => u.username.toLowerCase().includes(searchValue.value.toLowerCase()))
})

const columns = computed(() => [
  { title: 'ID', key: 'id', width: 60 },
  { title: '用户名', key: 'username', width: 120 },
  { title: '邮箱', key: 'email', width: 200 },
  { 
    title: '角色', 
    key: 'role', 
    width: 120,
    render: (row) => h(NTag, { type: getRoleTagType(row.role) }, { default: () => row.role })
  },
  { 
    title: '状态', 
    key: 'status', 
    width: 80,
    render: (row) => h(NSwitch, { 
      value: row.status, 
      onUpdateValue: () => handleToggleStatus(row),
      disabled: !userStore.hasPermission('user:edit') && !userStore.hasPermission('*')
    })
  },
  { title: '创建时间', key: 'createdAt', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 150,
    fixed: 'right',
    render: (row) => h('div', { style: 'display: flex; gap: 8px;' }, [
      userStore.hasPermission('user:edit') || userStore.hasPermission('*') ? h(NButton, {
        size: 'small',
        onClick: () => handleEdit(row)
      }, { default: () => '编辑', icon: () => h(CreateOutline) }) : null,
      userStore.hasPermission('user:delete') || userStore.hasPermission('*') ? h(NButton, {
        size: 'small',
        type: 'error',
        onClick: () => handleDelete(row)
      }, { default: () => '删除', icon: () => h(TrashBinOutline) }) : null
    ].filter(Boolean))
  }
])

const pagination = {
  pageSize: 10
}

function getRoleTagType(role) {
  const types = { admin: 'error', manager: 'warning', editor: 'info', viewer: 'success' }
  return types[role] || 'default'
}

function handleSearch() {
  // 搜索逻辑已在 filteredUsers 中实现
}

function handleToggleStatus(user) {
  user.status = !user.status
  message.success(`用户 ${user.username} 状态已${user.status ? '启用' : '禁用'}`)
}

function handleEdit(user) {
  editingUser.value = user
  formData.username = user.username
  formData.email = user.email
  formData.role = user.role
  formData.status = user.status
  showCreateModal.value = true
}

function handleDelete(user) {
  message.warning('删除功能演示，实际项目中请调用 API')
}

function handleSubmit() {
  formRef.value?.validate((errors) => {
    if (!errors) {
      message.success(editingUser.value ? '用户更新成功' : '用户创建成功')
      showCreateModal.value = false
      editingUser.value = null
      formData.username = ''
      formData.email = ''
      formData.role = ''
      formData.status = true
    }
  })
}
</script>
