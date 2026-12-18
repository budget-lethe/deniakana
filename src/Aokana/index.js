const Config = require("./Config");
const Crypto = require("./Crypto");
const Logger = require("../Logger");
const BuildInfo = require('./BuildInfo');
const WebServer = require("./Webserver");

async function Main() {
    // reset logger timing
    Logger.ResetTiming();

    const serverStartTime = new Date().getTime();

    // let the user know we started.
    Logger.Info(`Deniakana ${BuildInfo.formatted}`);

    // fail early if the encryption key is missing, instead of on the first request.
    try {
        Crypto.getKey();
    } catch (error) {
        Logger.Failure(error.message);
        process.exit(1);
    }

    // start the web server.
    const port = await WebServer.Init();

    const serverLoadTime = (new Date().getTime() - serverStartTime) / 1000;
    Logger.Success(`Deniakana loaded in ${serverLoadTime}s. Listening on port ${port}`);
}

module.exports = Main;
