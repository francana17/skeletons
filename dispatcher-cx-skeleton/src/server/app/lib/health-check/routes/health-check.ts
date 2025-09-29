/**
 * Wrapper Route Api Connector
 * @description Wrapper class for define versions of Route Api Connector.
 */

/** Import main dependences */
import { FastifyInstance } from 'fastify';

/** Import all Services */
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';
import CustomHealthCheckService from '../services/health-check';

/**
 * @class CustomHealthCheckRoute
 *
 * @description Class for define versions of Route.
 *
 * @author Julio Amores | @jamores
 */
const CustomHealthCheckRoute = (app: FastifyInstance, opts: ObjectType, done: () => void): void => {
  /**
     * Set Route into Fastify App with POST method and three middlewares
     * for dispatcher.
     */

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
  done();
};

export default CustomHealthCheckRoute;
