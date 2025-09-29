/**
 * Wrapper Route Api Connector
 * @description Wrapper class for define versions of Route Api Connector.
 */

/** Import main dependences */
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
/* eslint-disable @typescript-eslint/explicit-module-boundary-types,
  @typescript-eslint/no-explicit-any,
  @typescript-eslint/ban-types
*/
const CustomHealthCheckRoute = (app: FastifyInstance, opts: object, done: any): any => {
  /**
     * Set Route into Fastify App with POST method and three middlewares
     * for fulfillment.
     */

  /**
    /**
     * Set Route into Fastify App with GET method.
     */
  app.route({
    method: 'GET',
    url: '/',
    handler: async (request: object, reply: object) => {
      // Resolve business model.
      const service = new CustomHealthCheckService();
      await service.handler(request, reply);
    },
  });
  done();
};
/* eslint-enable @typescript-eslint/explicit-module-boundary-types,
  @typescript-eslint/no-explicit-any,
  @typescript-eslint/ban-types
*/

export default CustomHealthCheckRoute;
