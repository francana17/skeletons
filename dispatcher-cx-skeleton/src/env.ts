/** Import main dependences */
import { resolve } from 'path';
import { config } from 'dotenv';
import Environments from 'emergya-dispatcher-cx/dist/tools/environments'

config({ path: resolve(__dirname, '../env/.env') });

Environments.setVar('EMERGYA_SERVER_ROOT', `${__dirname}`);
