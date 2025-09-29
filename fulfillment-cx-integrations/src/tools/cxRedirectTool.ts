import { ObjectType } from 'emergya-fulfillment-cx/dist/types';

/**
 * @class CxRedirectTool
 *
 * @description Class with static methods which allow to add redirect conditions easily.
 */
class CxRedirectTool {
  /**
   * @function flowRedirect
   *
   * @description It will append a target_flow to the response in order to redirect the current
   * conversation to another flow.
   *
   * @author Juanma Ucero | jmucero97
   *
   * @param {ObjectType} request - DF-CX request.
   * @param {string} flowId - id of the target flow.
   */
  public static flowRedirect(
    request: ObjectType, flowId: string,
  ): void {
    // eslint-disable-next-line
    request.body.target_flow = `projects/${CxRedirectTool
      .getProjectId(request)}/locations/${CxRedirectTool
      .getLocation(request)}/agents/${CxRedirectTool
      .getAgentId(request)}/flows/${flowId}`;
  }

  /**
   * @function pageRedirect
   *
   * @description It will append a target_page to the response in order to redirect the current
   * conversation to another flow/page.
   *
   * @author Juanma Ucero | jmucero97
   *
   * @param {ObjectType} request - DF-CX request.
   * @param {string }flowId - id of the target flow.
   * @param {string} pageId - id of the target page.
   */
  public static pageRedirect(
    request: ObjectType, flowId: string, pageId: string,
  ): void {
    request.body.target_page = `projects/${CxRedirectTool
      .getProjectId(request)}/locations/${CxRedirectTool
      .getLocation(request)}/agents/${CxRedirectTool
      .getAgentId(request)}/flows/${flowId}/pages/${pageId}`;
  }

  /**
   * @function getProjectId
   *
   * @description Given a request it will return the projectId.
   *
   * @author Juanma Ucero | jmucero97
   *
   * @param {ObjectType} request - DF-CX request.
   *
   * @return {string} - The project ID.
   */
  public static getProjectId(request: ObjectType): string {
    return request.body.pageInfo.currentPage.split('/')[1];
  }

  /**
   * @function getLocation
   *
   * @description Given a request it will return the location.
   *
   * @author Juanma Ucero | jmucero97
   *
   * @param {ObjectType} request - DF-CX request.
   *
   * @return {string} - The project location.
   */
  public static getLocation(request: ObjectType): string {
    return request.body.pageInfo.currentPage.split('/')[3];
  }

  /**
   * @function getAgentId
   *
   * @description Given a request it will return the agent ID.
   *
   * @author Juanma Ucero | jmucero97
   *
   * @param {ObjectType} request - DF-CX request.
   *
   * @return {string} - The agent ID.
   */
  public static getAgentId(request: ObjectType): string {
    return request.body.pageInfo.currentPage.split('/')[5];
  }

  /**
   * @function getFlowId
   *
   * @description Given a request it will return the flow id
   *
   * @author Alberto Machado | amachadogarcia
   *
   * @param {ObjectType} request - DF-CX request
   *
   * @return {string} - The flow id
   */
  public static getFlowId(request: ObjectType): string {
    return request.body.pageInfo.currentPage.split('/')[7];
  }
}

export default CxRedirectTool;
