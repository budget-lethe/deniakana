var fs = require('fs');
var path = require('path');

// Starts the HTTP(S) server. Resolves with the port once it is listening.
// The PORT environment variable overrides the port from the config file.
async function Init() {
    var app = require('express')();
    const Config = require("./Config").server;
    const Logger = require("../Logger");

    const Server = Config.ssl.enabled ? require('https') : require('http');

    var options = Config.ssl.enabled ? {
        key: fs.readFileSync(path.resolve(path.dirname(require.main.filename), Config.ssl.key)),
        cert: fs.readFileSync(path.resolve(path.dirname(require.main.filename), Config.ssl.cert))
    } : {};

    if (Config.isUnderProxy) app.set('trust proxy', 'loopback');

    app.use((req, res, next) => {
        Logger.Info(`${req.method} ${req.path} - ${req.ip} - ${new Date()} - ${req.get('User-Agent')}`);
        next();
    });

    app.use(require("./API/Router"));

    const port = Number(process.env.PORT) || Config.port;
    const server = Config.ssl.enabled ? Server.createServer(options, app) : Server.createServer(app);

    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, resolve);
    });

    return server.address().port;
}

module.exports = {
    Init
};
