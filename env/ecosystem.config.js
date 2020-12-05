module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server/index.js',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        REACT_APP_ENV: 'remote-dev',
        API_URL: '/api',
        API_PROXY_TARGET_URL:
          'https://ask-the-world-api-master-795011334.eu-central-1.elb.amazonaws.com',
        AWS_REGION: 'eu-central-1',
        AWS_BUCKET_NAME: 'ask-the-world-dev',
        AWS_BUCKET_URL: 'https://ask-the-world-dev.s3.eu-central-1.amazonaws.com',
        ROOT_TEMPLATE_PATH: 'client/index.html',
        STATIC_RESOURCES_PATH: 'client',
      },
      env_feature: {
        API_PROXY_TARGET_URL:
          'https://ask-the-world-api-feature-422752572.eu-central-1.elb.amazonaws.com',
      },
    },
  ],
}
