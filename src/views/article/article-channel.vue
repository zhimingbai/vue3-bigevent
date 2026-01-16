<script setup>
import { getArticleChannels, deleteArticleChannel } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import ChannelEdit from '@/views/article/components/ChannelEdit.vue'
import { ElMessage } from 'element-plus'
// import { ElMessageBox } from 'element-plus'

// 文章分类列表
const channels = ref([
  {
    id: 0,
    cate_name: '',
    cate_alias: '',
  },
])
// 加载中状态
const loading = ref(false)

// 引入 ChannelEdit 组件实例
const dialog = ref()

// 获取文章分类列表
const getChannels = async () => {
  loading.value = true
  const { data } = await getArticleChannels()
  channels.value = data.data
  loading.value = false
}
onMounted(() => {
  getChannels()
})

// 编辑分类
const onEditChannel = (row) => {
  // console.log(row, index)
  dialog.value.open(row)
}

// 删除分类
const onDeleteChannel = async (row) => {
  await ElMessageBox.confirm('确定删除分类吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
  await deleteArticleChannel(row.id)
  ElMessage.success('删除成功')
  getChannels()
}

// 处理添加分类
const onAddChannel = () => {
  dialog.value.open({})
}

// 处理分类成功
const onSuccess = () => {
  getChannels()
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" @click="onAddChannel">添加分类</el-button>
    </template>
    <el-table :data="channels" style="width: 100%" v-loading="loading">
      <el-table-column label="序号" width="100" type="index"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button
            type="primary"
            @click="onEditChannel(row)"
            :icon="Edit"
            circle
            plain
          ></el-button>
          <el-button
            type="danger"
            @click="onDeleteChannel(row)"
            :icon="Delete"
            circle
            plain
          ></el-button>
        </template>
      </el-table-column>
      <el-table-column
        ><template #empty><el-empty description="暂无数据"></el-empty></template>
      </el-table-column>
    </el-table>
    <channel-edit ref="dialog" @success="onSuccess"></channel-edit>
  </page-container>
</template>
<style lang="scss" scoped></style>
