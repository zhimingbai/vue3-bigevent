import request from '@/utils/request'

// 获取文章分类
export const getArticleChannels = () => {
  return request({
    url: '/my/cate/list',
    method: 'GET',
  })
}

// 添加文章分类
export const addArticleChannel = (data) => {
  return request({
    url: '/my/cate/add',
    method: 'POST',
    data,
  })
}

// 编辑文章分类
export const editArticleChannel = (data) => {
  return request({
    url: '/my/cate/info',
    method: 'PUT',
    data,
  })
}

// 删除文章分类
export const deleteArticleChannel = (id) => {
  return request({
    url: '/my/cate/del',
    method: 'DELETE',
    params: { id },
  })
}

// 获取文章列表
export const artGetArticleList = (params) => {
  return request({
    url: '/my/article/list',
    method: 'GET',
    params,
  })
}

// 添加文章
export const artPublishService=(data)=>{
  return request({
    url: '/my/article/add',
    method: 'POST',
    data,
  })
}
