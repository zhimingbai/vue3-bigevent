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
export const userUpdateInfoService = ({ id, nickname, email }) => {
  return request({
    url: '/my/userinfo',
    method: 'PUT',
    data: {
      id,
      nickname,
      email,
    },
  })
}

// 更新用户头像
export const userUploadAvatarService = (avatar) => {
  return request({
    url: '/my/update/avatar',
    method: 'PATCH',
    data: {
      avatar,
    },
  })
}

// 更新用户密码
export const userUpdatePassService = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })
