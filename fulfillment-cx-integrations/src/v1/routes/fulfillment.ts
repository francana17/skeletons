/** Import main dependencies */
import { FastifyInstance } from 'fastify';

/** Import all Middleware */
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';
import CustomFulfillmentMiddleware from '../middlewares/fulfillment';
import CustomFulfillmentService from '../services/fulfillment';

/** Import all Types */
/**
 * @class CustomFulfillmentRouteCX
 *
 * @description Class for define versions of Route.
 *
 * @author Estefanía Barrera | estefaniabarrera
 */
const CustomFulfillmentRouteV1 = (app: FastifyInstance, opts: ObjectType, done: () => void): void => {
  /**
   * Set Route into Fastify App with POST method and three middlewares
   * for dispatcher.
   */

  app.route({
    method: 'POST',
    url: '/',
    async onRequest(request: ObjectType, reply: ObjectType) {
      const middleware = new CustomFulfillmentMiddleware();
      await middleware.onRequest(request, reply);
    },
    preParsing: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomFulfillmentMiddleware();
      await middleware.preParsing(request, reply);
    },
    preHandler: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomFulfillmentMiddleware();
      await middleware.preHandler(request, reply);
    },
    handler: async (request: ObjectType, reply: ObjectType) => {
      const service = new CustomFulfillmentService();
      await service.handler(request, reply);
    },
    preSerialization: async (request: ObjectType, reply: ObjectType, payload: ObjectType) => {
      const middleware = new CustomFulfillmentMiddleware();
      await middleware.preSerialization(request, reply, payload);
    },
    onResponse: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomFulfillmentMiddleware();
      await middleware.onResponse(request, reply);
    },
  });
  done();
};

export default CustomFulfillmentRouteV1;
