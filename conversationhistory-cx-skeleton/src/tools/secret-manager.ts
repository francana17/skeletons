/**
 * Wrapper Secret Manager Tool
 * @description Wrapper class for define all bussines logic for secret manager tool.
 */

/** Import main dependences */
import fs from 'fs';
import os from 'os';
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';

class Main {
  // Declare for save client and path env file.
  client: SecretManagerServiceClient;

  pathEnvFile: string;

  // Init Secret Manager Logger.
  init() {
    this.client = new SecretManagerServiceClient();
  }

  async accessSecretVersion(
    name: string,
  ): Promise<string> {
    try {
      // Get value of secret version.
      const [version] = await this.client.accessSecretVersion({
        name,
      });
      // Convert to string and return value.
      const payload = version.payload.data.toString();
      return payload;
    } catch (err) {
      console.error('access secret manager err', JSON.stringify(err));
      return err;
    }
  }

  async createEnvFile(
    content: string,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const pathEnvFile = `${os.tmpdir()}/.env`;
      fs.writeFile(pathEnvFile, content, (err) => {
        if (err) reject(err);
        this.pathEnvFile = pathEnvFile;
        resolve(pathEnvFile);
      });
    });
  }

  getPathEnvFile() {
    return this.pathEnvFile || null;
  }
}

export default new Main();
