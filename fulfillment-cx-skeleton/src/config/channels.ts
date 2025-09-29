import CHANNELS from 'emergya-fulfillment-cx/dist/config/channels';
import { ChannelType } from 'emergya-fulfillment-cx/dist/types';

/**
 * @description Constants generic for declare all default channels.
 *
 * @author Julio Amores | @jamores
 */

const CUSTOM_CHANNEL_TYPE = ChannelType;
/* TODO add any channel not included in the default configuration
 (web, web-privada, app, whatsapp and default).
*   For example:
*   CUSTOM_CHANNEL_TYPE['APP_EXTRA'] = 'app-extra'; */

const CUSTOM_CHANNELS = CHANNELS;
/* TODO add an array of possible responses for the channels added before
(try to include CUSTOM_CHANNEL_TYPE.DEFAULT in case there is no response for the channel).
*  For example:
*  CUSTOM_CHANNELS['APP_EXTRA'] =
[CUSTOM_CHANNEL_TYPE['APP_EXTRA'], CUSTOM_CHANNEL_TYPE.DEFAULT]; */

export default { CUSTOM_CHANNELS, CUSTOM_CHANNEL_TYPE };
