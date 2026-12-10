module.exports = {
  apps: [
    {
      name: "aquapram-admin",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001 -H 127.0.0.1",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      time: true,
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],
};
