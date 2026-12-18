// Server settings. On first start, config/aokana.json is created with these defaults;
// edit that file to change them.
const defCfg = {
    server: {
        ssl: {
            enabled: false,
            key: "/path/to/key.pem",
            cert: "/path/to/cacert.pem"
        },
        port: 8000,
        isUnderProxy: false
    },
    resources: {
        // Splash image the client shows on the title screen.
        topImageUrl: "http://localhost:8000/resources/splash/title.png"
    },
    // Log every request's query and every response before encryption.
    debug: false
};

var ConfigManager = new (require('../ConfigManager'))("aokana", defCfg);

module.exports = ConfigManager;
