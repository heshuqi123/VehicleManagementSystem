import axios from 'axios'
import { message } from 'ant-design-vue'

const request = axios.create({
    baseURL: 'http://localhost:8080',
<<<<<<< HEAD
    timeout: 5000
=======
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
      }
>>>>>>> 629a544 (update)
})

// 请求拦截器
request.interceptors.request.use(
    config => {
        // 如果是上传文件，不处理数据格式
        if (config.headers['Content-Type'] === 'multipart/form-data') {
            return config
        }

        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器
request.interceptors.response.use(
    response => {
        return response.data
    },
    error => {
        message.error(error.message)
        return Promise.reject(error)
    }
)

export default request 