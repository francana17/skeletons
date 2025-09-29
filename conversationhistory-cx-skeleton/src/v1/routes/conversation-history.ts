/**
 * Wrapper Route Conversation History
 * @description Wrapper class for define versions of Route Conversation History.
 */

/** Import main dependencies */
import { FastifyInstance } from 'fastify';
import ObjectType from 'emergya-conversation-history/dist/types/object';

/** Import all Services */
import ConversationHistoryService from '../services/conversation-history';

/** Import all Middlewares */
import ConversationHistoryMiddleware from '../middlewares/conversation-history';

const CustomConversationHistoryRoute = async (
  app: FastifyInstance,
): Promise<void> => {
  /**
   * Set Route into Fastify App with POST method and middlewares.
   */
  app.route({
    method: 'POST',
    url: '/',
    onRequest: async (request: ObjectType, reply: ObjectType) => {
      const conversationHM = new ConversationHistoryMiddleware();
      await conversationHM.onRequest(request, reply);
    },
    preParsing: async (request: ObjectType, reply: ObjectType) => {
      const conversationHM = new ConversationHistoryMiddleware();
      await conversationHM.preParsing(request, reply);
    },
    preHandler: async (request: ObjectType, reply: ObjectType) => {
      const conversationHM = new ConversationHistoryMiddleware();
      await conversationHM.preHandler(request, reply);
    },
    handler: async (request: ObjectType, reply: ObjectType) => {
      const conversationHS = new ConversationHistoryService();
      await conversationHS.handler(request, reply);
    },
    preSerialization: async (request: ObjectType, reply: ObjectType, payload: ObjectType) => {
      const conversationHM = new ConversationHistoryMiddleware();
      await conversationHM.preSerialization(request, reply, payload);
    },
    onResponse: async (request: ObjectType, reply: ObjectType) => {
      const conversationHM = new ConversationHistoryMiddleware();
      await conversationHM.onResponse(request, reply);
    },
  });
};

export default CustomConversationHistoryRoute;
