/** Import main dependences */
// import CustomMemoryStore from '../../tools/memoryStore';
import CxParamsTool from 'emergya-fulfillment-cx/dist/tools/cxParamsTool';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';
import CxRedirectTool from '../../tools/cxRedirectTool';

/**
 * @description Declare all fulfillment tag for this intent .ts files
 *
 * @author Alberto Machado | amachadogarcia
 */
const nameIntent = [
  'agent',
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
  if (CxRedirectTool.getFlowId(request) !== process.env.EMERGYA_SERVER_AGENT_FLOW_ID) {
    CxRedirectTool.flowRedirect(request, process.env.EMERGYA_SERVER_AGENT_FLOW_ID);
  } else {
    const pageId = CxParamsTool.getSpecificSessionParameter(request, 'pageId');
    if (pageId) {
      CxRedirectTool.pageRedirect(request, process.env.EMERGYA_SERVER_AGENT_FLOW_ID, pageId.toString());
    }
    request.body.messages = [];
    CxParamsTool.removeSessionParameter(request, 'pageId');
  }
  const result = { payload: { payloads: request.body.messages } };

  resolve(result);
});

export {
  init,
  nameIntent,
};
