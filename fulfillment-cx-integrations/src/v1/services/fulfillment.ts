/* eslint-disable no-restricted-syntax */
/* eslint-disable class-methods-use-this */
/** Import main dependencies */
import FulfillmentService from 'emergya-fulfillment-cx/dist/v1/services/fulfillment';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types';

/** Import Logger dependencies */
// import Logger from 'emergya-fulfillment-cx/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-fulfillment-cx/dist/types/initialLogDetails';

/**
 * @class CustomFulfillmentServices
 *
 * @description Class for define all business logic for fulfillment.
 */
class CustomFulfillmentService extends FulfillmentService {
  // Override this if needed
  async handler(
    request: ObjectType,
    reply: ObjectType,
  ): Promise<void> {
    // Example log, you can fill customFields with any type of variables:
    // const log: InitialLogDetails = {
    //   level: 'debug',
    //   customFields: {
    //     timestamp: new Date(),
    //     sessionId: request.body.sessionID,
    //   },
    //   context: {
    //     httpRequest: {
    //       method: 'handler',
    //       responseStatusCode: 200,
    //     },
    //   },
    // };
    // Logger.sendLog(request, log, 'Debug handler');
    await super.handler(request, reply);
  }

  /**
   * @function preProcessRequest
   *
   * @description hook to execute code before handler hook.
   *
   * @author Mar Soult | msoult
   *
   */
  async preProcessHandler(_request: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
  }

  /**
   * @function preProcessRequest
   *
   * @description hook to execute code after handler hook.
   *
   * @author Mar Soult | msoult
   *
   */
  async postProcessHandler(_request: ObjectType, _response: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
  }

  /**
* @function processGooglePayloads
*
* @description function to override or extend the complex payload for google assistant
* @param processAssistant an object with payload name as keys and
* a function as value to process the response
* which return an array of strings as elements of the response
* e.g.
*  [PAYLOADTYPE.CAROUSEL]: (response) => {
    const { elements, title } = response;
    const selector = [];
    const res = title ? [this.parseElement(title)] : [];
    let numElement = 0;
    elements.forEach((e) => {
      numElement += 1;
      selector.push({
        num: numElement,
        title: e.buttons[0].title,
        payload: e.buttons[0].payload,
        event: !!e.buttons[0].event,
      });
      const obj = this.parseElement(e.title, numElement);
      res.push(obj);
    });
    return {res, selector};
  }
*  @param complexPayloads an array with the payloads which be processed
*  by default:
* [PAYLOADTYPE.CAROUSEL,
  PAYLOADTYPE.QUICK_REPLIES,
  PAYLOADTYPE.BUTTON,
  PAYLOADTYPE.SURVEY,
]
*
* @author adrianagm
*
*/
  async processGooglePayloads(_processAssistant: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
    // e.g
    // processAssistant.complexPayloads.push('newpayload');
    // processAssistant.processFunctions['new_payload']=(response, selector, res) => {
    //  return {res, selector};};
  }

  /**
  * @function processWhatsappPayloads
  *
  * @description function to override or extend the complex payload for whatsapp
  * @param processFunctions an object with payload name as keys and
  *  a function as value to process the response
  * @param complexPayloads an array with the payloads which be processed
  *
  * @author adrianagm
  *
  */
  async processWhatsappPayloads(_processWhatsapp: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
    // in the same way as processGooglePayloads
  }

  /**
  * @function processAlexaPayloads
  *
  * @description function to override or extend the complex payload for alexa
  * @param processFunctions an object with payload name as keys and
  * a function as value to process the response
  * @param complexPayloads an array with the payloads which be processed
  * @author adrianagm
  *
  */
  async processAlexaPayloads(_processAlexa: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
    // in the same way as processGooglePayloads
  }
}

export default CustomFulfillmentService;
