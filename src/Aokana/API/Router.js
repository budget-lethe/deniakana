const Router = new (require("express")).Router;

Router.post("/", require("./Handler"));
Router.get("/", require("./Handler"));

Router.post("/index.php", require("./Handler"));
Router.get("/index.php", require("./Handler"));

module.exports = Router;