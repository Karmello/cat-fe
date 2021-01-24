import { AxiosRequestConfig } from 'axios'

declare module 'axios' {
  export interface AxiosRequestConfig extends AxiosRequestConfig {
    start?: number
  }
}
