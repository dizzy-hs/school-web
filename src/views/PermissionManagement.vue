<template>
  <n-card title="权限管理" :bordered="false">
    <template #header-extra>
      <n-space>
        <n-input
          v-model:value="searchValue"
          placeholder="搜索权限名称或标签"
          clearable
          style="width: 250px"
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
          新建权限
        </n-button>
      </n-space>
    </template>

    <n-collapse :default-expanded-names="['all']">
      <n-collapse-item
        v-for="(perms, category) in groupedPermissions"
        :key="category"
        :title="category"
        :name="category"
      >
        <n-data-table
          :columns="columns"
          :data="perms"
          :pagination="false"
          striped
          size="small"
        />
      </n-collapse-item>
    </n-collapse>

    <!-- 创建权限弹窗 -->
    <n-modal
      v-model:show="showCreateModal"
      preset="dialog"
      title="新建权限"
      :style="{ width: '500px' }"
    >
      <n-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-placement="left"
        label-width="80"
      >
        <n-form-item label="权限名称" path="name">
          <n-input v-model:value="formData.name" placeholder="请输入权限标识符 (如：user:create)" />
        </n-form-item>
        <n-form-item label="权限标签" path="label">
          <n-input v-model:value="formData.label" placeholder="请输入权限中文标签" />
        </n-form-item>
        <n-form-item label="所属分类" path="category">
          <n-select
            v-model:value="formData.category"
            :options="categoryOptions"
            placeholder="请选择权限分类"
          />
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
import { useMessage, NTag } from 'naive-ui'
import { SearchOutline, AddCircleOutline } from '@vicons/ionicons5'
import { useUserStore } from '../store/user'
import { useRoleStore } from '../store/role'

const message = useMessage()
const userStore = useUserStore()
const roleStore = useRoleStore()

const searchValue = ref('')
const showCreateModal = ref(false)
const formRef = ref(null)

const formData = reactive({
  name: '',
  label: '',
  category: ''
})

const formRules = {
  name: [
    { required: true, message: '请输入权限名称', trigger: 'blur' },
    { pattern: /^[a-z]+:[a-z]+$/, message: '权限格式应为 module:action (如：user:create)', trigger: 'blur' }
  ],
  label: [{ required: true, message: '请输入权限标签', trigger: 'blur' }],
  category: [{ required: true, message: '请选择权限分类', trigger: 'change' }]
}

const permissions = ref(roleStore.permissions)

const categoryOptions = computed(() => {
  const categories = new Set(permissions.value.map(p => p.category))
  return Array.from(categories).map(c => ({ label: c, value: c }))
})

const groupedPermissions = computed(() => {
  const groups = {}
  let filtered = permissions.value
  
  if (searchValue.value) {
    filtered = permissions.value.filter(p => 
      p.name.toLowerCase().includes(searchValue.value.toLowerCase()) ||
      p.label.toLowerCase().includes(searchValue.value.toLowerCase())
    )
  }
  
  filtered.forEach(perm => {
    if (!groups[perm.category]) {
      groups[perm.category] = []
    }
    groups[perm.category].push(perm)
  })
  
  return groups
})

const columns = computed(() => [
  { title: 'ID', key: 'id', width: 60 },
  { title: '权限名称', key: 'name', width: 180 },
  { title: '权限标签', key: 'label', width: 150 },
  { 
    title: '分类', 
    key: 'category', 
    width: 120,
    render: (row) => h(NTag, { type: 'info' }, { default: () => row.category })
  },
  {
    title: '操作',
    key: 'actions',
    width: 100,
    render: () => h('span', { style: 'color: #999; font-size: 12px;' }, '演示模式')
  }
])

function handleSearch() {
  // 搜索逻辑已在 groupedPermissions 中实现
}

function handleSubmit() {
  formRef.value?.validate((errors) => {
    if (!errors) {
      message.success('权限创建成功（演示）')
      showCreateModal.value = false
      formData.name = ''
      formData.label = ''
      formData.category = ''
    }
  })
}
</script>

<style scoped>
.n-collapse {
  margin-top: 16px;
}
</style>
