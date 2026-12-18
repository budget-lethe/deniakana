let Crypto = require("../../Crypto");

// Current time as HHMM.
function getTime() {
    let d = new Date().toTimeString().split(' ')[0].split(":");
    return [d[0], d[1]].join("");
}

// Gives the client a user ID and session token. Both are sent encrypted and
// prefixed with the current time (HHMM). There are no accounts yet, so every
// client is user 1000 with a placeholder token.
async function OnRequest(req, res) {
    return {
        data1: Crypto.EncryptString(getTime() + 1000), // encrypted user ID
        data2: Crypto.EncryptString(getTime() + Crypto.EncryptString("placeholder-token")) // encrypted user token
    };
}

module.exports = OnRequest;
