/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import { ObjectType } from 'emergya-fulfillment-cx/dist/types';
import HealthCheckService from 'emergya-fulfillment-cx/dist/health-check/services/health-check';

/**
 * @class CustomHealthCheckService
 *
 * @description Class for define all business logic for fulfillment health checker.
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
  // eslint-disable-next-line class-methods-use-this
  async preProcessHandler(_request: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
  }

  /**
     * @function preProcessRequest
     *
     * @description hook to execute code after handler hook.
     *
     * @author Julio Amores| @jamores
     *
     */
  // eslint-disable-next-line class-methods-use-this
  async postProcessHandler(_request: ObjectType, _response: ObjectType): Promise<void> {
    // TODO: Here you can implement your own extension if needed
  }
}

export default CustomHealthCheckService;
