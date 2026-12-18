let Utils = require("../../Utils");

// There are no accounts yet: every client gets this fixed test profile.
async function OnRequest(req, res) {
    return {
        user_info: {
            member_id: 1000,
            exp: 12345,
            level: 727,
            action_pt: 10,
            action_pt_max: 10,
            battle_pt: 10,
            team_cost: 1,
            active_team_id: -1,
            money: 9999999,
            gacha_pt: 727,
            unit_cnt: 0,
            unit_max: 0,
            friend_cnt: 0,
            friend_max: 255,
            element_default: 0,
            user_id: 1000,
            status: 0,
            tutorial_gacha_id: 0,
            level_exp: 123,
            next_exp: 420,
            wallet: 100,
            wallet_free: 1,
            wallet_pay: 1,
            unit_limit: 0,
            use_invite: 0,
            book_reg_cnt: 0,
            play_day_cnt: 0,
            nickname: "Player",
            carrier: "",
            profile_text: "",
            screen_id: "",
            action_time: Utils.GetDateTimeString("07/27/2021 12:34:56"),
            battle_time: Utils.GetDateTimeString("07/27/2021 12:34:56"),
            tutorial_clear_time: Utils.GetDateTimeString("07/27/2021 12:34:56"),
            invite_time: Utils.GetDateTimeString("07/27/2021 12:34:56"),
            agree_time: Utils.GetDateTimeString("07/27/2021 12:34:56")
        }
    };
}

module.exports = OnRequest;