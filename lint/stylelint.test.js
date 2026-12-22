import assert from 'node:assert/strict';
import { test } from 'node:test';

import stylelint from 'stylelint';

import config from './stylelint.config.mjs';

const code = '.foo {\n  color: var(--c);\n  position: absolute;\n  margin-left: var(--m);\n  display: block;\n}\n';

test('reports properties out of the idiomatic order', async () => {
  const { results } = await stylelint.lint({ code, config });
  assert.deepEqual(results[0].invalidOptionWarnings, []);
  assert.deepEqual(results[0].warnings.map(({ rule }) => rule).toSorted(), ['csstools/use-logical', 'order/properties-order', 'order/properties-order']);
});

test('puts the properties in the idiomatic order with --fix', async () => {
  const { code: fixed, errored } = await stylelint.lint({ code, config, fix: true });
  assert.equal(errored, false);
  assert.equal(fixed, '.foo {\n  position: absolute;\n  display: block;\n  color: var(--c);\n  margin-inline-start: var(--m);\n}\n');
});
