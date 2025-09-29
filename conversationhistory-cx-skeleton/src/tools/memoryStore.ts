/* eslint-disable no-restricted-syntax */
/** Import main dependencies */
import MemoryStoreTool from 'emergya-conversation-history/dist/tools/memoryStore';
import ActiveService from 'emergya-conversation-history/dist/v1/tools/validations/active_services';
import ObjectType from 'emergya-conversation-history/dist/types/object';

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
   * @function getMemoryStore
   *
   * @description Get message from Redis by key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for get.
   *
   * @returns {ObjectType} - Return Redis Response.
   *
   */
  getMemoryStore = async (key: string): Promise<ObjectType> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.getMemoryStore(key);
    }
    return this.errorHandler();
  };

  /**
   * @function insertMemoryStore
   *
   * @description Save new message into Redis with key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for save.
   * @param {ObjectType} message - param with message.
   * @param {number} expire - optional param with second for expire key.
   *
   * @returns {ObjectType} - Return Redis Response.
   */
  insertMemoryStore = async (
    key: string,
    message: ObjectType,
    expire?: number,
  ): Promise<ObjectType> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.insertMemoryStore(key, message, expire);
    }
    return this.errorHandler();
  };

  /**
   * @function deleteMemoryStore
   *
   * @description Delete message from Redis by key.
   *
   * @author Julio Amores | jamores
   *
   * @param {string} key - param with key referent to document for save.
   *
   * @returns {void}
   */
  deleteMemoryStore = async (key: string): Promise<void> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.deleteMemoryStore(key);
    }

    return this.errorHandler();
  };

  /**
   * @function getAllKeys
   *
   * @description Get all keys from Redis by search.
   *
   * @author Estefania Barrera | estefaniabarrera
   *
   * @param {string} search - param with referent to key for save.
   *
   * @returns {ObjectType} - Return Redis Response.
   *
   * @example search = '*12365871'
   * const keys = await MemoryStoreTool.getAllKeysMemoryStore(search);
   */
  getAllKeysMemoryStore = async (search: string): Promise<ObjectType> => {
    if (ActiveService.isActiveMemory()) {
      return MemoryStoreTool.getAllKeys(search);
    }
    return this.errorHandler();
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
  private errorHandler = () => {
    console.error('Memory Store not available');
    return null;
  };
}

export default new CustomMemoryStore();
