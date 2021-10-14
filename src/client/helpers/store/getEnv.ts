import { TEnv, TYesOrNo } from 'utils/index'

export default (): TEnv => ({
  NODE_ENV: process.env.NODE_ENV,
  APP_ENV: process.env.APP_ENV,
  APP_LANG: process.env.APP_LANG,
  API_PATH: process.env.API_PATH,
  API_URL: process.env.API_URL,
  AWS_REGION: process.env.AWS_REGION,
  AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
  AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY,
  DISABLE_PAYMENT: process.env.DISABLE_PAYMENT as TYesOrNo,
  DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
  FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
})
