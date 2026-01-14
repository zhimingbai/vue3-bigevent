import request from '@/utils/request'

// 获取文章分类
export const getArticleChannels = () => {
  return request({
    url: '/my/cate/list',
    method: 'GET',
  })
}
