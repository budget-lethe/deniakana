function GetDateTimeString(s = new Date()) {
    return new Date(s).toISOString().replace("T", " ").split(".")[0];
}

module.exports = {
    GetDateTimeString
};