/**
 * Wrapper Route Api Connector
 * @description Wrapper class for define versions of Route Api Connector.
 */
import ObjectType from 'emergya-conversation-history/dist/types/object';

/** Import main dependencies */
import { FastifyInstance } from 'fastify';

/** Import all Services */
import CustomHealthCheckService from '../services/health-check';

/**
 * @class CustomHealthCheckRoute
 *
 * @description Class for define versions of Route.
 *
 * @author Julio Amores | @jamores
 */
const CustomHealthCheckRoute = async (app: FastifyInstance): Promise<void> => {
  /**
 * Set Route into Fastify App with GET method.
 */
  app.route({
    method: 'GET',
    url: '/',
    handler: async (request: ObjectType, reply: ObjectType) => {
      // Resolve business model.
      const service = new CustomHealthCheckService();
      await service.handler(request, reply);
    },
  });
};

export default CustomHealthCheckRoute;
