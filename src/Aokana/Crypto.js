const crypto = require('crypto');

// The game client encrypts API responses with Rijndael using 128-bit blocks and a
// 16-byte key, which is AES-128, in ECB mode with PKCS#7 padding, sent as hex.
// The key is a constant inside the game client. It is not included in this
// repository: put it in AOKANA_API_KEY (see README).
function getKey() {
    const key = process.env.AOKANA_API_KEY;
    if (!key || Buffer.byteLength(key, 'ascii') !== 16) {
        throw new Error('AOKANA_API_KEY must be set to the 16-character key from the game client (see README).');
    }
    return Buffer.from(key, 'ascii');
}

function EncryptString(string) {
    const cipher = crypto.createCipheriv('aes-128-ecb', getKey(), null);
    return Buffer.concat([cipher.update(Buffer.from(string)), cipher.final()]).toString('hex');
}

// Not needed by the server itself; handy for reading captured traffic and for tests.
function DecryptString(hex) {
    const decipher = crypto.createDecipheriv('aes-128-ecb', getKey(), null);
    return Buffer.concat([decipher.update(Buffer.from(hex, 'hex')), decipher.final()]).toString();
}

module.exports = {
    getKey,
    EncryptString,
    DecryptString,
};
