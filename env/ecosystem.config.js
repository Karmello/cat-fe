module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server.js',
      env: {
        SERVER_PORT: 443,
        NODE_ENV: 'production',
        API_URL: 'https://localhost:9000',
        API_PATH: '/api',
        AWS_REGION: 'eu-central-1',
        DISABLE_PAYMENT: 'no',
      },
      env_feature: {
        APP_ENV: 'remote-dev',
        EXTERNAL_API_URL: 'https://feature.ask-the-world.com:9000',
        AWS_BUCKET_NAME: 'ask-the-world-feature',
        AWS_BUCKET_URL: 'https://ask-the-world-feature.s3.eu-central-1.amazonaws.com',
        FULL_ACCOUNT_PAYMENT_LINK: 'https://buy.stripe.com/test_14kaIn1CD5nbbJubIJ',
        DONATION_PAYMENT_LINK: 'https://buy.stripe.com/test_fZe3fV6WXg1P9BmcMM',
      },
      env_master: {
        APP_ENV: 'remote-dev',
        EXTERNAL_API_URL: 'https://master.ask-the-world.com:9000',
        AWS_BUCKET_NAME: 'ask-the-world-master',
        AWS_BUCKET_URL: 'https://ask-the-world-master.s3.eu-central-1.amazonaws.com',
        FULL_ACCOUNT_PAYMENT_LINK: 'https://buy.stripe.com/test_14kaIn1CD5nbbJubIJ',
        DONATION_PAYMENT_LINK: 'https://buy.stripe.com/test_fZe3fV6WXg1P9BmcMM',
      },
      env_uat: {
        APP_ENV: 'remote-pre-prod',
        EXTERNAL_API_URL: 'https://uat.ask-the-world.com:9000',
        AWS_BUCKET_NAME: 'ask-the-world-uat',
        AWS_BUCKET_URL: 'https://ask-the-world-uat.s3.eu-central-1.amazonaws.com',
        FULL_ACCOUNT_PAYMENT_LINK: 'https://buy.stripe.com/bIYeXH8xu1b22Qg3cf',
        DONATION_PAYMENT_LINK: 'https://buy.stripe.com/5kAg1L00Y1b20I89AC',
      },
      env_prod: {
        APP_ENV: 'remote-prod',
      },
    },
  ],
}
