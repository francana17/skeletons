/* eslint-disable no-console */
/** Import main dependencies */

/** Import all Types */
import { ObjectType } from 'emergya-fulfillment-cx/dist/types/object';
import DfRequestTool from 'emergya-fulfillment-cx/dist/tools/dfRequestTool';
import SalesforceTool from 'emergya-fulfillment-cx/dist/tools/salesforce';

/** Import all Config */

/**
 * @description Declare all fulfillment tag for this intent .ts files
 *
 * @author Alberto Machado | amachadogarcia
 */
const nameIntent = [
  'salesforce',
];

// eslint-disable-next-line arrow-body-style, @typescript-eslint/no-unused-vars
const getChannel = (request) => {
  // eslint-disable-next-line no-nested-ternary
  return request.body ? (request.body.source ? request.body.source : request.body.payload.source) : 'desconocido';
};

/**
 * @function init
 *
 * @description The logic to customize intents
 *
 * @param {ObjectType} request - Request object of route.
 *
 */
const init = async (request: ObjectType): Promise<void> => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const randomId = Math.floor(Math.random() * 1000);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sessionId = DfRequestTool.getSession(request);
  const lead = {
    LastName: 'Last Name',
    FirstName: 'First Name',
    Phone: '600000000',
    Company: 'Mapfre',
  };

  try {
    const res = await SalesforceTool.createLead(lead);
    console.log(res);
  } catch (e) {
    console.log(e);
  }
};

export {
  init,
  nameIntent,
};
