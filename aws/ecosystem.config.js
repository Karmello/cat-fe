module.exports = {
  apps: [
    {
      name: 'ask-the-world-fe',
      script: 'build/index.js',
      env: {
        PORT: 8000,
        NODE_ENV: 'production',
        REACT_APP_ENV: 'remote-dev',
        API_URL: 'https://ask-the-world-api-staging.herokuapp.com',
      },
    },
  ],
}
