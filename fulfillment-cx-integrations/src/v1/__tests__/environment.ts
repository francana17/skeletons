/**
 * @class ActiveService
 *
 * @description Class that defines methods for checking whether the service is activated.
 */
class Environment {
  /**
   * @function getPort
   *
   * @description getting the complete path where the service is deployed
   *
   * @author Julio Amores
   */
  static getDeployedService(): string {
    return 'http://localhost:8081';
  }
}
export default Environment;
