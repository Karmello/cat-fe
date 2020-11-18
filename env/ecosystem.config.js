module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'server/index.js',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        REACT_APP_ENV: 'remote-dev',
        API_URL: 'http://ask-the-world-master-1144547669.eu-central-1.elb.amazonaws.com/api',
        API_PROXY_TARGET_URL:
          'http://ask-the-world-master-1144547669.eu-central-1.elb.amazonaws.com:90',
      },
    },
  ],
}
