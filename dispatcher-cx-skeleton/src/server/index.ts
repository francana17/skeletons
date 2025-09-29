import App from './app';
import cfg from './config/env';

/** Run the server! */
(async (): Promise<void> => {
  try {
    // here init singletons, connect external services, dbs...

    // finally run app
    await App.run(cfg.addr, cfg.port);
  } catch (err) {
    console.error(err);
  }
})();
