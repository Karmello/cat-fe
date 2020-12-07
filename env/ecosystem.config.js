module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        REACT_APP_ENV: 'remote-dev',
        API_URL: '/api',
        API_PROXY_TARGET_URL: 'https://localhost:9000',
        AWS_REGION: 'eu-central-1',
        AWS_BUCKET_NAME: 'ask-the-world-dev',
        AWS_BUCKET_URL: 'https://ask-the-world-dev.s3.eu-central-1.amazonaws.com',
      },
    },
  ],
}
