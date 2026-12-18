// Sent at startup: lists the asset bundles to download (none yet) and the tutorial state.
async function OnRequest(req, res) {
    return {
        asset_bundle: {
            thumbnail: [],
            tuto_img: [],
            texts: [],
            tips: [],
            tuto_tips: [],
            snd_bgm: [],
            snd_se: [],
            snd_navi: [],
            snd_tuto: [],
            item: [],
            equipment: [],
            navi_img: [],
            gacha_bg_chara: [],
            gacha_bg_equip: []
        },
        is_invite_view: 0,
        boot_ver: 0,
        review_version: 0,
        simple_tutorial_id_list: []
    };
}

module.exports = OnRequest;
