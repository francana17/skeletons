/* eslint-disable no-restricted-syntax */

/** Import main dependencies */

/** Import all Types */
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';
// TODO: uncomment to use salesforce
// import SalesforceTool from 'emergya-fulfillment-cx/dist/tools/salesforce';

// TODO: uncomment to use helpers
// import { sessionGetId } from 'emergya-fulfillment-cx/dist/helpers/session';
// import { redisCreateDocument, redisGetDocument } from 'emergya-fulfillment-cx/dist/helpers/redis';
// import {
//  payloadChangeData, payloadGetGroup, payloadTextGet, payloadTextSet,
// } from 'emergya-fulfillment-cx/dist/helpers/payload';
// import {
//  contextAdd, contextCallEvent, contextGet,
// } from 'emergya-fulfillment-cx/dist/helpers/contexts';
// import { loggerSend } from 'emergya-fulfillment-cx/dist/helpers/debug';

// TODO: uncomment to use parse
// import Parse from 'emergya-parse';

/** Import all Config */

/**
 * @description Declare all intent name for this intent .ts files
 *
 * @author Estefanía Barrera | estefaniabarrera
 */
const nameIntent = ['test'];

/**
 * @function init
 *
 * @description The logic to customize intents
 *
 * @param {ObjectType} request - Request object of route.
 *
 * @author Estefanía Barrera | estefaniabarrera
 */
const init = async (request: ObjectType): Promise<void> => {
  // Replace the following sample code (only shows the intent name)
  // by the parsing of the templates retrieving from DialogFlow
  // eslint-disable-next-line no-console
  console.log('Entra por el intent', request.body.intentInfo
    ? request.body.intentInfo.displayName
    : request.body.queryResult.intent.displayName);

  // example using salesforce
  /* if (request.body.queryResult.parameters.caseId) {
    const salesforceTool = new SalesforceTool();
    await salesforceTool.deleteCase(request.body.queryResult.parameters.caseId);
  } */

  // example using memorystore to save relevant information of the conversation
  /*
  const sessionId = sessionGetId(request);
  const memoryData = await redisGetDocument(sessionId, 'REDIS_USING_YOUR_TAG');
  memoryData.dni = request.body.queryResult.parameters.dni;
  redisCreateDocument(sessionId, 'REDIS_USING_YOUR_TAG', memoryData);
  */

  // example of replacing a template with relevant data
  /*
  const text = payloadTextGet(request);
  payloadTextSet(
    request,
    Parse.forReplace(
      { ID: memoryData.id },
      text,
    ),
  );
  */

  // fulfillmentMessages example structure
  /* "queryResult": {
      "fulfillmentMessages": [ {
          "payload": {
            "type": "...",
            "responses": [ {
                "channel": "web",
                "text": "Se ha eliminado el caso con id ${ID}"
                "reasonGroup": {
                  "reasonKey1": "foo 1",
                  "reasonKey2": "bar 2",
                }
                "otherData": { ... },
              }
          ]}
       }]
    }
  */
  // get data from a payload group/key
  // const payloadText = payloadGetGroup(request, 'reasonGroup', 'reasonKey1');
  // get whole group data
  // const payloadData = payloadGetData(request, 'otherData');
  // update group data
  // payloadChangeData(request, 'otherData', { ...payloadData, newData: 'foo' });

  // create contexts in df
  // contextAdd(request, 'contextName', /* life */ 5, { myParam: 'value' });
  // contextCallEvent(request, 'eventName', { param: 'event' });
  // contextGet always returns an object, so you can use destructuring and access its data directly.
  // const { parameters } = contextGet(request, 'contextName');

  // Handle errors
  // loggerSend(request, 'simple log to be writen on console or bq...');

  return Promise.resolve();
};

export {
  init,
  nameIntent,
};
