import { dayjs } from 'element-plus'

// 时间格式化
export const formatDate = (time) => {
  return dayjs(time).format('YYYY年MM月DD日')
}
