export default {
  port: Number(process.env.EMERGYA_SERVER_PORT) || 8000,
  addr: process.env.EMERGYA_SERVER_ADDR || '0.0.0.0',
};
