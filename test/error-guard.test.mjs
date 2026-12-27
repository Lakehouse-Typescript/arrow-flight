import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  FlightError, isFlightError,
} from 'arrow-flight/errors';
import { isFlightError as fromRoot } from 'arrow-flight';

test('isFlightError matches the public class and code', () => {
  assert.equal(fromRoot, isFlightError);
  const error = new FlightError({ code: 14, details: 'Unavailable' });
  assert.ok(isFlightError(error));
  assert.ok(isFlightError(error, 14));
  assert.ok(isFlightError(error, -1, 14));
  assert.equal(isFlightError(error, -1), false);
  assert.equal(isFlightError({ code: 14 }), false);
  assert.equal(isFlightError(null), false);
});
