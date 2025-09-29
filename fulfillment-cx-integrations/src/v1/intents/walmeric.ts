/* eslint-disable no-console */
/** Import main dependences */
import WalmericTool from 'emergya-fulfillment-cx/dist/tools/walmeric';
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';

/**
 * @description Declare all fulfillment tag for this intent .ts files
 *
 * @author Alberto Machado | amachadogarcia
 */
const nameIntent = [
  'walmeric',
];

/**
 * @function init
 * @description The logic to customize intents
 * @param {any} request - Request object of route.
 * @author Alberto Machado | amachadogarcia
 *
 */
const init = async (request: ObjectType): Promise<void> => {
  if (WalmericTool.isWalmericConfigured()) {
    const data = {
      leadId: request.body.payload.leadId,
      phone: '600000000',
      name: 'Name',
      surname: 'Surname',
      eExternals: [],
      eConversation: [],
    }
    try {
      const res = await WalmericTool.registerLead(data);
      console.log('Successfully registered Walmeric Lead', res);
    } catch (e) {
      console.log('Error registering Walmeric Lead', e);
      console.log(JSON.stringify(data));
    }
  }
};

export {
  init,
  nameIntent,
};
