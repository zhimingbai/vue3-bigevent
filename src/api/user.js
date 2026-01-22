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

// 登录接口
export const userLogin = ({ username, password }) => {
  return request({
    url: '/api/login',
    method: 'POST',
    data: {
      username,
      password,
    },
  })
}

// 获取用户的基本信息
export const userGetInfo = () => {
  return request({
    url: 'my/userinfo',
    method: 'GET',
  })
}

// 更新用户的基本信息
export const userUpdateInfoService=({id,nickname,email})=>{
  return request({
    url:'/my/userinfo',
    method:'PUT',
    data:{
      id,
      nickname,
      email,
    }
  })
}
