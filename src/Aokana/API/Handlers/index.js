// Maps the `jb` query parameter to the function that answers it.
// Actions without an entry get an empty result (see Handler.js).
const handlers = {
    "api-get_top_image": require("./ApiGetTopImage"),
    "api-exe_assume_user": require("./ApiExeAssumeUser"),
    "user-get_user_info": require("./UserGetUserInfo"),
    "user-get_simple_user_info": require("./UserGetUserInfo"),
    "common-boot_info": require("./CommonBootInfo"),
    "common-get_master_update_info": require("./CommonGetMasterUpdateInfo"),

    // Master data (cards, skills, characters, equipment, items).
    // All answered with empty tables for now.
    "card-get_level_up_master": require("./EmptyMasterData"),
    "equipment-get_level_up_equipment_master": require("./EmptyMasterData"),
    "card-get_skill_master": require("./EmptyMasterData"),
    "card-get_simple_card_master": require("./EmptyMasterData"),
    "equipment-get_simple_equipment_master": require("./EmptyMasterData"),
    "common-get_card_name_list": require("./EmptyMasterData"),
    "common-get_all_card_master": require("./EmptyMasterData"),
    "common-get_all_chara_master": require("./EmptyMasterData"),
    "common-get_all_equipment_master": require("./EmptyMasterData"),
    "common-get_all_item_master": require("./EmptyMasterData")
};

module.exports = handlers;
