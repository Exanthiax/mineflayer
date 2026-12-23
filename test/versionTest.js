/* eslint-env mocha */

const assert = require('assert')
const mineflayer = require('../')

describe('supported versions', () => {
  it('supports 26.3', () => {
    assert.strictEqual(mineflayer.latestSupportedVersion, '26.3')
    assert.strictEqual(require('prismarine-registry')('26.3').version.version, 777)
    assert.doesNotThrow(() => require('prismarine-chunk')('26.3'))
  })
  it('keeps 26.1.2 on the 26.1 data', () => {
    assert.strictEqual(require('prismarine-registry')('26.1.2').version.majorVersion, '26.1')
  })
  it('rejects 26.4 with a clear error', () => {
    assert.throws(() => mineflayer.createBot({ version: '26.4', host: '127.0.0.1', port: 1 }), /not supported|unsupported/i)
  })
})
