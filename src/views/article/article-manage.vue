<script setup>
import { ref, onMounted } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelSelect from './components/ChannelSelect.vue'
import ArticleEdit from './components/ArticleEdit.vue'
import { artGetArticleList,artDelService } from '@/api/article'
import { formatDate } from '@/utils/format'

// 文章列表数据
const articleList = ref([
  {
    id: 5961,
    title: '新的文章啊',
    pub_date: '2022-07-10 14:53:52.604',
    state: '已发布',
    cate_name: '体育',
  },
])
// 定义请求参数
const params = ref({
  pagenum: 1, // 当前页码
  pagesize: 4, // 每页显示条数
  cate_id: '',
  state: '',
})
// 总数据量
const total = ref(0)
// loading
const loading = ref(false)

// 处理删除事件
const onDeleteArticle = async (row) => {
  await ElMessageBox.confirm('你确认删除该文章信息吗？', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消'
  })
  await artDelService(row.id)
  ElMessage.success('删除成功')
  getArticleList()
}

// 获取文章列表数据
const getArticleList = async () => {
  loading.value = true
  const res = await artGetArticleList(params.value)
  articleList.value = res.data.data
  total.value = res.data.total
  // 时间格式化
  articleList.value.forEach((item) => {
    item.pub_date = formatDate(item.pub_date)
  })
  loading.value = false
}
onMounted(() => {
  getArticleList()
})

// 分页处理
const onSizeChange = (size) => {
  params.value.pagesize = size
  params.value.pagenum = 1
  getArticleList()
}
// 处理当前页码改变事件
const onCurrentChange = (page) => {
  params.value.pagenum = page
  getArticleList()
}
// 搜索
const search = () => {
  params.value.pagenum = 1
  getArticleList()
}

const articleEditRef = ref(null)
// 添加
const onAddArticle = () => {
  articleEditRef.value.open({})
}
const onSuccess = (type) => {
  if (type === 'add') {
    // 如果是添加，需要跳转渲染最后一页，编辑直接渲染当前页
    const lastPage = Math.ceil((total.value + 1) / params.value.pagesize)
    params.value.pagenum = lastPage
  }
  getArticleList()
}

// 编辑
const onEditArticle = (row) => {
  articleEditRef.value.open(row)
}
// 重置
const reset = () => {
  params.value = {
    pagenum: 1, // 当前页码
    pagesize: 4, // 每页显示条数
    cate_id: '',
    state: '',
  }
  getArticleList()
}
</script>
<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">添加文章</el-button>
    </template>
    <!-- 表单区域 -->
    <el-form inline>
      <el-form-item label="文章分类" style="width: 250px">
        <channel-select v-model:cate_id="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="文章状态" style="width: 250px">
        <el-select v-model="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item style="width: 250px">
        <el-button type="primary" @click="search">搜索</el-button>
        <el-button @click="reset">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格区域 -->
    <el-table :data="articleList" v-loading="loading">
      <el-table-column label="序号" type="index" width="100"></el-table-column>
      <el-table-column prop="title" label="文章标题">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="pub_date" label="发布时间"></el-table-column>
      <el-table-column prop="cate_name" label="文章分类"></el-table-column>
      <el-table-column prop="state" label="文章状态"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button
            type="primary"
            :icon="Edit"
            circle
            plain
            @click="onEditArticle(row)"
          ></el-button>
          <el-button
            type="danger"
            :icon="Delete"
            plain
            circle
            @click="onDeleteArticle(row)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页处理 -->
    <el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 4, 5, 10]"
      :background="true"
      layout="jumper, total, sizes, prev, pager, next"
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
      class="pagination"
    >
    </el-pagination>

    <!-- 添加编辑的抽屉 -->
    <article-edit ref="articleEditRef" @success="onSuccess"></article-edit>
  </page-container>
</template>
<style lang="scss" scoped>
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
</style>
