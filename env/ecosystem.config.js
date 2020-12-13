module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server/index.js',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        REACT_APP_ENV: 'remote-dev',
        API_PATH: '/api',
        API_URL: 'https://ask-the-world-master-1144547669.eu-central-1.elb.amazonaws.com:9000',
        AWS_REGION: 'eu-central-1',
        AWS_BUCKET_NAME: 'ask-the-world-dev',
        AWS_BUCKET_URL: 'https://ask-the-world-dev.s3.eu-central-1.amazonaws.com',
      },
      env_feature: {
        API_URL: 'https://ask-the-world-feature-507989894.eu-central-1.elb.amazonaws.com:9000',
      },
    },
  ],
}
