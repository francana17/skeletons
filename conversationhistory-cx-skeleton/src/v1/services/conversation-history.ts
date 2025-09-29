/** Import main dependencies */
import ConversationHistoryService from 'emergya-conversation-history/dist/v1/services/conversation-history';
import ObjectType from 'emergya-conversation-history/dist/types/object';
// import PubSubSerialization from 'emergya-conversation-history/dist/v1/tools/pubsub/pubsub-serialization';

/** Import Logger dependencies */
// import Logger from 'emergya-conversation-history/dist/tools/logger';
// import { InitialLogDetails } from 'emergya-conversation-history/dist/types/initialLogDetails';

class CustomConversationHistoryService extends ConversationHistoryService {
  /**
   * @function customSerialization
   *
   * @description hook to execute code after default serialization it is used in the handler method.
   *
   * @author Julio Amores | @jamores
   *
   * @returns ObjectType
   * @param request: the flatten request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  customSerialization = (request: ObjectType): ObjectType => {
    // TODO: Here you can implement your own serialization if needed
    // For this purpose the following methods can be used:
    //  customSerialization = PubSubSerialization.addNewKPI(customSerialization, newKey, newValue);
    //  customSerialization =
    // PubSubSerialization.changeValue(customSerialization, keyName, newValue);
    //  customSerialization =
    // PubSubSerialization.renameKey(customSerialization, originalKeyName, newKeyName);
    //  customSerialization = PubSubSerialization.deleteKpi(customSerialization, keyname);
    const customSerialization: ObjectType = {};
    // Example log, you can fill customFields with any type of variables:
    // const log: InitialLogDetails = {
    //   level: 'debug',
    //   customFields: {
    //     timestamp: new Date(),
    //     sessionId: request.body.sessionID,
    //   },
    //   context: {
    //     httpRequest: {
    //       method: 'customSerialization',
    //       responseStatusCode: 200,
    //     },
    //   },
    // };
    // Logger.sendLog(request, log, 'Debug customSerialization');
    return customSerialization;
  };

  /**
   * @function modifyDefaultSerialization
   *
   * @description hook to modify default serialization if needed.
   *
   * @author Julio Amores | @jamores
   *
   * @returns ObjectType
   *
   * @param toPubSub:.
   * @param request: the flatten request.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/explicit-module-boundary-types
  modifyDefaultSerialization = (toPubSub: ObjectType, request: ObjectType) => {
    // TODO: Here you can modify the default serialization if needed
    // For this purpose the following methods can be used:
    //  toPubSub = PubSubSerialization.addNewKPI(toPubSub, newKey, newValue);
    //  toPubSub = PubSubSerialization.changeValue(toPubSub, keyName, newValue);
    //  toPubSub = PubSubSerialization.renameKey(toPubSub, originalKeyName, newKeyName);
    //  toPubSub = PubSubSerialization.deleteKpi(toPubSub, keyname);

  };

  /**
   * @function customAddAnalyticsKPIs
   *
   * @description hook to modify the serialized request in case the standard Analytics
   * KPI's need to be modified.
   *
   * @author Julio Amores | @jamores
   *
   * @returns {ObjectType}
   * @param {ObjectType} customObject: The customized request with all the keys needed for analytics
   * @param {ObjectType} request: The flattened request
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, arrow-body-style
  customAddAnalyticsKPIs = (customObject: ObjectType, request: ObjectType): ObjectType => {
    // TODO: Here you can modify the params to add to the customObject which is used in the
    //  hook onResponse in case there is the need to add new params to the hit to Analytics 360.
    //  The request is also received to take any value form it.
    //  By default, the 1st param is returned.
    return customObject;
  };
}

export default CustomConversationHistoryService;
