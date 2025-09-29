/** Import main dependences */
// import CustomMemoryStore from '../../tools/memoryStore';
// import CxParamsTool from 'emergya-fulfillment-cx/dist/tools/cxParamsTool';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';
import CxRedirectTool from '../../tools/cxRedirectTool';

/**
 * @description Declare all fulfillment tag for this intent .ts files
 *
 * @author Alberto Machado | amachadogarcia
 */
const nameIntent = [
  'end_session',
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
  CxRedirectTool.pageRedirect(request, CxRedirectTool.getFlowId(request), 'END_SESSION');
  const result = { payload: { payloads: request.body.messages } };
  resolve(result);
});

export {
  init,
  nameIntent,
};
