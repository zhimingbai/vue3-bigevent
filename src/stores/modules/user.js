import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userGetInfo } from '@/api/user'

export const useUserStore = defineStore(
  'big-user',
  () => {
    // token
    const token = ref('')
    const setToken = (newToken) => {
      token.value = newToken
    }
    const removeToken = () => {
      token.value = ''
    }

    // user基本信息
    const user = ref({})
    const getUser = async () => {
      const res = await userGetInfo()
      user.value = res.data.data
    }
    const setUser = (newUser) => {
      user.value = newUser
    }

    return {
      token,
      setToken,
      removeToken,
      user,
      getUser,
      setUser,
    }
  },
  {
    persist: true,
  },
)
