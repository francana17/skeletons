/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import MemoryStoreTool from 'emergya-dispatcher-cx/dist/tools/memoryStore';
import ActiveService from 'emergya-dispatcher-cx/dist/v1/tools/validations/active-service';
import { ObjectType } from 'emergya-dispatcher-cx/dist/types/object';

/**
 * @class CustomMemoryStore
 *
 * @description Class for define Memory store Service Tools
 *
 * @author Estefania Barrera | estefaniabarrera
 */
class CustomMemoryStore {
  /**
   * @function init
   *
   * @description Initialize connection memory store.
   *
   * @author Estefania Barrera | estefaniabarrera
   *
   * @returns {void}
   *
   * @example init();
   */
  init = (): void => {
    const memoryStoreTLSEnabled = !!process.env.EMERGYA_SERVER_MEMORYSTORE_TLS_ENABLED
     && process.env.EMERGYA_SERVER_MEMORYSTORE_TLS_ENABLED === 'true';
    if (memoryStoreTLSEnabled) {
      console.debug('Inicializatig MemoryStore in secure mode');

      const memoryStoreCAPath = process.env.EMERGYA_SERVER_MEMORYSTORE_TLS_CA_PATH;
      if (!memoryStoreCAPath) {
        console.error('MemoryStore TLS CA Path not defined');
        return;
      }

      const memoryStoreRejectUnauthorized = !!process.env.EMERGYA_SERVER_MEMORYSTORE_TLS_REJECT_UNAUTHORIZED
       && process.env.EMERGYA_SERVER_MEMORYSTORE_TLS_REJECT_UNAUTHORIZED === 'true';
      const memoryStorePassword = process.env.EMERGYA_SERVER_MEMORYSTORE_PASSWORD;

      MemoryStoreTool.secureInitialize(memoryStorePassword, memoryStoreCAPath, memoryStoreRejectUnauthorized);
    } else {
      MemoryStoreTool.initialize();
    }
  };

  /**
   * @function getMemoryStore* @author Julio Amores | jamores
   *
   * @description Get message from Redis by key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for get.
   * @param {string} tag - Search suffix.
   *
   * @returns {any} - Return Redis Response.
   *
   */
  getMemoryStore = async (key: string): Promise<ObjectType | string | null> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.getMemoryStore(key);
    }
    return CustomMemoryStore.errorHandler();
  };

  /**
   * @function insertMemoryStore
   *
   * @description Save new message into Redis with key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for save.
   * @param {any} message - param with message.
   * @param {number} expire - optional param with second for expire key.
   *
   * @returns {any} - Return Redis Response.
   */
  insertMemoryStore = async (
    key: string,
    message: ObjectType | string,
    expire?: number,
  ): Promise<ObjectType | string | null> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.insertMemoryStore(key, message, expire);
    }
    return CustomMemoryStore.errorHandler();
  };

  /**
   * @function deleteMemoryStore
   *
   * @description Delete message from Redis by key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for save.
   * @param {string} tag - Search suffix.
   *
   * @returns {any} - Return Redis Response.
   */
  deleteMemoryStore = async (key: string): Promise<void | null> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.deleteMemoryStore(key);
    }

    return CustomMemoryStore.errorHandler();
  };

  /**
   * @function getKeysByParam
   *
   * @description Query by param.
   *
   * @author Estefania Barrera | estefaniabarrera
   *
   * @param {string} search - param with referent to key for save.
   *
   * @returns {any} - Return Redis Response.
   *
   * @example search = '*12365871'
   * const keys = await MemoryStoreTool.getKeysByParam(search);
   */
  getKeysByParam = async (search: string): Promise<ObjectType | null> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.getKeysByParam(search);
    }
    return CustomMemoryStore.errorHandler();
  };

  /**
   * @function errorHandler
   *
   * @description Shows an error if the memory store is not available.
   *
   * @author Julio Amores | jamores
   *
   *
   * @returns null - Returns null.
   */
  private static errorHandler() {
    console.error('Memory Store not available');
    return null;
  }
}

export default new CustomMemoryStore();
