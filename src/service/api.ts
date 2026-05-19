import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
})

api.interceptors.request.use(
  (config) => {

    console.log(
      'Request:',
      config.url
    )

    return config
  },

  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {

    console.log(
      'Response:',
      response.status
    )

    return response
  },

  (error) => {

    console.error(
      'API Error:',
      error
    )

    return Promise.reject(error)
  }
)