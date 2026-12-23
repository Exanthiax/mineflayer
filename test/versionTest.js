/* eslint-env mocha */

const assert = require('assert')
const mineflayer = require('../')

describe('supported versions', () => {
  it('supports 26.3, 26.4 and 26.4.1', () => {
    assert.strictEqual(mineflayer.latestSupportedVersion, '26.4.1')
    for (const [version, protocol] of [['26.3', 777], ['26.4', 778], ['26.4.1', 779]]) {
      assert(mineflayer.testedVersions.includes(version))
      assert.strictEqual(require('prismarine-registry')(version).version.version, protocol)
      assert.doesNotThrow(() => require('prismarine-chunk')(version))
    }
  })
  it('keeps 26.1.2 on the 26.1 data', () => {
    assert.strictEqual(require('prismarine-registry')('26.1.2').version.majorVersion, '26.1')
  })
  it('rejects 26.5 with a clear error', () => {
    assert.throws(() => mineflayer.createBot({ version: '26.5', host: '127.0.0.1', port: 1 }), /not supported|unsupported/i)
  })
})
