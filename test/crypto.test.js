const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

// Any 16-character key works for testing; the real one comes from the game client.
process.env.AOKANA_API_KEY = 'YELLOW SUBMARINE';
const Crypto = require('../src/Aokana/Crypto');

test('Rijndael-128 with a 16-byte key is AES-128 (FIPS-197 appendix C.1 vector)', () => {
    const key = Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex');
    const block = Buffer.from('00112233445566778899aabbccddeeff', 'hex');
    const cipher = crypto.createCipheriv('aes-128-ecb', key, null).setAutoPadding(false);
    assert.equal(Buffer.concat([cipher.update(block), cipher.final()]).toString('hex'), '69c4e0d86a7b0430d8cdb78070b4c55a');
});

test('output is hex, padded to whole 16-byte blocks', () => {
    assert.equal(Crypto.EncryptString('').length, 32);       // one full padding block
    assert.equal(Crypto.EncryptString('a'.repeat(15)).length, 32);
    assert.equal(Crypto.EncryptString('a'.repeat(16)).length, 64);
    assert.match(Crypto.EncryptString('hello'), /^[0-9a-f]+$/);
});

test('ECB: the same input always gives the same output', () => {
    assert.equal(Crypto.EncryptString('{"api_status":"OK"}'), Crypto.EncryptString('{"api_status":"OK"}'));
});

test('DecryptString reverses EncryptString', () => {
    const text = JSON.stringify({ result: { nickname: 'Player', unicode: 'ă î ș ț' } });
    assert.equal(Crypto.DecryptString(Crypto.EncryptString(text)), text);
});

test('a missing or wrong-length key is refused', () => {
    const saved = process.env.AOKANA_API_KEY;
    try {
        delete process.env.AOKANA_API_KEY;
        assert.throws(() => Crypto.EncryptString('x'), /AOKANA_API_KEY/);
        process.env.AOKANA_API_KEY = 'too short';
        assert.throws(() => Crypto.EncryptString('x'), /AOKANA_API_KEY/);
    } finally {
        process.env.AOKANA_API_KEY = saved;
    }
});
