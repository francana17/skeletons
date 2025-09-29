import REDIS from 'emergya-dispatcher-cx/dist/config/redis';
/**
 * @description Generic constant used to declare and extend REDIS configuration.
 *
 * @author Julio Amores | @jamores
 */

/* Default configuration:
  const REDIS = {
    RULE_PROJECT: '_project',
    RULE_UNRESOLVED: '_unresolved',
    // to know if we are in dialogflow or in operator mode
    RULE_MODE: '_dispatcherMode',
    SESSION_DATA: '_data',
    RULE_SELECTOR: '_selector',
    RULE_VOICE_TYPE: '_voiceType',
    IP: '_ip_',
  };
*/

const CUSTOM_REDIS_CONFIGURATION = REDIS;
/*  TODO add any extra key not included in the default configuration (above) defined in the library
*   or change the value of a existing one one.
*   For example:
*   CUSTOM_REDIS_CONFIGURATION['NEW_KEY'] = '_new_key_value';
*   CUSTOM_REDIS_CONFIGURATION['RULE_PROJECT'] = '_my_custom_suffix';
*/

export default CUSTOM_REDIS_CONFIGURATION;
