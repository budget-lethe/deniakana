let Crypto = require("../Crypto"),
    Handlers = require("./Handlers"),
    Logger = require("../../Logger"),
    Utils = require("../Utils"),
    Config = require("../Config");

// Every API call goes to "/" or "/index.php" with the action in the query string,
// for example ?jb=user-get_user_info. The answer is a JSON envelope, encrypted (see Crypto.js).
async function OnRequest(req, res) {
    const action = req.query.jb;

    if (!action) {
        res.status(400).end("Invalid Request");
        return;
    }

    const handler = Handlers[action];
    Logger.Info(`'${action}' call` + (handler ? "" : " (no handler, sending an empty result)"));
    if (Config.debug) console.log(req.query);

    // init default responses; handlers may change them.
    res.APIStatus = "OK";
    res.ProcessStatus = "OK";
    res.ProcessMessage = "";

    let result;
    try {
        result = handler ? await handler(req, res) : {};
    } catch (error) {
        Logger.Failure(`'${action}' failed: ${error.stack || error}`);
        res.status(500).end();
        return;
    }

    const response = {
        api_status: res.APIStatus,
        result: {
            ...result,
            process_status: res.ProcessStatus,
            process_message: res.ProcessMessage
        },
        accsess_time: Utils.GetDateTimeString() // spelled this way by the game
    };

    if (Config.debug) console.log(response);

    res.type("text/plain").send(Crypto.EncryptString(JSON.stringify(response)));
}

module.exports = OnRequest;
