/** Used to read the JSON file. */
import CASES from '../__mocks__/example';
import Environment from './environment';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const request = require('supertest')(Environment.getDeployedService());

describe('[BASE]', () => {
  it('[BASE > EXAMPLE TEST]', async () => {
    // Define request with url and method
    // eslint-disable-next-line no-underscore-dangle
    const _request = request
      .post('/v1/fulfillment');
    // Send request
    const result = await _request.send(CASES)
      .set('Accept', 'application/json')
      .set('x-from', 'XXX');

    // Define expect
    expect(typeof result).toBe('object');
  });
});
