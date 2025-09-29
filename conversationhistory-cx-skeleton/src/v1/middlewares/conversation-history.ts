/** Import all Types */
import ObjectType from 'emergya-conversation-history/dist/types/object';
// import PubSubSchemaDispatcher from 'emergya-conversation-history/dist/v1/schemas/pubsub-dispatcher';
// import PubSubSchemaFF from 'emergya-conversation-history/dist/v1/schemas/pubsub-ff';
// import PubSubFlattening from 'emergya-conversation-history/dist/v1/tools/pubsub/pubsub-flattening';

/** Import main dependencies */
import ConversationHistoryMiddleware from 'emergya-conversation-history/dist/v1/middlewares/conversation-history';
// import AnonymizerTools from 'emergya-conversation-history/dist/tools/anonymizerTools';

/** Import Logger dependencies */
// import Logger from 'emergya-conversation-history/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-conversation-history/dist/types/initialLogDetails';

/**
 * @class ConversationHistoryMiddleware
 *
 * @description Wrapper ConversationHistory Middleware.
 *
 * @author Alejandro Gomez | @agomezmoron
 * @author Mar Soult | @msoult
 */
class CustomConversationHistoryMiddleware extends ConversationHistoryMiddleware {
  // Override this if needed
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  async onRequest(request: ObjectType, reply: ObjectType): Promise<void> {
    // Example log, you can fill customFields with any type of variables:
    // const log: InitialLogDetails = {
    //   level: 'debug',
    //   customFields: {
    //     timestamp: new Date(),
    //     sessionId: request.body.sessionID,
    //   },
    //   context: {
    //     httpRequest: {
    //       method: 'onRequest',
    //       responseStatusCode: 200,
    //     },
    //   },
    // };
    // Logger.sendLog(request, log, 'Debug onRequest');
    return super.onRequest(request, reply);
  }

  // Override this if needed
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  async preParsing(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.preParsing(request, reply);
  }

  /**
   * @function preHandler
   *
   * @description To make a flattening and a serialization from original request
   *
   * @author Mar Soult | @msoult
   * @author Julio Amores | @jamores
   *
   * @param request: fastify.defaultQuery; reply: fastify.defaultQuery
   * @param reply
   * @example customFlattening(request)
   */
  // Override this if needed
  async preHandler(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.preHandler(request, reply);
  }

  // Override this if needed
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  async preSerialization(request: ObjectType, reply: ObjectType,
    payload: ObjectType): Promise<void> {
    return super.preSerialization(request, reply, payload);
  }

  // Override this if needed
  async onResponse(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.onResponse(request, reply);
  }

  /*
   * @function customFlattening
   *
   * @description hook to execute code after basic flattening (It would be executed in preHandler).
   *
   * @author Julio Amores | @jamores
   *
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  customFlattening = (request: ObjectType): ObjectType => {
    // TODO: Here you can implement your own customized flattening if needed
    //  If you need a reference of default schemas, you can get tem by using the following methods:
    //  PubSubSchemaDispatcher.getPubSubSchemaDispatcher();
    //  PubSubSchemaFF.getPubSubSchemaFF();
    //  PubSubFlattening.getBasicFlattening();
    const customFlattening: ObjectType = {};
    return customFlattening;
  };

  /**
   * @function customDeleteAnalyticsKPIs
   *
   * @description abstract method to implement in archetype middleware. this method must delete all
   * the extra keys added to the request in the service method customAddAnalyticsKPIs
   *
   * @returns {ObjectType}
   *
   * @param {ObjectType} customObject: the request once the deleteAnalyticsKPIs method has deleted
   * the standard Analytics keys
   *
   * example customDeleteAnalyticsKPIs(customObject :[{..}]);
   */
  // eslint-disable-next-line arrow-body-style
  customDeleteAnalyticsKPIs = (customObject: ObjectType): ObjectType => {
    // TODO: Here you can delete the new KPI's added in the service method customAddAnalyticsKPIs
    //  Any new key added or modified must be removed so that the KIP's report shown in Data Studio
    //  works as expected.
    //  By default the received customObject is returned.
    return customObject;
  };

  /**
   * @function customPageViewObject
   *
   * @description abstract method to implement in archetype middleware.
   *
   * @author Julio Amores | @jamores
   *
   * @returns {ObjectType}
   * @example customSerialization(request :{..});
   * @param {ObjectType} request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, arrow-body-style
  customPageViewObject = (request: ObjectType): ObjectType => {
    // TODO: Here you can create an object with param to be added to the default
    //  object sent in the pageview hit.
    //  The method receives the request in case any value needs to be taken from it.
    //  By default an empty object is returned.
    return {};
  };

  /**
   * @function customEventObject
   *
   * @description abstract method to implement in archetype middleware.
   *
   * @author Julio Amores | @jamores
   *
   * @returns {ObjectType}
   * @example customSerialization(request :{..});
   * @param {ObjectType} request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  customEventObject(request: ObjectType): ObjectType {
    // TODO: Here you can create an object with param to be added to the default
    //  object sent in the event hit.
    //  The method receives the request in case any value needs to be taken from it.
    //  By default an empty object is returned.
    return {};
  }

  /**
   * @function customAnonymization
   *
   * @description abstract method to implement in archetype middleware.
   *
   * @author Julio Amores | @jamores
   *
   * @example customSerialization();
   */
  customAnonymization = (): void => {
    // TODO: Here you can modify custom anonymization by adding or removing both
    //  regular expressions and fields to json dictionaries.
    //  Example1: AnonymizerTools.removeNames(['julio', 'amable', 'bienvenido'],
    //   AnonymizerTools.Language.ES, AnonymizerTools.InfoType.NAME);
    //  Example2: AnonymizerTools.pushNames(['diaz-gutierrez', 'saez de la maza'],
    //   AnonymizerTools.Language.ES, AnonymizerTools.InfoType.SURNAME);
    //  Example3: AnonymizerTools.pushRegexp(
    //    new RegExp(/[A-Z0-9<]{9}[0-9]{1}[A-Z]{3}[0-9]{7}[A-Z]{1}[0-9]{7}[A-Z0-9<]{14}[0-9]{2}/,
    //    'igms');
  };

  /**
   * Important!:
   * If you use the conversation history in on a prem-site, you need to override the method
   * getDLPInfoConfiguration(): DLPConfiguration to configure the DLPConfiguration you want
   * to use. By default it anonymizes with all the infotypes for the fields
   * assistantResponse and userMessage.
   */
}

export default CustomConversationHistoryMiddleware;
