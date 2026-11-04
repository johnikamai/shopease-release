import test from 'node:test';
import assert from 'node:assert/strict';
import { apiErrorMessage } from '../src/utils/apiError.js';
test('structured errors render a message instead of a React child object', () => {
  assert.equal(apiErrorMessage({response:{data:{message:'Stock changed'}}}),'Stock changed');
  assert.equal(apiErrorMessage({response:{data:'Permission denied'}}),'Permission denied');
  assert.equal(apiErrorMessage({response:{data:'<!doctype html>proxy failure'}},'Try later'),'Try later');
  assert.equal(apiErrorMessage(new Error('Network disconnected'),'Try later'),'Try later');
});
