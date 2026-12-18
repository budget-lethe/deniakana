const Config = require("../../Config");

async function OnRequest(req, res) {
    res.ProcessMessage = "Welcome to Deniakana!";

    return {
        top_image: Config.resources.topImageUrl,
        is_dxp: false
    };
}

module.exports = OnRequest;
