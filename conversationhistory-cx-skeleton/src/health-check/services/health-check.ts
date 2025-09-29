/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import HealthCheckService from 'emergya-conversation-history/dist/health-check/services/health-check';
import ObjectType from 'emergya-conversation-history/dist/types/object';

/**
 * @class CustomHealthCheckService
 *
 * @description Class for define all business logic for conversation history health checker.
 */
class CustomHealthCheckService extends HealthCheckService {
  /**
     * @function preProcessRequest
     *
     * @description hook to execute code before handler hook.
     *
     * @author Julio Amores| @jamores
     *
     */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  preProcessHandler = async (request: ObjectType): Promise<void> => {
    // TODO: Here you can implement your own extension if needed
  };

  /**
     * @function preProcessRequest
     *
     * @description hook to execute code after handler hook.
     *
     * @author Julio Amores| @jamores
     *
     */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  postProcessHandler = async (request: ObjectType, response: ObjectType): Promise<void> => {
    // TODO: Here you can implement your own extension if needed
  };
}

export default CustomHealthCheckService;
