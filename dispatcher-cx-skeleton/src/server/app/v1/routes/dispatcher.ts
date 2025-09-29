/** Import main dependencies */
import { FastifyInstance } from 'fastify';

/** Import all Services */
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';
import CustomDispatcherService from '../services/dispatcher';

/** Import all Middlewares */
import CustomDispatcherMiddleware from '../middlewares/dispatcher';

/** Import all Types */

/**
 * @class CustomDispatcherRoute
 *
 * @description Class for define versions of Route.
 *
 * @author Alejandro Gomez | @agomezmoron
 */
const CustomDispatcherRoute = (app: FastifyInstance, opts: ObjectType, done: () => void): void => {
  /**
    * Set Route into Fastify App with POST method and three middleware
    * for dispatcher.
    */
  app.route({
    method: 'POST',
    url: '/',
    async onRequest(request: ObjectType, reply: ObjectType) {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.onRequest(request, reply);
    },
    preParsing: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.preParsing(request, reply);
    },
    preHandler: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.preHandler(request, reply);
    },
    handler: async (request: ObjectType, reply: ObjectType) => {
      const service = new CustomDispatcherService();
      await service.handler(request, reply);
    },
    preSerialization: async (request: ObjectType, reply: ObjectType, payload: ObjectType) => {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.preSerialization(request, reply, payload);
    },
    onResponse: async (request: ObjectType, reply: ObjectType) => {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.onResponse(request, reply);
    },
  });

  /**
   * Set Route into Fastify App with GET method and middleware
   * for dispatcher websocket.
   */
  app.route({
    method: 'GET',
    url: '/',
    async onRequest(request: ObjectType, reply: ObjectType) {
      const middleware = new CustomDispatcherMiddleware();
      await middleware.onRequest(request, reply);
    },
    handler: async (request: ObjectType, reply: ObjectType) => {
      const service = new CustomDispatcherService();
      await service.handler(request, reply);
    },
    wsHandler: async (conn: ObjectType) => {
      // this will handle websockets connections
      conn.setEncoding('utf8')
      const service = new CustomDispatcherService();
      await service.websocketData(conn);
    },
  })
  done();
};

export default CustomDispatcherRoute;
