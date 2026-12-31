import assert from 'node:assert/strict';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import manifest from '../package.json' with { type: 'json' };

const versions = ['0.2.0-rc.2', '0.2.1-rc.2', '0.2.1-rc.3', '0.2.2-rc.1', '0.2.2-rc.3', '0.2.2-rc.5', '0.3.0-rc.1', '0.3.0-rc.2',
  '0.3.0-rc.3', '0.3.0-rc.4', '0.3.0-rc.5', '0.4.0-rc.1', '0.4.0-rc.2'];

test('the client and host declare the same tested DSH releases', () => {
  const peers = manifest.peerDependencies;
  for (const name of [...manifest.dsh.client.inject, '@deepseek-ai/dsh-client-ui-primitives',
    '@deepseek-ai/dsh-llm', '@deepseek-ai/dsh-typert-protocol']) {
    assert.ok(peers[name], name);
  }
  for (const [name, range] of Object.entries(peers)) {
    if (name.startsWith('@deepseek-ai/dsh-')) assert.deepEqual(range.split(' || '), versions, name);
  }
});

for (const runtime of JSON.parse(process.env.DSH_NATIVE_CONTRACT_RUNTIMES ?? '[]')) {
  test(`official compatibility check without exemptions: ${runtime}`, async t => {
    const boot = await import(pathToFileURL(`${runtime}/node_modules/@deepseek-ai/dsh-app-boot/lib/index.js`));
    // Earlier hosts shipped before the version gate.
    if (!boot.evaluatePluginCompatibility) return t.skip('This host has no compatibility checker');
    assert.equal(boot.evaluatePluginCompatibility(manifest), undefined);
    for (const version of versions) {
      assert.equal(boot.evaluatePluginCompatibility(manifest, {}, version), undefined, version);
    }
    assert.equal(boot.evaluatePluginCompatibility(manifest, {}, '0.4.1-alpha.1')?.exempted, false);
  });
}
