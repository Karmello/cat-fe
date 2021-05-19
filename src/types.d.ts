import { AxiosRequestConfig } from 'axios'
import { PayPalButtonProps } from 'react-paypal-button-v2'

declare module 'axios' {
  interface AxiosRequestConfig extends AxiosRequestConfig {
    start?: number
  }
}

declare module 'react-paypal-button-v2' {
  interface PayPalButtonProps extends PayPalButtonProps {
    onClick?: Function
    onCancel?: Function
  }
}
