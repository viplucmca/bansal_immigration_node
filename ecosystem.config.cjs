/** PM2 process for staging/production Node host (Apache proxies to port 3001). */
module.exports = {
  apps: [
    {
      name: 'staging-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3001',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};