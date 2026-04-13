<template>
  <n-card title="角色管理" :bordered="false">
    <template #header-extra>
      <n-button type="primary" @click="showCreateModal = true">
        <template #icon>
          <n-icon :component="AddCircleOutline" />
        </template>
        新建角色
      </n-button>
    </template>

    <n-data-table
      :columns="columns"
      :data="roles"
      :pagination="pagination"
      striped
    />

    <!-- 创建/编辑角色弹窗 -->
    <n-modal
      v-model:show="showCreateModal"
      preset="dialog"
      :title="editingRole ? '编辑角色' : '新建角色'"
      :style="{ width: '600px' }"
    >
      <n-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-placement="left"
        label-width="80"
      >
        <n-form-item label="角色名称" path="name">
          <n-input v-model:value="formData.name" placeholder="请输入角色英文名称" />
        </n-form-item>
        <n-form-item label="角色标签" path="label">
          <n-input v-model:value="formData.label" placeholder="请输入角色中文标签" />
        </n-form-item>
        <n-form-item label="描述" path="description">
          <n-input
            v-model:value="formData.description"
            type="textarea"
            placeholder="请输入角色描述"
            :rows="3"
          />
        </n-form-item>
        <n-form-item label="权限配置" path="permissions">
          <n-checkbox-group v-model:value="formData.permissions">
            <n-grid :cols="2" :x-gap="12" :y-gap="8">
              <n-grid-item v-for="category in permissionsByCategory" :key="category">
                <n-card :title="category" size="small" :bordered="false">
                  <n-checkbox-group v-model:value="formData.permissions">
                    <n-space vertical>
                      <n-checkbox
                        v-for="perm in permissions.filter(p => p.category === category)"
                        :key="perm.id"
                        :value="perm.name"
                      >
                        {{ perm.label }}
                      </n-checkbox>
                    </n-space>
                  </n-checkbox-group>
                </n-card>
              </n-grid-item>
            </n-grid>
          </n-checkbox-group>
        </n-form-item>
      </n-form>
      <template #action>
        <n-space justify="end">
          <n-button @click="showCreateModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>

    <!-- 查看权限弹窗 -->
    <n-modal
      v-model:show="showViewModal"
      preset="dialog"
      title="角色权限详情"
      :style="{ width: '500px' }"
    >
      <n-tree
        :data="permissionTreeData"
        :checked-keys="currentRolePermissions"
        checkable
        default-expand-all
      />
    </n-modal>
  </n-card>
</template>

<script setup>
import { ref, reactive, computed, h } from 'vue'
import { useMessage, NButton, NTag } from 'naive-ui'
import { AddCircleOutline, CreateOutline, TrashBinOutline, EyeOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const message = useMessage()
const userStore = useUserStore()
const roleStore = useRoleStore()

const showCreateModal = ref(false)
const showViewModal = ref(false)
const editingRole = ref(null)
const formRef = ref(null)
const currentRolePermissions = ref([])

const formData = reactive({
  name: '',
  label: '',
  description: '',
  permissions: []
})

const formRules = {
  name: [{ required: true, message: '请输入角色英文名称', trigger: 'blur' }],
  label: [{ required: true, message: '请输入角色中文标签', trigger: 'blur' }]
}

const roles = ref(roleStore.roles)
const permissions = ref(roleStore.permissions)

const permissionsByCategory = computed(() => {
  const categories = {}
  permissions.value.forEach(perm => {
    if (!categories[perm.category]) {
      categories[perm.category] = []
    }
  })
  return Object.keys(categories)
})

const permissionTreeData = computed(() => {
  const tree = []
  const categories = roleStore.getPermissionsByCategory()
  
  Object.entries(categories).forEach(([category, perms]) => {
    tree.push({
      key: category,
      label: category,
      children: perms.map(p => ({
        key: p.name,
        label: p.label
      }))
    })
  })
  
  return tree
})

const columns = computed(() => [
  { title: 'ID', key: 'id', width: 60 },
  { title: '角色名称', key: 'name', width: 120 },
  { title: '角色标签', key: 'label', width: 120 },
  { title: '描述', key: 'description', width: 200, ellipsis: { tooltip: true } },
  { 
    title: '权限数', 
    key: 'permissions', 
    width: 80,
    render: (row) => row.permissions?.length || 0
  },
  { title: '创建时间', key: 'createdAt', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    fixed: 'right',
    render: (row) => h('div', { style: 'display: flex; gap: 8px;' }, [
      h(NButton, {
        size: 'small',
        onClick: () => handleViewPermissions(row)
      }, { default: () => '查看权限', icon: () => h(EyeOutline) }),
      userStore.hasPermission('role:edit') || userStore.hasPermission('*') ? h(NButton, {
        size: 'small',
        onClick: () => handleEdit(row)
      }, { default: () => '编辑', icon: () => h(CreateOutline) }) : null,
      userStore.hasPermission('role:delete') || userStore.hasPermission('*') ? h(NButton, {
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

function handleViewPermissions(role) {
  currentRolePermissions.value = role.permissions || []
  showViewModal.value = true
}

function handleEdit(role) {
  editingRole.value = role
  formData.name = role.name
  formData.label = role.label
  formData.description = role.description
  formData.permissions = [...(role.permissions || [])]
  showCreateModal.value = true
}

function handleDelete(role) {
  message.warning('删除功能演示，实际项目中请调用 API')
}

function handleSubmit() {
  formRef.value?.validate((errors) => {
    if (!errors) {
      message.success(editingRole.value ? '角色更新成功' : '角色创建成功')
      showCreateModal.value = false
      editingRole.value = null
      formData.name = ''
      formData.label = ''
      formData.description = ''
      formData.permissions = []
    }
  })
}
</script>
