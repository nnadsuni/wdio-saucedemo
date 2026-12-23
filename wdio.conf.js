export const config = {
  runner: 'local',
  specs: ['./features/**/*.feature'],
  maxInstances: 2,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: [
        ...(process.env.HEADED === 'true' ? [] : ['--headless=new']),
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--window-size=1366,768',
      ],
    },
  }],
  logLevel: 'warn',
  baseUrl: 'https://www.saucedemo.com',
  framework: 'cucumber',
  reporters: ['spec'],
  cucumberOpts: {
    import: ['./features/step-definitions/*.js'],
    timeout: 60000,
  },
};
