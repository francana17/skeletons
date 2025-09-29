/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import DispatcherService from 'emergya-dispatcher-cx/dist/v1/services/dispatcher';
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';

/** Import Logger dependencies */
// import Logger from 'emergya-dispatcher-cx/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-dispatcher-cx/dist/types/initialLogDetails';

/**
 * @class CustomDispatcherService
 *
 * @description Class for define all business logic for dispatcher.
 *
 * @author Alejandro Gomez | @agomezmoron
 */
class CustomDispatcherService extends DispatcherService {
  /**
   * It performs all the needed action to work with an operator. This method SHOULD BE overridden.
   *
   * @param request to be handled.
   *https://meet.google.com/uhi-cpkv-vib?authuser=0&hl=es
   * @author Estefania Barrera
   * @author Julio Amores
   * @author Alejandro Gomez
   *
   * @return a Promise with an Object. The Object represents the response of the action.
   */
  // protected async performOperatorAction(request): Promise<Object> {
  //  // TODO: YOUR CODE HERE
  // }

  /**
   * @function postProcessRequest
   *
   * @description hook to execute code after processing the request.
   *
   * @author Alejandro Gomez | @agomezmoron
   *
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async postProcessRequest(response: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed// return  new
    //  Promise<void>((resolve, reject) => {});
    return null;
  }

  /**
   * @function preProcessRequest
   *
   * @description hook to execute code before processing the request.
   *
   * @author Alejandro Gomez | @agomezmoron
   *
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async preProcessRequest(request: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed

    // Example log, you can fill customFields with any type of variables:
    // const log: InitialLogDetails = {
    //   level: 'debug',
    //   customFields: {
    //     timestamp: new Date(),
    //     sessionId: request.body.sessionID,
    //   },
    //   context: {
    //     httpRequest: {
    //       method: 'preProcessRequest',
    //       responseStatusCode: 200,
    //     },
    //   },
    // };
    // Logger.sendLog(request, log, 'Debug preProcessRequest');
    return null;
  }

  /**
   * @function processErrorRequest
   *
   * @description hook to execute the error event according to the
   * status code before processing the request.
   *
   * @author Estefania Barrera
   *
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  processErrorRequest(status: string, response: ObjectType): string {
    return status;
  }

  /**
   * @function processSendLogs
   *
   * @description hook to execute send of log error before processing the request.
   *
   * @author Emilio León | @eleon
   *
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async processSendLogs(error: ObjectType, request: ObjectType, response: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed// return  new
    //  Promise<void>((resolve, reject) => {});
    return new Promise<void>((resolve) => { resolve() });
  }

  /**
   * @function afterPerformingAction
   *
   * @description hook to execute code after performing the action (request to DF, operator, etc).
   *
   * @author Alejandro Gomez | @agomezmoron
   * @author Antonio Moro Bullón | @ambullon
   *
   */
  async afterPerformingAction(response: ObjectType): Promise<ObjectType> {
    return super.afterPerformingAction(response);
  }

  /**
   * @function addCustomKpis
   *
   * @author Alberto Machado | amachadogarcia
   * @author Juanma Ucero | jmucero
   *
   * @description hook to add new custom kpis
   *
   * @param response
   * @param request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async addCustomKpis(response: ObjectType, request: ObjectType): Promise<ObjectType> {
    return new Promise((resolve) => {
      resolve({});
    })
  }

  /**
   * @function websocketData
   *
   * @author José Luis Rosado Olmo | @jlrosado
   *
   * @description hook to execute code after socket connection.
   *
   * @param response
   * @param request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async websocketData(connection: ObjectType): Promise<ObjectType> {
    // TODO: Here you can implement your own extension if needed// return  new
    // connection.socket.on('message', (message) => {
    //   console.log(message);
    //   connection.socket.send('hola')
    // })
    return new Promise((resolve) => {
      resolve({});
    })
  }
}

export default CustomDispatcherService;
