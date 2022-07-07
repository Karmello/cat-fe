import { AxiosRequestConfig as _AxiosRequestConfig } from 'axios'

declare module 'axios' {
  interface AxiosRequestConfig extends _AxiosRequestConfig {
    start?: number
  }
}
