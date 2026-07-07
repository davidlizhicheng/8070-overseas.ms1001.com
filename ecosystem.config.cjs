module.exports = {
  apps: [
    {
      name: "overseas-8070",
      script: "server.js",
      cwd: "/www/wwwroot/overseas.ms1001.com",
      env: {
        NODE_ENV: "production",
        PORT: "8070"
      }
    }
  ]
};
