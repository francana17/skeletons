/* eslint-disable @typescript-eslint/no-unused-vars */

/** Import main dependencies */
import DispatcherMiddleware from 'emergya-dispatcher-cx/dist/v1/middlewares/dispatcher';
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';

// Uncomment this if you what to override speech configs
// import SpeechConfigs from 'emergya-dispatcher-cx/src/config/speech-configs';

/** Import Logger dependencies */
// import Logger from 'emergya-dispatcher-cx/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-dispatcher-cx/dist/types/initialLogDetails';

/**
 * @class DispatcherMiddleware
 *
 * @description Wrapper Dispatcher Middleware.
 *
 * @author Alejandro Gomez | @agomezmoron
 */
class CustomDispatcherMiddleware extends DispatcherMiddleware {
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
    /**
     * Uncomment this if you want to override text to speech or speech to text configs
     * */
    // SpeechConfigs.setTextToSpeechOverConfig( { voiceConfig: {}, audioConfig: {} } )
    // SpeechConfigs.setSpeechToTextOverConfig( { main: {}, secondary: {} } )
    return super.preHandler(request, reply);
  }

  // Override this if needed
  /**
   * This hook is executed after the handler, if you want to customize the response of the dispatcher
   * it should be done here.
   */
  async preSerialization(request: ObjectType, reply: ObjectType,
    payload: ObjectType): Promise<void> {
    return super.preSerialization(request, reply, payload);
  }

  // Override this if needed
  async onResponse(request: ObjectType, reply: ObjectType): Promise<void> {
    return super.onResponse(request, reply);
  }
}

export default CustomDispatcherMiddleware;
