/* eslint-disable @typescript-eslint/no-unused-vars */

/** Import main dependencies */

import FulfillmentMiddleware from 'emergya-fulfillment-cx/dist/v1/middlewares/fulfillment';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';

/** Import Logger dependencies */
// import Logger from 'emergya-fulfillment-cx/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-fulfillment-cx/dist/types/initialLogDetails';

/**
 * @class FulfillmentMiddleware
 *
 * @description Fulfillment Middleware.
 *
 * @author Estefania Barrera | estefaniabarrera
 */
class CustomFulfillmentMiddleware extends FulfillmentMiddleware {
  // Override this if needed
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
  async preParsing(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.preParsing(request, reply);
  }

  // Override this if needed
  async preHandler(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.preHandler(request, reply);
  }

  // Override this if needed
  async preSerialization(request: ObjectType, reply: ObjectType,
    payload: ObjectType): Promise<void> {
    return super.preSerialization(request, reply, payload);
  }

  // Override this if needed
  async onResponse(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.onResponse(request, reply);
  }

  /**
   * @function postProcessRequest
   *
   * @description hook to execute code after preHandler.
   *
   * @author Estefanía Barrera | estefaniabarrera
   *
   */
  // eslint-disable-next-line class-methods-use-this
  async postProcessRequest(_request: ObjectType, _isIntentProcessed: boolean): Promise<ObjectType> {
    // TODO: Here you can implement your own extension if needed//
    return null;
  }

  /**
   * @function preProcessRequest
   *
   * @description hook to execute code before preHandler.
   *
   * @author Estefanía Barrera | estefaniabarrera
   *
   *
   */
  // eslint-disable-next-line class-methods-use-this
  async preProcessRequest(_request: ObjectType): Promise<ObjectType> {
    // TODO: Here you can implement your own extension if needed
    return null;
  }
}

export default CustomFulfillmentMiddleware;
