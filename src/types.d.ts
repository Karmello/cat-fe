import { AxiosRequestConfig } from 'axios'

declare module 'axios' {
  interface AxiosRequestConfig extends AxiosRequestConfig {
    start?: number
  }
}
