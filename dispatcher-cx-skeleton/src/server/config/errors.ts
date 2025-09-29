import ERRORS from 'emergya-dispatcher-cx/dist/config/errors';
/**
 * @description Constants generic for declare all errors to configure.
 *
 * @author amartinez
 */
/* Default configuration:
const ERRORS = {
    GENERIC_ERROR_RESPONSE: `<p>Ups, parece que tenemos problemas técnicos,
    por ahora no puedo ayudarte.
      ¿Puedes intentarlo más tarde, por favor?</p>`,
};
*/

const CUSTOM_ERRORS_CONFIGURATION = ERRORS;
/*  TODO add any extra key not included in the default configuration (above) defined in the library
*   or change the value of a existing one one.
*   For example:
*   CUSTOM_ERRORS_CONFIGURATION['NEW_KEY'] = '_new_key_value';
*   CUSTOM_ERRORS_CONFIGURATION['GENERIC_ERROR_RESPONSE'] = 'my_custom_message_error';
*/
export default CUSTOM_ERRORS_CONFIGURATION;
