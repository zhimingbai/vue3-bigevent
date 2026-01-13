import request from '@/utils/request'

// 注册接口
export const userRegister = ({ username, password, repassword }) => {
  return request({
    url: '/api/reg',
    method: 'POST',
    data: {
      username,
      password,
      repassword,
    },
  })
}
