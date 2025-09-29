/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import HealthCheckService from 'emergya-dispatcher-cx/dist/health-check/services/health-check';
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';

/**
 * @class CustomHealthCheckService
 *
 * @description Class for define all business logic for dispatcher health checker.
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async preProcessHandler(request: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
    return new Promise<void>((resolve) => { resolve(); });
  }

  /**
     * @function preProcessRequest
     *
     * @description hook to execute code after handler hook.
     *
     * @author Julio Amores| @jamores
     *
     */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars,class-methods-use-this
  async postProcessHandler(request: ObjectType, response: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
    return new Promise<void>((resolve) => { resolve(); });
  }
}

export default CustomHealthCheckService;
