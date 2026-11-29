// ==========================================
// 17LIVE 升級禮圖鑑 - 資料庫檔案 (giftsData.js)
// ==========================================

// 協作者資料名單 (可自由增減)
const collaborators = [
        { name: "LolinLuis", url: "https://github.com/lolinluis" },
        { name: "🐻o熊熊來襲o🐻", url: "https://17.live/s/u/10cc843e-c9bd-47b8-b3f0-e93260b6b4f4" },
		{ name: "小兔寶寶🐰", url: "https://17.live/zh-Hant/profile/u/3fb7b701-aea3-40eb-ac86-9f31b703c33c" },
		{ name: "白玉🖤", url: "https://17.live/zh-Hant/profile/u/3d07d8f2-08ce-47c7-8c0f-57dc5b770980" },
		{ name: "希璐🤍", url: "https://17.live/zh-Hant/profile/u/a4c34c25-9d7d-4b13-bc1c-beba621813c3" },
        { name: "🎀伊娜いな", url: "https://17.live/zh-Hant/profile/u/ae0a569d-23ff-4f7d-b577-e955028ead32" },
		{ name: "🍋Nicksie🍋", url: "https://17.live/s/u/8c195fe6-5882-4517-8104-27b670b224f5" },
        { name: "素顏怪獸茶🍵", url: "https://17.live/s/u/109f741c-61b1-4b35-83aa-8ed4ca039b37" },
        { name: "🎪Moorinla慕琳拉🎟", url: "https://17.live/s/u/8c997597-f4b6-4159-abe4-be1676970e55" },
        { name: "💛微風", url: "https://17.live/s/u/bf500a3c-28c4-49dc-8e5f-6487e2045708" }
];

// 禮物資料庫 (完整資料)
const giftsDatabase = {
		Banquet: { // 慶生大辦桌
            title: "慶生大辦桌",
            price: 117,
            maxCoins: "50,076 寶寶幣", // 自行輸入欄位
            levels: [
                { level: "LV 0", name: "慶生大辦桌 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】傳統紅圓桌與幾盤經典小菜。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv00/5c97c24f-a219-4da2-a62c-a9a19c46cc07.png" },
                { level: "LV 1", name: "慶生大辦桌 LV1", rarity: "★★☆☆☆", desc: "【升級型態】稍等片刻~好菜準備上桌", reqCount: "累計送出 10 個", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv1/f54567f8-0eb7-4993-9bb7-4f11e8e86c37.png" },
                { level: "LV 2", name: "慶生大辦桌 LV2", rarity: "★★☆☆☆", desc: "【升級型態】有飲料搭配的流水席！", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv2/3008a7d1-197c-4b25-9c85-4835e5ce5491.png" },
                { level: "LV 3", name: "慶生大辦桌 LV3", rarity: "★★★☆☆", desc: "【升級型態】坐滿人的流水席！", reqCount: "累計送出 80 個", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv3/8293c846-83e1-4b70-91d5-3d7fefa41a7d.png" },
                { level: "LV 4", name: "慶生大辦桌 LV4", rarity: "★★★☆☆", desc: "【升級型態】人多多的大型流水席！", reqCount: "累計送出 180 個", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv4/c71cc5bb-01b4-4235-a998-4e0567e890af.png" },
                { level: "LV 5", name: "慶生大辦桌 LV5", rarity: "★★★☆☆", desc: "【升級型態】擺上壽桃的大型流水席！", reqCount: "累計送出 290 個", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv5/6d6abdc8-24b4-48cc-a05f-08419276392d.png" },
                { level: "LV 6", name: "慶生大辦桌 LV6", rarity: "★★★★☆", desc: "【終極型態】金碧輝煌的巨型流水席，滿屏熱鬧煙火與熱烈慶祝動畫！", reqCount: "累計送出 428 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2607_tw_upgrade_11birthday_lv6/fceb3765-646e-4497-aa02-bb684423d190.png" }
            ]
        },
	    Dream_Ankylosaurus: { // 夢幻甲龍 "Dreamy Ankylosaurus"
            title: "夢幻甲龍",
            price: 100,
            maxCoins: "約 49,900 寶寶幣",
            levels: [
                { level: "LV 0", name: "夢幻甲龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_g_lv0/e5d5dca5-39b2-4cb8-9074-dc3d0506bf35.png" },
                { level: "LV 1", name: "夢幻甲龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_g_lv1/c5456b49-b39c-4d52-8034-36f112de560f.png" },
                { level: "LV 2", name: "夢幻甲龍 LV2", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 499 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_g_lv2/1d38daec-0faa-487d-ac22-b9126740edc1.png" }
            ]
        },
		Dream_Pterosaur: { // 夢幻翼龍 "Dreamy Pterosaur"
            title: "夢幻翼龍",
            price: 100,
            maxCoins: "約 49,900 寶寶幣",
            levels: [
                { level: "LV 0", name: "夢幻翼龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_f_lv0/f6e9c87f-0e59-46fa-9913-39ea005dd5d6.png" },
                { level: "LV 1", name: "夢幻翼龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_f_lv1/b1f4f0b0-a3c7-45cd-8b69-215d51208ef1.png" },
                { level: "LV 2", name: "夢幻翼龍 LV2", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 499 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_f_lv2/ce998527-5229-4c48-9135-cd95caa05d2f.png" }
            ]
        },
		Dream_Thunder_Dragon: { // 夢幻雷龍 "Dreamy Brontosaurus"
            title: "夢幻雷龍",
            price: 100,
            maxCoins: "約 49,900 寶寶幣",
            levels: [
                { level: "LV 0", name: "夢幻雷龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_e_lv0/47761f19-8709-4192-83ab-51ff484d0e71.png" },
                { level: "LV 1", name: "夢幻雷龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_e_lv1/39940749-cbb1-4a5d-ad55-1c65dc3d5bd4.png" },
                { level: "LV 2", name: "夢幻雷龍 LV2", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 499 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2611_tw_dinasour_e_lv2/e3194f43-fb20-49d6-b573-f776f88c79e9.png" }
            ]
        },
        LoveYouMost: { // 堡證最愛你 "You are my Baby"
            title: "堡證最愛你",
            price: 522,
            maxCoins: "約 200,448 寶寶幣",
            levels: [
                { level: "LV 0", name: "堡證最愛你 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_j_lv0/ba2a6936-538c-4db3-8ea0-d857de3319cb.png" },
                { level: "LV 1", name: "堡證最愛你 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 40 個", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_j_lv1/0a493af9-be0a-4c79-b172-bb18d13ce53c.png" },
                { level: "LV 2", name: "堡證最愛你 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 119 個", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_j_lv2/27125040-1d2d-4e46-b792-c8ab5867affb.png" },
                { level: "LV 3", name: "堡證最愛你 LV3", rarity: "★★★★☆", desc: "【終極型態】", reqCount: "累計送出 384 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_j_lv3/5e9a6cdc-3ee8-4633-8320-5d05a6215ba8.png" }
            ]
        },
        Myburger: { // 你是我的堡 "You are my Baby"
            title: "你是我的堡",
            price: 52,
            maxCoins: "51,948 寶寶幣",
            levels: [
                { level: "LV 0", name: "你是我的堡(LV0)", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_i_lv0/7c91940c-5d25-419e-b875-f224889e8267.png" },
                { level: "LV 1", name: "你是我的堡(LV1)", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_i_lv1/01f9542b-93f2-4983-8534-a541d73dd2a5.png" },
                { level: "LV 2", name: "你是我的堡(LV2)", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 250 個", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_i_lv2/cf8d14fc-309b-492e-ad7b-8ba2cb0be3d2.png" },
                { level: "LV 3", name: "你是我的堡(LV3)", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 999 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2509_tw_burger_i_lv3/8d5506e8-401b-41ca-9876-cbe57301355d.png" }
            ]
        },
        Capybara: { // 卡皮巴拉 "Capibara"
            title: "卡皮巴拉",
            price: 20,
            maxCoins: "約 16,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "水豚呆呆", rarity: "★☆☆☆☆", desc: "【基礎起點】頭頂著一顆橘子呆坐的水豚。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2502_tw_upgrade_b_lv0-ver-1.png" },
                { level: "LV 1", name: "泡湯卡皮巴拉", rarity: "★☆☆☆☆", desc: "【萌感升級】水豚舒適地泡在木桶溫泉中，冒出愛心蒸氣。", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2502_tw_upgrade_b_lv1-ver-1.png" },
                { level: "LV 2", name: "卡皮巴拉派對", rarity: "★★☆☆☆", desc: "【熱鬧型態】一群小水豚圍繞疊羅漢，解鎖歡樂疊疊樂動畫。", reqCount: "累計送出 350 個", img: "https://cdn.17app.co/gift_2502_tw_upgrade_b_lv2-ver-1.png" },
                { level: "LV 3", name: "療癒水豚王國", rarity: "★★★☆☆", desc: "【最終型態】皇冠巨型水豚王者登場，滿屏療癒橘子雨與彩虹特效！", reqCount: "累計送出 800 個(MAX)", img: "https://cdn.17app.co/gift_2502_tw_upgrade_b_lv3-ver-1.png" }
            ]
        },
        Princess: { // 甜美公主風 "Sweet princess style"
            title: "甜美公主風",
            price: 500,
            maxCoins: "100,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "甜美公主風 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】帶有粉色光芒的小巧蝴蝶結皇冠。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_g_lv0/d9a63c03-5abb-4e33-9ded-c2ec69a7fc84.png" },
                { level: "LV 1", name: "甜美公主風 LV1", rarity: "★★☆☆☆", desc: "【浪漫升級】華麗粉色蓬蓬裙，身邊圍繞飄落的花瓣。", reqCount: "累計送出 60 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_g_lv1/7f27b9a4-fc19-424b-a034-abbdc5fc71b6.png" },
                { level: "LV 2", name: "甜美公主風 LV2", rarity: "★★★☆☆", desc: "【夢幻型態】由白馬拉著粉色水晶馬車劃過夜空。", reqCount: "累計送出 140 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_g_lv2/e3793240-e4ca-4470-942c-83b0ca7349d9.png" },
                { level: "LV 3", name: "甜美公主風 LV3", rarity: "★★★★☆", desc: "【終極型態】滿屏粉色浪漫櫻花雨與絕美夢幻城堡全景！", reqCount: "累計送出 200 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_g_lv3/30ef1172-e98b-4205-9259-ec12f4023543.png" }
            ]
        },
        Hotgirl: { // 性感辣妹風 "Sexy hot girl style"
            title: "性感辣妹風",
            price: 500,
            maxCoins: "100,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "性感辣妹風 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】微光耀眼的迪斯可鏡面球與斑駁光影。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_f_lv0/d370df7c-75ee-4b00-bc6b-753ac10d8b74.png" },
                { level: "LV 1", name: "性感辣妹風 LV1", rarity: "★★☆☆☆", desc: "【動感升級】解鎖節奏光線與躍動的霓虹舞台。", reqCount: "累計送出 60 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_f_lv1/b206d82f-4089-4811-920a-433ff1704a1c.png" },
                { level: "LV 2", name: "性感辣妹風 LV2", rarity: "★★★☆☆", desc: "【熱辣型態】炫目跑車登場，伴隨引擎轟鳴與閃光燈光束。", reqCount: "累計送出 140 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_f_lv2/8177ecd0-861a-41d9-b35e-581fb1a542ea.png" },
                { level: "LV 3", name: "性感辣妹風 LV3", rarity: "★★★★☆", desc: "【終極型態】震撼巨星演唱會舞台，全屏雷射光束與璀璨焰火狂歡！", reqCount: "累計送出 200 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_f_lv3/3c68e6d4-7e5b-4e4c-8a0e-6546c00bb2de.png" }
            ]
        },
        Beach: { // 度假海灘風 "Beach vacation style"
            title: "度假海灘風",
            price: 500,
            maxCoins: "100,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "度假海灘風 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】插著小陽傘的鮮採冰鎮椰子汁。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_e_lv0/650b1e13-9380-4078-a3fa-952a3992bcdb.png" },
                { level: "LV 1", name: "度假海灘風 LV1", rarity: "★★☆☆☆", desc: "【升級型態】遮陽傘與沙灘躺椅，伴隨陣陣海浪聲。", reqCount: "累計送出 60 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_e_lv1/f7fbcc07-d864-40da-afcf-872fe4f85ac3.png" },
                { level: "LV 2", name: "度假海灘風 LV2", rarity: "★★★☆☆", desc: "【活力型態】海豚跳躍與浪花朵朵，解鎖海島風情特效。", reqCount: "累計送出 140 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_e_lv2/671a9bde-7ca2-4996-bc2d-aa099d58d8e5.png" },
                { level: "LV 3", name: "度假海灘風 LV3", rarity: "★★★★☆", desc: "【終極型態】豪華遊艇馳騁於湛藍海洋，滿屏夕陽餘暉與海鷗翱翔！", reqCount: "累計送出 200 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_levelup_e_lv3/39edf81e-fc4b-458a-9570-bdaf9df2629f.png" }
            ]
        },
        Cake: { // 十周年蛋糕 "10th Anniversary Cake"
            title: "十週年蛋糕",
            price: 17,
            maxCoins: "102,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "十週年蛋糕(基礎)", rarity: "★☆☆☆☆", desc: "【基礎起點】盤子上面的一顆小草莓", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv00/3c4473de-4127-4719-a5df-c11d10c83d81.png" },
                { level: "LV 1", name: "十週年蛋糕(一層)", rarity: "★☆☆☆☆", desc: "【基礎起點】單層草莓小蛋糕，伴隨微弱星光粒子。", reqCount: "累計送出 20 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv1/a5fc2e4c-5096-4e04-8801-de96e1f86cf4.png" },
                { level: "LV 2", name: "十週年蛋糕(二層)", rarity: "★☆☆☆☆", desc: "【基礎起點】二層草莓小蛋糕，伴隨微弱星光粒子。", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv2/96937778-02cb-41a8-98ed-ae04f8276119.png" },
                { level: "LV 3", name: "十週年蛋糕(三層)", rarity: "★★☆☆☆", desc: "【基礎起點】三層草莓小蛋糕，伴隨微弱星光粒子。", reqCount: "累計送出 200 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv3/a5a7b651-5ce8-456e-a4e3-2b4b9acece76.png" },
                { level: "LV 4", name: "十週年蛋糕(四層)", rarity: "★★☆☆☆", desc: "【基礎起點】四層草莓小蛋糕，伴隨微弱星光粒子。", reqCount: "累計送出 300 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv4/3a30ceef-1238-4f37-9dfd-c7870722a516.png" },
                { level: "LV 5", name: "十週年蛋糕(五層)", rarity: "★★☆☆☆", desc: "【初級升級】五層奶油蛋糕", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv5/f2796047-27d5-4ade-a77b-f10181c75892.png" },
                { level: "LV 6", name: "十週年蛋糕(六層)", rarity: "★★☆☆☆", desc: "【璀璨特效】六層宴會蛋糕", reqCount: "累計送出 1,000 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv6/a7f55074-78a2-4298-82ea-4079ba3b5389.png" },
                { level: "LV 7", name: "十週年蛋糕(七層)", rarity: "★★★☆☆", desc: "【璀璨特效】七層宴會蛋糕", reqCount: "累計送出 2,000 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv7/f7102b53-fd13-4df4-b999-4094215602b4.png" },
                { level: "LV 8", name: "十週年蛋糕(八層)", rarity: "★★★☆☆", desc: "【璀璨特效】八層宴會蛋糕", reqCount: "累計送出 3,000 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv8/d30d25f3-242a-4491-a0d0-99c26a18d69a.png" },
                { level: "LV 9", name: "十週年蛋糕(九層)", rarity: "★★★☆☆", desc: "【璀璨特效】九層宴會蛋糕", reqCount: "累計送出 4,000 個", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv9/4d150f47-dc34-46b4-9fcf-1b5137608f34.png" },
                { level: "LV 10", name: "十週年蛋糕(十層)", rarity: "★★★★☆", desc: "【頂級特效】十層閃耀大蛋糕！", reqCount: "累計送出 6,000 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2506_tw_upgrade_cake_lv10/a758493c-c172-41e3-8b58-da47684f778a.png" }
            ]
        },
        Mage: { // 魔法師修練 "Magician training"
            title: "魔法師修練",
            price: 500,
            maxCoins: "約 135,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "魔法師修練 LV.0", rarity: "★☆☆☆☆", desc: "【初生型態】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2504_tw_magicworld_lv0-ver-1.png" },
                { level: "LV 1", name: "魔法師修練 LV.1", rarity: "★★☆☆☆", desc: "【成長型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2504_tw_magicworld_lv1-ver-2.png" },
				{ level: "LV 2", name: "魔法師修練 LV.2", rarity: "★★★☆☆", desc: "【成長型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2504_tw_magicworld_lv2-ver-2.png" },
				{ level: "LV 3", name: "魔法師修練 LV.3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2504_tw_magicworld_lv3-ver-2.png" }
            ]
        },
        Chocolate: { // 巧克力 "Chocolate"
            title: "巧克力",
            price: 15,
            maxCoins: "約 127,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "巧克力 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2502_tw_upgrade_a_lv0-ver-1.png" },
                { level: "LV 1", name: "巧克力 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2502_tw_upgrade_a_lv1-ver-1.png" },
                { level: "LV 2", name: "巧克力 LV2", rarity: "★★☆☆☆", desc: "【活力型態】", reqCount: "累計送出 350 個", img: "https://cdn.17app.co/gift_2502_tw_upgrade_a_lv2-ver-1.png" },
                { level: "LV 3", name: "巧克力 LV3(MAX)", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 850 個(MAX)", img: "https://cdn.17app.co/gift_2502_tw_upgrade_a_lv3-ver-1.png" }
            ]
        },
        SeaMonster: { // 神秘海怪 "Mysterious Sea Monster"
            title: "神秘海怪",
            price: 500,
            maxCoins: "約 600,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "神秘海怪 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_202411_ops_squid_lv0-ver-1.png" },
                { level: "LV 1", name: "神秘海怪 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_202411_ops_squid_lv1-ver-1.png" },
                { level: "LV 2", name: "神秘海怪 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 200 個", img: "https://cdn.17app.co/gift_202411_ops_squid_lv2-ver-1.png" },
                { level: "LV 3", name: "神秘海怪 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 550 個", img: "https://cdn.17app.co/gift_202411_ops_squid_lv3-ver-1.png" },
				{ level: "LV 4", name: "神秘海怪 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 1,200 個(MAX)", img: "https://cdn.17app.co/gift_202411_ops_squid_lv4-ver-1.png" }
            ]
        },
        Bento: { // 便當 "Bento"
            title: "便當",
            price: 20,
            maxCoins: "約 80,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "便當 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "便當 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "便當 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "便當 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv3-ver-1.png" },
				{ level: "LV 4", name: "便當 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 2,500 個", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv4-ver-1.png" },
                { level: "LV 5", name: "便當 LV5", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 4,000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_bento_tw_lv5-ver-1.png" }
            ]
        },
        Medieval: { // 中世紀 "Middle Ages"
            title: "中世紀",
            price: 20,
            maxCoins: "約 60,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "中世紀 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_mura_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "中世紀 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_mura_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "中世紀 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2407_po_mura_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "中世紀 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2407_po_mura_tw_lv3-ver-1.png" },
                { level: "LV 4", name: "中世紀 LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_mura_tw_lv4-ver-1.png" }
            ]
        },
        Hunk: { // 猛男 "Muscle Man"
            title: "猛男",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "猛男 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2409_tw_muscle_c_lv0-ver-1.png" },
                { level: "LV 1", name: "猛男 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2409_tw_muscle_c_lv1-ver-1.png" },
                { level: "LV 2", name: "猛男 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2409_tw_muscle_c_lv2-ver-1.png" },
				{ level: "LV 3", name: "猛男 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2409_tw_muscle_c_lv3-ver-1.png" }
            ]
        },
        Phoenix: { // 鳳凰 "phoenix"
            title: "鳳凰",
            price: 15,
            maxCoins: "約 45,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "鳳凰 LV.0", rarity: "★☆☆☆☆", desc: "【初生型態】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_phoenix_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "鳳凰 LV.1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_phoenix_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "鳳凰 LV.2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2407_po_phoenix_tw_lv2-ver-1.png" },
                { level: "LV 3", name: "鳳凰 LV.3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2407_po_phoenix_tw_lv3-ver-1.png" },
                { level: "LV 4", name: "鳳凰 LV.4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_phoenix_tw_lv4-ver-1.png" }
            ]
        },
        Firework: { // 煙火升級禮 "fireworks"
            title: "煙火升級禮",
            price: 10,
            maxCoins: "約 20,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "煙火升級禮 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_firework_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "煙火升級禮 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_firework_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "煙火升級禮 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2407_po_firework_tw_lv2-ver-1.png" },
                { level: "LV 3", name: "煙火升級禮 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 2000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_firework_tw_lv3-ver-1.png" }
            ]
        },
        Fish: { // 魚 "Fish"
            title: "魚",
            price: 15,
            maxCoins: "75,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "魚 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "魚 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "魚 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "魚 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 1,000 個", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv3-ver-1.png" },
				{ level: "LV 4", name: "魚 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 2,000 個", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv4-ver-1.png" },
				{ level: "LV 5", name: "魚 LV5", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 3,000 個", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv5-ver-1.png" },
                { level: "LV 6", name: "魚 LV6", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 5,000 個(MAX)", img: "https://cdn.17app.co/gift_2408_po_fish_tw_lv6-ver-1.png" }
            ]
        },
        Blackpanther: { // 神獸黑豹 "thieves\u0026blackpanther"
            title: "神獸黑豹",
            price: 10,
            maxCoins: "5,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "神獸黑豹 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_jp_blackpanther_with_theives_lv0-ver-1.png" },
                { level: "LV 1", name: "神獸黑豹 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 20 個", img: "https://cdn.17app.co/gift_2407_jp_blackpanther_with_theives_lv1-ver-1.png" },
                { level: "LV 2", name: "神獸黑豹 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 180 個", img: "https://cdn.17app.co/gift_2407_jp_blackpanther_with_theives_lv2-ver-1.png" },
                { level: "LV 3", name: "神獸黑豹 LV3", rarity: "★★☆☆☆", desc: "【最終型態】", reqCount: "累計送出 500 個(MAX)", img: "https://cdn.17app.co/gift_2407_jp_blackpanther_with_theives_lv3-ver-1.png" }
            ]
        },
        Ghost: { // 阿飄 "ghost"
            title: "阿飄",
            price: 10,
            maxCoins: "30,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "阿飄 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_ghost_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "阿飄 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_ghost_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "阿飄 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2407_po_ghost_tw_lv2-ver-1.png" },
                { level: "LV 3", name: "阿飄 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2407_po_ghost_tw_lv3-ver-1.png" },
                { level: "LV 4", name: "阿飄 LV4", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_ghost_tw_lv4-ver-1.png" }
            ]
        },
        Jelly: { // 果凍 "jelly"
            title: "果凍",
            price: 15,
            maxCoins: "約 45,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "果凍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_po_jelly_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "果凍 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2407_po_jelly_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "果凍 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2407_po_jelly_tw_lv2-ver-1.png" },
                { level: "LV 3", name: "果凍 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2407_po_jelly_tw_lv3-ver-1.png" },
				{ level: "LV 4", name: "果凍 LV4", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2407_po_jelly_tw_lv4-ver-1.png" }
            ]
        },
        Brat: { // 小鬼 "spirits"
            title: "小鬼",
            price: 12,
            maxCoins: "約 18,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "小鬼 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2408_po_ogre_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "小鬼 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2408_po_ogre_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "小鬼 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2408_po_ogre_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "小鬼 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 1,500 個(MAX)", img: "https://cdn.17app.co/gift_2408_po_ogre_tw_lv3-ver-1.png" }
            ]
        },
        Meat: { // 肉 "meat" 
            title: "肉",
            price: 20,
            maxCoins: "約 60,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "肉 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2406_po_meat_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "肉 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2406_po_meat_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "肉 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2406_po_meat_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "肉 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2406_po_meat_tw_lv3-ver-1.png" },
                { level: "LV 4", name: "肉 LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2406_po_meat_tw_lv4-ver-1.png" }
            ]
        },
        Icecream: { // 冰淇淋 "ice cream"
            title: "冰淇淋",
            price: 15,
            maxCoins: "約 45,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "冰淇淋 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2406_po_icecream_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "冰淇淋 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2406_po_icecream_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "冰淇淋 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2406_po_icecream_tw_lv2-ver-1.png" },
				{ level: "LV 3", name: "冰淇淋 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2406_po_icecream_tw_lv3-ver-1.png" },
                { level: "LV 4", name: "冰淇淋 LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2406_po_icecream_tw_lv4-ver-1.png" }
            ]
        },
        Whisky: { // 威士忌 "Whiskey"
            title: "威士忌",
            price: 15,
            maxCoins: "22,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "威士忌 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2406_po_whiskey_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "威士忌 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2406_po_whiskey_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "威士忌 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2406_po_whiskey_tw_lv2-ver-1.png" },
                { level: "LV 3", name: "威士忌 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 1,500 個(MAX)", img: "https://cdn.17app.co/gift_2406_po_whiskey_tw_lv3-ver-1.png" }
            ]
        },
        Babyshark: { // 北鼻鯊嘟嘟嘟 "Baby shark dududu"
            title: "北鼻鯊嘟嘟嘟",
            price: 200,
            maxCoins: "54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "北鼻鯊嘟嘟嘟 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2407_tw_shark_a_lv_0-ver-1.png" },
                { level: "LV 1", name: "北鼻鯊嘟嘟嘟 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2407_tw_shark_a_lv_1-ver-1.png" },
                { level: "LV 2", name: "北鼻鯊嘟嘟嘟 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2407_tw_shark_a_lv_2-ver-1.png" },
                { level: "LV 3", name: "北鼻鯊嘟嘟嘟 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2407_tw_shark_a_lv_3-ver-1.png" }
            ]
        },
        Butterfly: { // 蝴蝶 "Butterfly"
            title: "蝴蝶",
            price: 10,
            maxCoins: "約 10,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "蝴蝶 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2406_po_butterfly_tw_lv0-ver-1.png" },
                { level: "LV 1", name: "蝴蝶 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 200 個", img: "https://cdn.17app.co/gift_2406_po_butterfly_tw_lv1-ver-1.png" },
                { level: "LV 2", name: "蝴蝶 LV2", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 1,000 個(MAX)", img: "https://cdn.17app.co/gift_2406_po_butterfly_tw_lv2-ver-1.png" }
            ]
        },
        Watermelon: { // 西瓜 "watermelon"
            title: "西瓜",
            price: 10,
            maxCoins: "約 30,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "西瓜 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2405_po_watermelon1_jp-ver-1.png" },
                { level: "LV 1", name: "西瓜 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_2405_po_watermelon2_jp-ver-1.png" },
                { level: "LV 2", name: "西瓜 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_2405_po_watermelon3_jp-ver-1.png" },
                { level: "LV 3", name: "西瓜 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,500 個", img: "https://cdn.17app.co/gift_2405_po_watermelon4_jp-ver-1.png" },
				{ level: "LV 4", name: "西瓜 LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2405_po_watermelon5_jp-ver-1.png" }
            ]
        },
        Myhome: { // 我的家 "My Home"
            title: "我的家",
            price: 50,
            maxCoins: "150,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "我的家 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv1-ver-1.png" },
                { level: "LV 1", name: "我的家 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv2-ver-1.png" },
                { level: "LV 2", name: "我的家 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv3-ver-1.png" },
				{ level: "LV 3", name: "我的家 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 300 個", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv4-ver-1.png" },
				{ level: "LV 4", name: "我的家 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 600 個", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv5-ver-1.png" },
				{ level: "LV 5", name: "我的家 LV5", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,200 個", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv6-ver-1.png" },
                { level: "LV 6", name: "我的家 LV6", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/gift_2405_po_build_jp_lv7-ver-1.png" }
            ]
        },
        Basketball: { // 籃球 "Basketball"
            title: "籃球",
            price: 30,
            maxCoins: "約 60,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "籃球 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv1-ver-1.png" },
                { level: "LV 1", name: "籃球 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv2-ver-1.png" },
				{ level: "LV 2", name: "籃球 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv3-ver-1.png" },
				{ level: "LV 3", name: "籃球 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 200 個", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv4-ver-1.png" },
				{ level: "LV 4", name: "籃球 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 400 個", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv5-ver-1.png" },
				{ level: "LV 5", name: "籃球 LV5", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,000 個", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv6-ver-1.png" },
				{ level: "LV 6", name: "籃球 LV6", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 2,000 個(MAX)", img: "https://cdn.17app.co/gift_2405_po_basketball_jp_lv7-ver-1.png" }
            ]
        },
        Charizard: { // 噴火龍 "Dragon"
            title: "噴火龍",
            price: 350,
            maxCoins: "約 255,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "噴火龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2303_po_dragon_00-ver-1.png" },
                { level: "LV 1", name: "噴火龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2303_po_dragon_01-ver-1.png" },
				{ level: "LV 2", name: "噴火龍 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2303_po_dragon_02-ver-1.png" },
                { level: "LV 3", name: "噴火龍 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2303_po_dragon_03-ver-1.png" },
                { level: "LV 4", name: "噴火龍 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2303_po_dragon_04-ver-1.png" }
            ]
        },	
        Qilin: { // 麒麟 "Golden Lion"
            title: "麒麟",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "麒麟 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_levelup_kirin_lv0-ver-1.png" },
                { level: "LV 1", name: "麒麟 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_levelup_kirin_lv1-ver-1.png" },
				{ level: "LV 2", name: "麒麟 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2021_levelup_kirin_lv2-ver-1.png" },
				{ level: "LV 3", name: "麒麟 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2021_levelup_kirin_lv3-ver-1.png" },
				{ level: "LV 4", name: "麒麟 LV4", rarity: "★★☆☆☆", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2021_levelup_kirin_lv4-ver-2.png" }
            ]
        },		
        Cockroach: { // 小強 蟑螂 "Cockroach"
            title: "小強",
            price: 500,
            maxCoins: "300,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "小強 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】心中一絲壞壞的想法正在萌芽。", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2404_ops_cockroach_0-ver-1.png" },
                { level: "LV 1", name: "小強 LV1", rarity: "★★☆☆☆", desc: "【升級型態】心中一絲壞壞的想法正在成長。", reqCount: "累計送出 15 個", img: "https://cdn.17app.co/gift_2404_ops_cockroach_1-ver-1.png" },
                { level: "LV 2", name: "小強 LV2", rarity: "★★★☆☆", desc: "【升級型態】心中一絲壞壞的想法正在進化。", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2404_ops_cockroach_2-ver-1.png" },
                { level: "LV 3", name: "小強 LV3", rarity: "★★★★☆", desc: "【升級型態】心中一絲壞壞的想法正在強大。", reqCount: "累計送出 300 個", img: "https://cdn.17app.co/gift_2404_ops_cockroach_3-ver-1.png" },
                { level: "LV 4", name: "小強 LV4", rarity: "★★★★★", desc: "【最終型態】飛撲向螢幕的最真實恐懼現身。", reqCount: "累計送出 600 個(MAX)", img: "https://cdn.17app.co/gift_2404_ops_cockroach_4-ver-1.png" }
            ]
        },
		Panda: { // 最幸福熊貓 "My happiest panda"
            title: "最幸福熊貓",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "最幸福熊貓 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2402_tw_panda_lv_0-ver-1.png" },
                { level: "LV 1", name: "最幸福熊貓 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2402_tw_panda_lv_1-ver-1.png" },
				{ level: "LV 2", name: "最幸福熊貓 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2402_tw_panda_lv_2-ver-1.png" },
				{ level: "LV 3", name: "最幸福熊貓 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2402_tw_panda_lv_3-ver-1.png" }
            ]
        },
		Deer: { // 最幸福小鹿 "My happiest deer"
            title: "最幸福小鹿",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "最幸福小鹿 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2311_tw_deer_lv_0-ver-1.png" },
                { level: "LV 1", name: "最幸福小鹿 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2311_tw_deer_lv_1-ver-1.png" },
				{ level: "LV 2", name: "最幸福小鹿 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2311_tw_deer_lv_2-ver-1.png" },
				{ level: "LV 3", name: "最幸福小鹿 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2311_tw_deer_lv_3-ver-1.png" }
            ]
        },
	Piggy: { // 最幸福小豬 "My happiest piggy"
            title: "最幸福小豬",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "最幸福小豬 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2308_tw_pig_lv_0-ver-1.png" },
                { level: "LV 1", name: "最幸福小豬 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2308_tw_pig_lv_1-ver-1.png" },
                { level: "LV 2", name: "最幸福小豬 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2308_tw_pig_lv_2-ver-1.png" },
                { level: "LV 3", name: "最幸福小豬 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2308_tw_pig_lv_3-ver-1.png" }
            ]
        },
		Hippo: { // 卡哇伊河馬 "Cute Hippo"
            title: "卡哇伊河馬",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "卡哇伊河馬 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2209_tw_hippo_lv_00-ver-1.png" },
                { level: "LV 1", name: "卡哇伊河馬 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2209_tw_hippo_lv_01-ver-1.png" },
				{ level: "LV 2", name: "卡哇伊河馬 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2209_tw_hippo_lv_02-ver-1.png" },
				{ level: "LV 3", name: "卡哇伊河馬 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2209_tw_hippo_lv_03-ver-2.png" }
            ]
        },		
        Corgi: { // 萌寵柯基 "Corgi"
            title: "萌寵柯基",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "萌寵柯基 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2205_tw_corgi_lv_0-ver-1.png" },
                { level: "LV 1", name: "萌寵柯基 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2205_tw_corgi_lv_1-ver-1.png" },
                { level: "LV 2", name: "萌寵柯基 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 110 個", img: "https://cdn.17app.co/gift_2205_tw_corgi_lv_2-ver-1.png" },
                { level: "LV 3", name: "萌寵柯基 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2205_tw_corgi_lv_3-ver-2.png" }
            ]
        },
		Biwingbird: { // 比翼鳥 "Love Birds"
            title: "比翼鳥",
            price: 200,
            maxCoins: "約 15,800 寶寶幣",
            levels: [
                { level: "LV 0", name: "比翼鳥 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2202_lovebirds_0-ver-1.png" },
                { level: "LV 1", name: "比翼鳥 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 9 個", img: "https://cdn.17app.co/gift_2202_lovebirds_1-ver-1.png" },
                { level: "LV 2", name: "比翼鳥 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 39 個", img: "https://cdn.17app.co/gift_2202_lovebirds_2-ver-1.png" },
                { level: "LV 3", name: "比翼鳥 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 79 個(MAX)", img: "https://cdn.17app.co/gift_2202_lovebirds_3-ver-1.png" }
            ]
        },
		Macaron: { // 給你馬卡龍 "あなたにマカロンを"
            title: "給你馬卡龍",
            price: 149,
            maxCoins: "約 268,200 寶寶幣",
            levels: [
                { level: "LV 0", name: "給你馬卡龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2103_jp_upgrade_whiteday-ver-2.png" },
                { level: "LV 1", name: "給你馬卡龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2103_jp_upgrade_whiteday_01-ver-2.png" },
                { level: "LV 2", name: "給你馬卡龍 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 600 個", img: "https://cdn.17app.co/gift_2103_jp_upgrade_whiteday_02-ver-2.png" },
                { level: "LV 3", name: "給你馬卡龍 LV3", rarity: "★★☆☆☆", desc: "【最終型態】", reqCount: "累計送出 1,800 個(MAX)", img: "https://cdn.17app.co/gift_2103_jp_upgrade_whiteday_03-ver-2.png" }
            ]
        },
		MyChocolate: { // 你是我的巧克力 "Chocolate for you"
            title: "你是我的巧克力",
            price: 149,
            maxCoins: "約 268,200 寶寶幣",
            levels: [
                { level: "LV 0", name: "你是我的巧克力 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_gift_chocolate-ver-3.png" },
                { level: "LV 1", name: "你是我的巧克力 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_gift_chocolate_lv1-ver-2.png" },
                { level: "LV 2", name: "你是我的巧克力 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 600 個", img: "https://cdn.17app.co/gift_gift_chocolate_lv2-ver-2.png" },
                { level: "LV 3", name: "你是我的巧克力 LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 1,800 個(MAX)", img: "https://cdn.17app.co/gift_gift_chocolate_lv3-ver-2.png" }
            ]
        },
		Three_Tailed_Fox: { // 三尾狐狸 "3 Tailed Fox"
            title: "三尾狐狸",
            price: 149,
            maxCoins: "約 113,985 寶寶幣",
            levels: [
                { level: "LV 0", name: "三尾狐狸 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_0-ver-2.png" },
                { level: "LV 1", name: "三尾狐狸 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 15 個", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_1-ver-2.png" },
                { level: "LV 2", name: "三尾狐狸 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 65 個", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_2-ver-1.png" },
                { level: "LV 3", name: "三尾狐狸 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 165 個", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_3-ver-2.png" },
                { level: "LV 4", name: "三尾狐狸 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 365 個", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_4-ver-1.png" },
                { level: "LV 5", name: "三尾狐狸 LV5", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 765 個(MAX)", img: "https://cdn.17app.co/gift_level_up_gift_3_tailed_5-ver-1.png" }
            ]
        },
		Duck: { // 17小鴨 "17 Duck"
            title: "17小鴨",
            price: 149,
            maxCoins: "約 581,100 寶寶幣",
            levels: [
                { level: "LV 0", name: "17小鴨 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_duck-ver-2.png" },
                { level: "LV 1", name: "17小鴨 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_duck_s-ver-2.png" },
                { level: "LV 2", name: "17小鴨 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 150 個", img: "https://cdn.17app.co/gift_duck_m-ver-1.png" },
                { level: "LV 3", name: "17小鴨 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/gift_duck_l-ver-1.png" },
                { level: "LV 4", name: "17小鴨 LV4", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 2,200 個", img: "https://cdn.17app.co/gift_gift_3dduck_lv4-ver-3.png" },
                { level: "LV 5", name: "17小鴨 LV5", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 3,900 個(MAX)", img: "https://cdn.17app.co/gift_gift_3dduck_lv5-ver-3.png" }
            ]
        },
		Alpaca: { // 草泥馬 "Happy Llama"
            title: "草泥馬",
            price: 149,
            maxCoins: "約 581,100 寶寶幣",
            levels: [
                { level: "LV 0", name: "草泥馬 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_arpk.png" },
                { level: "LV 1", name: "草泥馬 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 300 個", img: "https://cdn.17app.co/gift_arpk1-ver-1.png" },
                { level: "LV 2", name: "草泥馬 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 900 個", img: "https://cdn.17app.co/gift_arpk2-ver-1.png" },
                { level: "LV 3", name: "草泥馬 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 1,750 個", img: "https://cdn.17app.co/gift_arpk3-ver-1.png" },
                { level: "LV 4", name: "草泥馬 LV4", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 2,600 個", img: "https://cdn.17app.co/gift_arpk4-ver-2.png" },
                { level: "LV 5", name: "草泥馬 LV5", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 3,900 個(MAX)", img: "https://cdn.17app.co/gift_arpk5-ver-2.png" }
            ]
        },
		Dragon_and_Lion_Dances: { // 舞龍舞獅 "Dragon \u0026 Lion"
            title: "舞龍舞獅",
            price: 350,
            maxCoins: "約 355,250 寶寶幣",
            levels: [
                { level: "LV 0", name: "舞龍舞獅 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2401_ops_dragonlion_0-ver-1.png" },
                { level: "LV 1", name: "舞龍舞獅 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 35 個", img: "https://cdn.17app.co/gift_2401_ops_dragonlion_1-ver-1.png" },
				{ level: "LV 2", name: "舞龍舞獅 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 115 個", img: "https://cdn.17app.co/gift_2401_ops_dragonlion_2-ver-1.png" },
				{ level: "LV 3", name: "舞龍舞獅 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 415 個", img: "https://cdn.17app.co/gift_2401_ops_dragonlion_3-ver-1.png" },
                { level: "LV 4", name: "舞龍舞獅 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 1,015 個(MAX)", img: "https://cdn.17app.co/gift_2401_ops_dragonlion_4-ver-1.png" }
            ]
        },
		Ms_Leti: { // Ms.Leti "Ms. Leti"
            title: "Ms.Leti",
            price: 250,
            maxCoins: "約 55,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "Ms.Leti LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2312_tw_lo_bestia_msleti_0-ver-1.png" },
                { level: "LV 1", name: "Ms.Leti LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 50 個", img: "https://cdn.17app.co/gift_2312_tw_lo_bestia_msleti_1-ver-1.png" },
                { level: "LV 2", name: "Ms.Leti LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 120 個", img: "https://cdn.17app.co/gift_2312_tw_lo_bestia_msleti_2-ver-1.png" },
                { level: "LV 3", name: "Ms.Leti LV3", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 220 個(MAX)", img: "https://cdn.17app.co/gift_2312_tw_lo_bestia_msleti_3-ver-1.png" }
            ]
        },
		Magical_Fireworks: { // 魔幻煙火 "Magic Fireworks"
            title: "魔幻煙火",
            price: 350,
            maxCoins: "約 360,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "魔幻煙火 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2023_ops_fireworks_0-ver-1.png" },
                { level: "LV 1", name: "魔幻煙火 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2023_ops_fireworks_1-ver-1.png" },
                { level: "LV 2", name: "魔幻煙火 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 230 個", img: "https://cdn.17app.co/gift_2023_ops_fireworks_2-ver-1.png" },
                { level: "LV 3", name: "魔幻煙火 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 530 個", img: "https://cdn.17app.co/gift_2023_ops_fireworks_3-ver-1.png" },
                { level: "LV 4", name: "魔幻煙火 LV4", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 1,030 個(MAX)", img: "https://cdn.17app.co/gift_2023_ops_fireworks_4-ver-3.png" }
            ]
        },
		Love_Wishing_Well: { // 愛情許願池 "wishing fountain of love"
            title: "愛情許願池",
            price: 50000,
            maxCoins: "約 30,000,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "愛情許願池 LV0", rarity: "★★★☆☆", desc: "【基礎起點】很高門檻的起點！", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2001_tw_valentine_s-ver-1.png" },
                { level: "LV 1", name: "愛情許願池 LV1", rarity: "★★★★☆", desc: "【升級型態】您的財富正在起飛！", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2001_tw_valentine_m-ver-1.png" },
                { level: "LV 2", name: "愛情許願池 LV2", rarity: "★★★★★", desc: "【最終型態】您的財富正在起飛！", reqCount: "累計送出 600 個(MAX)", img: "https://cdn.17app.co/gift_2001_tw_valentine_l-ver-1.png" }
            ]
        },
		Dont_Eat_Bunny: { // 不可以吃兔兔 "Don't Eat Rabbit"
            title: "不可以吃兔兔",
            price: 200,
            maxCoins: "約 54,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "不可以吃兔兔 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2302_tw_diary_lv_0-ver-1.png" },
                { level: "LV 1", name: "不可以吃兔兔 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2302_tw_diary_lv_1-ver-2.png" },
				{ level: "LV 2", name: "不可以吃兔兔 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/gift_2302_tw_diary_lv_2-ver-1.png" },
				{ level: "LV 3", name: "不可以吃兔兔 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 270 個(MAX)", img: "https://cdn.17app.co/gift_2302_tw_diary_lv_3-ver-1.png" }
            ]
        },
		Mermaid: { // 美人魚 "Mermaid"
            title: "美人魚",
            price: 700,
            maxCoins: "約 469,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "美人魚 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2209_po_mermaid_00-ver-1.png" },
                { level: "LV 1", name: "美人魚 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 20 個", img: "https://cdn.17app.co/gift_2209_po_mermaid_01-ver-1.png" },
                { level: "LV 2", name: "美人魚 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 70 個", img: "https://cdn.17app.co/gift_2209_po_mermaid_02-ver-1.png" },
                { level: "LV 3", name: "美人魚 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 270 個", img: "https://cdn.17app.co/gift_2209_po_mermaid_03-ver-1.png" },
                { level: "LV 4", name: "美人魚 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 670 個(MAX)", img: "https://cdn.17app.co/gift_2209_po_mermaid_04-ver-1.png" }
            ]
        },
		Dreamy_Unicorn: { // 夢幻獨角獸 "Unicorn"
            title: "夢幻獨角獸",
            price: 700,
            maxCoins: "約 511,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "夢幻獨角獸 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2206_unicorn_ops_0-ver-1.png" },
                { level: "LV 1", name: "夢幻獨角獸 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2206_unicorn_ops_1-ver-1.png" },
                { level: "LV 2", name: "夢幻獨角獸 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2206_unicorn_ops_2-ver-1.png" },
                { level: "LV 3", name: "夢幻獨角獸 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2206_unicorn_ops_3-ver-1.png" },
                { level: "LV 4", name: "夢幻獨角獸 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2206_unicorn_ops_4-ver-1.png" }
            ]
        },
		Bunny_Adorable: { // 兔兔惹人愛 "Fluffy Love"
            title: "兔兔惹人愛",
            price: 250,
            maxCoins: "約 8,750 寶寶幣",
            levels: [
                { level: "LV 0", name: "兔兔惹人愛 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2204_easterbunny_lv0-ver-1.png" },
                { level: "LV 1", name: "兔兔惹人愛 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 10 個", img: "https://cdn.17app.co/gift_2204_easterbunny_lv1-ver-1.png" },
				{ level: "LV 2", name: "兔兔惹人愛 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 20 個", img: "https://cdn.17app.co/gift_2204_easterbunny_lv2-ver-1.png" },
				{ level: "LV 3", name: "兔兔惹人愛 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 35 個(MAX)", img: "https://cdn.17app.co/gift_2204_easterbunny_lv3-ver-1.png" }
            ]
        },
		Nine_Tailed_Fox_Sakura: { // 九尾狐(櫻) " 9 Tailed Fox - Quartz"
            title: "九尾狐(櫻)",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "九尾狐(櫻) LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_sakura-ver-2.png" },
                { level: "LV 1", name: "九尾狐(櫻) LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_sakura_lv1-ver-1.png" },
				{ level: "LV 2", name: "九尾狐(櫻) LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_sakura_lv2-ver-1.png" },
				{ level: "LV 3", name: "九尾狐(櫻) LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_sakura_lv3-ver-1.png" },
				{ level: "LV 4", name: "九尾狐(櫻) LV4", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_sakura_lv4-ver-1.png" }
            ]
        },
		Nine_Tailed_Fox_Wind: { // 九尾狐(風) "9 Tailed Fox - Amethyst"
            title: "九尾狐(風)",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "九尾狐(風) LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_mystery-ver-2.png" },
                { level: "LV 1", name: "九尾狐(風) LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_mystery_lv1-ver-1.png" },
				{ level: "LV 2", name: "九尾狐(風) LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_mystery_lv2-ver-1.png" },
				{ level: "LV 3", name: "九尾狐(風) LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_mystery_lv3-ver-1.png" },
				{ level: "LV 4", name: "九尾狐(風) LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_mystery_lv4-ver-1.png" }
            ]
        },
		Nine_Tailed_Fox_Fire: { // 九尾狐(火) "9 Tailed Fox - Ruby"
            title: "九尾狐(火)",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "九尾狐(火) LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_demon-ver-2.png" },
                { level: "LV 1", name: "九尾狐(火) LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_demon_lv1-ver-1.png" },
				{ level: "LV 2", name: "九尾狐(火) LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_demon_lv2-ver-1.png" },
				{ level: "LV 3", name: "九尾狐(火) LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_demon_lv3-ver-1.png" },
				{ level: "LV 4", name: "九尾狐(火) LV4", rarity: "★★★★☆", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2021_nine_tailed_fox_demon_lv4-ver-1.png" }
            ]
        },
		Tengshe: { // 騰蛇 "Rhaegal"
            title: "騰蛇",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "騰蛇 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_rhaegal-ver-2.png" },
                { level: "LV 1", name: "騰蛇 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_rhaegal_lv1-ver-2.png" },
				{ level: "LV 2", name: "騰蛇 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2021_rhaegal_lv2-ver-2.png" },
				{ level: "LV 3", name: "騰蛇 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2021_rhaegal_lv3-ver-2.png" },
				{ level: "LV 4", name: "騰蛇 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2021_rhaegal_lv4-ver-1.png" }
            ]
        },
		Shiba_Inu: { // 柴犬 "Shibainu"
            title: "柴犬",
            price: 700,
            maxCoins: "約 511,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "柴犬 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2107_tw_upgrade_shibainu-ver-1.png" },
                { level: "LV 1", name: "柴犬 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2107_tw_upgrade_shibainu_01-ver-1.png" },
				{ level: "LV 2", name: "柴犬 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2107_tw_upgrade_shibainu_02-ver-1.png" },
				{ level: "LV 3", name: "柴犬 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2107_tw_upgrade_shibainu_03-ver-2.png" },
				{ level: "LV 4", name: "柴犬 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2107_tw_upgrade_shibainu_04-ver-1.png" }
            ]
        },
		Baize: { // 白澤 "White Griffin"
            title: "白澤",
            price: 500,
            maxCoins: "約 300,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "白澤 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2021_whitedeer-ver-2.png" },
                { level: "LV 1", name: "白澤 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2021_whitedeer_lv1-ver-2.png" },
				{ level: "LV 2", name: "白澤 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 120 個", img: "https://cdn.17app.co/gift_2021_whitedeer_lv2-ver-2.png" },
				{ level: "LV 3", name: "白澤 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 280 個", img: "https://cdn.17app.co/gift_2021_whitedeer_lv3-ver-2.png" },
				{ level: "LV 4", name: "白澤 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 600 個(MAX)", img: "https://cdn.17app.co/gift_2021_whitedeer_lv4-ver-2.png" }
            ]
        },
		Mike: { // 麥克 "Mike"
            title: "麥克",
            price: 300,
            maxCoins: "約 204,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "麥克 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2008_mikekara_a_0-ver-1.png" },
                { level: "LV 1", name: "麥克 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 80 個", img: "https://cdn.17app.co/gift_2008_mikekara_a_1-ver-1.png" },
				{ level: "LV 2", name: "麥克 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 280 個", img: "https://cdn.17app.co/gift_2008_mikekara_a_2-ver-1.png" },
				{ level: "LV 3", name: "麥克 LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 680 個(MAX)", img: "https://cdn.17app.co/gift_2008_mikekara_a_3-ver-1.png" }
            ]
        },
		Kara: { // 卡拉 "Kara"
            title: "卡拉",
            price: 300,
            maxCoins: "約 204,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "卡拉 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2008_mikekara_b_0-ver-1.png" },
                { level: "LV 1", name: "卡拉 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 80 個", img: "https://cdn.17app.co/gift_2008_mikekara_b_1-ver-1.png" },
				{ level: "LV 2", name: "卡拉 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 280 個", img: "https://cdn.17app.co/gift_2008_mikekara_b_2-ver-1.png" },
				{ level: "LV 3", name: "卡拉 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 680 個(MAX)", img: "https://cdn.17app.co/gift_2008_mikekara_b_3-ver-1.png" }
            ]
        },
		Xuanwu: { // 玄武 "Black Tortoise"
            title: "玄武",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "玄武 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2007_jp_upgrade_gembu_00-ver-2.png" },
                { level: "LV 1", name: "玄武 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2007_jp_upgrade_gembu_01-ver-3.png" },
				{ level: "LV 2", name: "玄武 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2007_jp_upgrade_gembu_02-ver-2.png" },
				{ level: "LV 3", name: "玄武 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2007_jp_upgrade_gembu_03-ver-2.png" },
				{ level: "LV 4", name: "玄武 LV4", rarity: "★★★★★", desc: "【升級型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2007_jp_upgrade_gembu_04-ver-2.png" }
            ]
        },
		Love_You_Wedding_Car: { // 愛你禮車 "2020 Limo"
            title: "愛你禮車",
            price: 20200,
            maxCoins: "約 2,626,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "愛你禮車 LV0", rarity: "★★★☆☆", desc: "【基礎起點】升級禮破萬不科學？", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2006_tw_love_l-ver-2.png" },
                { level: "LV 1", name: "愛你禮車 LV1", rarity: "★★★★☆", desc: "【升級型態】升級禮破萬太不科學？", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2006_tw_love_l_a-ver-2.png" },
				{ level: "LV 2", name: "愛你禮車 LV2", rarity: "★★★★★", desc: "【最終型態】升級禮破萬真的不科學？", reqCount: "累計送出 130 個(MAX)", img: "https://cdn.17app.co/gift_2006_tw_love_l_c-ver-2.png" }
            ]
        },
		Azure_Dragon: { // 青龍 "Dragon"
            title: "青龍",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "青龍 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2009_jp_upgrade_seiryu-ver-2.png" },
                { level: "LV 1", name: "青龍 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2009_jp_upgrade_seiryu_01-ver-2.png" },
				{ level: "LV 2", name: "青龍 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2009_jp_upgrade_seiryu_02-ver-2.png" },
				{ level: "LV 3", name: "青龍 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2009_jp_upgrade_seiryu_03-ver-2.png" },
				{ level: "LV 4", name: "青龍 LV4", rarity: "★★★★★", desc: "【升級型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2009_jp_upgrade_seiryu_04-ver-2.png" }
            ]
        },
		White_Tiger: { // 白虎 "白虎(台灣)"
            title: "白虎(台灣)",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "白虎 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2005_tw_upgrade_byakko_00-ver-1.png" },
                { level: "LV 1", name: "白虎 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2005_tw_upgrade_byakko_01-ver-1.png" },
				{ level: "LV 2", name: "白虎 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2005_tw_upgrade_byakko_02-ver-1.png" },
				{ level: "LV 3", name: "白虎 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2005_tw_upgrade_byakko_03-ver-1.png" },
				{ level: "LV 4", name: "白虎 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2005_tw_upgrade_byakko_04-ver-1.png" }
            ]
        },
		Vermilion_Bird: { // 朱雀 "朱雀(HK)"
            title: "朱雀",
            price: 500,
            maxCoins: "約 365,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "朱雀 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2006_hk_upgrade_suzaku-ver-2.png" },
                { level: "LV 1", name: "朱雀 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2003_upgrade_suzaku_01-ver-2.png" },
				{ level: "LV 2", name: "朱雀 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 130 個", img: "https://cdn.17app.co/gift_2003_upgrade_suzaku_02-ver-2.png" },
				{ level: "LV 3", name: "朱雀 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 330 個", img: "https://cdn.17app.co/gift_2003_upgrade_suzaku_03-ver-2.png" },
				{ level: "LV 4", name: "朱雀 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 730 個(MAX)", img: "https://cdn.17app.co/gift_2003_upgrade_suzaku_04-ver-1.png" }
            ]
        },
		UFO: { // UFO "UFO"
            title: "UFO",
            price: 30,
            maxCoins: "約 25,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "UFO LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2502_tw_upgrade_c_lv0/84951f06-b5be-45d7-a12c-3d57db11cf88.png" },
                { level: "LV 1", name: "UFO LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2502_tw_upgrade_c_lv1/2e8df793-3069-4dcb-8980-bad82d3084eb.png" },
				{ level: "LV 2", name: "UFO LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 350 個", img: "https://cdn.17app.co/go-prod/gift/2502_tw_upgrade_c_lv2/c576d693-c981-4974-a6aa-c376e2f910d2.png" },
				{ level: "LV 3", name: "UFO LV3", rarity: "★★★☆☆", desc: "【最終型態】", reqCount: "累計送出 850 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2502_tw_upgrade_c_lv3/0ffb321b-c8ac-4dae-b9be-ada8c85d5b32.png" }
            ]
        },
		Loch_Ness_Monster: { // 尼斯湖水怪 "Loch Ness Monster"
            title: "尼斯湖水怪",
            price: 350,
            maxCoins: "約 360,500 寶寶幣",
            levels: [
                { level: "LV 0", name: "尼斯湖水怪 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/gift_2023_ops_nessie_0-ver-1.png" },
                { level: "LV 1", name: "尼斯湖水怪 LV1", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 30 個", img: "https://cdn.17app.co/gift_2023_ops_nessie_1-ver-1.png" },
				{ level: "LV 2", name: "尼斯湖水怪 LV2", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 230 個", img: "https://cdn.17app.co/gift_2023_ops_nessie_2-ver-1.png" },
				{ level: "LV 3", name: "尼斯湖水怪 LV3", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 530 個", img: "https://cdn.17app.co/gift_2023_ops_nessie_3-ver-1.png" },
				{ level: "LV 4", name: "尼斯湖水怪 LV4", rarity: "★★★★★", desc: "【最終型態】", reqCount: "累計送出 1,030 個(MAX)", img: "https://cdn.17app.co/gift_2023_ops_nessie_4-ver-1.png" }
            ]
        },		
        Crown: { // 鑽石皇冠 "Diamond Crown"
            title: "鑽石皇冠",
            price: 20,
            maxCoins: "約 120,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "鑽石皇冠 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv0/143b4d05-ff80-4ea9-8723-a9078c46e3a9.png" },
                { level: "LV 1", name: "鑽石皇冠 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 20 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv1/0fa3b359-8ead-4565-8848-175df9a5bdfd.png" },
                { level: "LV 2", name: "鑽石皇冠 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 100 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv2/76396891-8d0d-4fd4-9351-9b17479cffe7.png" },
                { level: "LV 3", name: "鑽石皇冠 LV3", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 200 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv3/87e401d2-08ac-467d-bfce-5e918d2c8bd6.png" },
                { level: "LV 4", name: "鑽石皇冠 LV4", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 300 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv4/6a15add3-2fa2-492b-bb20-72c4715f0ab1.png" },
                { level: "LV 5", name: "鑽石皇冠 LV5", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 500 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv5/579fe53f-42ca-47ba-bd2d-e4503f6007e7.png" },
                { level: "LV 6", name: "鑽石皇冠 LV6", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,000 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv6/5244806f-03c9-42c9-b0f3-ccf45d561d9b.png" },
                { level: "LV 7", name: "鑽石皇冠 LV7", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 2,000 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv7/b649213b-af34-404f-bc20-a7efd6294f64.png" },
                { level: "LV 8", name: "鑽石皇冠 LV8", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 3,000 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv8/458eb2e7-3674-4dd9-909d-e3fe7f26db5d.png" },
                { level: "LV 9", name: "鑽石皇冠 LV9", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 4,000 個", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv9/01d4b509-4559-44c2-91a9-c38c88608d0f.png" },
                { level: "LV 10", name: "鑽石皇冠 LV10", rarity: "★★★★☆", desc: "【豪華滿級】", reqCount: "累計送出 6,000 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2511_tw_superstar_b_lv10/d3219c61-038d-48f6-8434-0f37057ea41e.png" }
            ]
        },
        Lava_Cake: { // 熔岩蛋糕 "Lava Cake"
            title: "熔岩蛋糕",
            price: 30,
            maxCoins: "約 90,000 寶寶幣",
            levels: [
                { level: "LV 0", name: "熔岩蛋糕 LV0", rarity: "★☆☆☆☆", desc: "【基礎起點】", reqCount: "0 個 (初始解鎖)", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v0/7ec5873e-fe3b-4800-bf2c-7c111ed60f50.png" },
                { level: "LV 1", name: "熔岩蛋糕 LV1", rarity: "★☆☆☆☆", desc: "【升級型態】", reqCount: "累計送出 499 個", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v1/21c07b05-9cc4-4e67-93aa-dd4320b66fed.png" },
				{ level: "LV 2", name: "熔岩蛋糕 LV2", rarity: "★★☆☆☆", desc: "【升級型態】", reqCount: "累計送出 999 個", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v2/569b05cf-b2a1-46fa-81d5-788f7da953f3.png" },
				{ level: "LV 3", name: "熔岩蛋糕 LV3", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,499 個", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v3/71030cb8-457f-4b74-b9fd-22550a7083b8.png" },
				{ level: "LV 4", name: "熔岩蛋糕 LV4", rarity: "★★★☆☆", desc: "【升級型態】", reqCount: "累計送出 1,999 個", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v4/47ad5b70-2302-4f56-a92c-a657db0bc9db.png" },
				{ level: "LV 5", name: "熔岩蛋糕 LV5", rarity: "★★★★☆", desc: "【升級型態】", reqCount: "累計送出 2,499 個", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v5/4bf72717-82be-43b2-8ea0-dd4c633e1b2e.png" },
				{ level: "LV 6", name: "熔岩蛋糕 LV6", rarity: "★★★★★", desc: "【升級型態】", reqCount: "累計送出 3,000 個(MAX)", img: "https://cdn.17app.co/go-prod/gift/2512_tw_cake_a_v6/8d65f5c4-6d2e-4f62-8a01-5924124d9f03.png" }
            ]
        }
};
