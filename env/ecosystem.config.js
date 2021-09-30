module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server.js',
      env: {
        NODE_ENV: 'production',
        APP_ENV: 'remote-dev',
        SERVER_PORT: 8000,
        API_PATH: '/api',
        API_URL: 'https://localhost:9000',
        AWS_REGION: 'eu-central-1',
        AWS_BUCKET_NAME: 'ask-the-world-master',
        AWS_BUCKET_URL: 'https://ask-the-world-master.s3.eu-central-1.amazonaws.com',
      },
      env_feature: {
        API_URL: 'https://localhost:9000',
        AWS_BUCKET_NAME: 'ask-the-world-feature',
        AWS_BUCKET_URL: 'https://ask-the-world-feature.s3.eu-central-1.amazonaws.com',
      },
    },
  ],
}
