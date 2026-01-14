<script setup>
import { getArticleChannels } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'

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
const getChnnels = async () => {
  loading.value = true
  const { data } = await getArticleChannels()
  channels.value = data.data
  loading.value = false
}
onMounted(() => {
  getChnnels()
})

// 编辑分类
const onEditChannel = (row, index) => {
  console.log(row, index)
}

// 删除分类
const onDeleteChannel = (row, $index) => {
  console.log(row, $index)
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary">添加分类</el-button>
    </template>
    <el-table :data="channels" style="width: 100%" v-loading="loading">
      <el-table-column label="序号" width="100" type="index"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="{ row, $index }">
          <el-button
            type="primary"
            @click="onEditChannel(row, $index)"
            :icon="Edit"
            circle
            plain
          ></el-button>
          <el-button
            type="danger"
            @click="onDeleteChannel(row, $index)"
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
  </page-container>
</template>
<style lang="scss" scoped></style>
