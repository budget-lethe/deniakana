// Empty master data tables. One function answers every master data action for now.
async function OnRequest(req, res) {
    return {
        level_up_master: [],
        skill_master: [],
        card_master: [],
        chara_master: [],
        equipment_master: [],
        card_name_list: [],
        chara_name_list: [],
        item_master: []
    };
}

module.exports = OnRequest;