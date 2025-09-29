/** Import main dependences */
// import CustomMemoryStore from '../../tools/memoryStore';
import CxParamsTool from 'emergya-fulfillment-cx/dist/tools/cxParamsTool';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';

/**
 * @description Declare all fulfillment tag for this intent .ts files
 *
 * @author Alberto Machado | amachadogarcia
 */
const nameIntent = [
  '[Prueba] - Prueba',
];

/**
 * @function init
 * @description The logic to customize intents
 * @param {any} request - Request object of route.
 * @author Alberto Machado | amachadogarcia
 *
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const init = (request: ObjectType): Promise<ObjectType> => new Promise((resolve, rejects) => {
  let params = CxParamsTool.getAllSessionParameters(request);
  // eslint-disable-next-line no-console
  console.log(`Session params before process intent: ${JSON.stringify(params)}`);

  request.body.messages[0].payload.responses.forEach((response, index) => {
    // eslint-disable-next-line no-template-curly-in-string
    if (params.test && response.text.includes('${prueba}')) {
      // eslint-disable-next-line no-template-curly-in-string
      request.body.messages[0].payload.responses[index].text = response.text.replace('${prueba}', params.test);
    }
  });

  CxParamsTool.cleanSessionParameter(request);
  params = CxParamsTool.getAllSessionParameters(request);
  // eslint-disable-next-line no-console
  console.log(`Session params after process intent ${JSON.stringify(params)}`);

  const result = { payload: { payloads: request.body.messages } };
  CxParamsTool.createSessionParameter(request, 'showon_test', true);
  params = CxParamsTool.getAllSessionParameters(request);
  // eslint-disable-next-line no-console
  console.log(`Session params after create showon param ${JSON.stringify(params)}`);

  resolve(result);
});

export {
  init,
  nameIntent,
};
