import { TYesOrNo } from 'utils/index'

type TEnv = {
  NODE_ENV: string
  APP_ENV: string
  APP_LANG: string
  API_PATH: string
  API_URL: string
  AWS_BUCKET_URL: string
  AWS_REGION: string
  AWS_BUCKET_NAME: string
  AWS_ACCESS_KEY_ID: string
  AWS_SECRET_ACCESS_KEY: string
  STRIPE_PUBLISHABLE_KEY: string
  DISABLE_PAYMENT: TYesOrNo
  DONATION_PAYMENT_LINK: string
  FULL_ACCOUNT_PAYMENT_LINK: string
}

export default TEnv
