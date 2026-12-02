/* Theme-specific navigation artwork; labels, destinations and notification nodes stay intact. */
const ThemeNavigation=(()=>{
 const marks={
 zoro:['三刀流','M4 27 25 6m-9 21L28 15M5 17l10 10M19 15l9 9M3 22l8 8M13 20 27 3'],
 luffy:['草帽','M3 22h26M7 21v-7c0-13 18-13 18 0v7M7 17h18'],
 nami:['橘子','M16 11c-15-6-17 18 0 18s15-24 0-18Zm0 0V4m0 3c6-8 13-3 9 1-3 2-6 1-9-1'],
 usopp:['彈弓','M7 3c0 10 4 12 9 15 5-3 9-5 9-15M16 18v12M7 5l9 5 9-5'],
 sanji:['料理','M5 3v10m4-10v10m4-10v10M5 10c0 8 8 8 8 0M9 16v14M25 3c-8 5-7 15 0 15V3m0 15v12'],
 chopper:['醫療帽','M4 13h24v12H4zM7 13V5h18v8M12 17l8 5m0-5-8 5'],
 robin:['花花果實','M16 12C5-5 2 14 12 16-6 26 14 33 16 20c9 18 20-2 4-4 17-10-4-22-4-4Zm-2 2h4v4h-4z'],
 franky:['機械星','M16 2l4 9 10 1-8 7 2 11-8-6-8 6 2-11-8-7 10-1z'],
 shanks:['靈魂樂章','M12 24V7l15-4v18M12 8l15-3M12 23c-8-4-12 5-5 6 4 0 5-3 5-6Zm15-3c-8-4-12 5-5 6 4 0 5-3 5-6Z'],
 jinbe:['海流','M3 10c6-9 10 9 16 0s10 0 10 0M3 19c6-9 10 9 16 0s10 0 10 0M3 27c6-9 10 9 16 0s10 0 10 0'],
 babymonster:['饒舌麥克風','M19 3c8 0 8 11 0 11s-8-11 0-11ZM16 13 4 27l3 3 14-16M14 5l9 6'],
 ruka:['街舞節拍','M3 24 11 4l4 13 8-13 6 20M5 28h22'],
 ahyeon:['搖滾火花','M17 2 4 18h10l-1 12L28 12H17zM3 4l3 3m21 19 3 3'],
 rami:['花影舞台','M16 12C5-5 2 14 12 16-6 26 14 33 16 20c9 18 20-2 4-4 17-10-4-22-4-4Z'],
 rora:['玫瑰唱片','M16 3a13 13 0 1 0 0 26 13 13 0 1 0 0-26Zm0 7a6 6 0 1 0 0 12 6 6 0 1 0 0-12Zm-3 4 6 2-6 2z'],
 chiquita:['熱帶音浪','M16 28V10M16 13C-2 12 5 0 16 10c6-15 21-6 0 3M3 23l3-6 4 6m13 0 3-6 4 6'],
 pharita:['天鵝','M4 21c0 12 22 11 22 0-11 5-17-5-13-12 4-8 10-5 7-1l-5 3m-2 4c-6-4-10 0-9 6'],
 'asa-silver':['琥珀寶石','M4 10 10 3h12l6 7-12 19zM4 10h24M10 3l6 26 6-26'],
 'ruka-graffiti':['月光唱片','M16 3a13 13 0 1 0 0 26 13 13 0 1 0 0-26Zm0 9a4 4 0 1 0 0 8 4 4 0 1 0 0-8M6 16a10 10 0 0 1 10-10'],
 'chiquita-sunset':['星冠','M4 10l6 5 6-11 6 11 6-5-3 17H7zM8 23h16'],
 gold:['閃電','M18 2 5 18h10l-1 12 13-18H17z'],
 aurora:['森林耳朵','M15 26C-2 23 2 5 3 3c9 4 12 13 12 23Zm2 0c17-3 13-21 12-23-9 4-12 13-12 23Z'],
 bulbasaur:['盛放花朵','M16 13C3-4 1 14 11 17c-14 5-1 18 5 5 6 13 19 0 5-5 10-3 8-21-5-4Zm-6 16h12M16 22v7'],
 squirtle:['水流護盾','M16 2 4 7v9c0 8 12 14 12 14s12-6 12-14V7zM16 8c-13 15 13 15 0 0Z'],
 dragonite:['龍翼','M15 28 3 8l11 4 2-9 2 9 11-4-12 20M9 19h14'],
 gengar:['月夜鬼影','M5 24 3 11l8 2 5-10 5 10 8-2-2 13-11 6zM9 19l4 2m10-2-4 2M12 25h8'],
 lucario:['波導','M16 3 4 16l12 13 12-13zM16 9l7 7-7 7-7-7zM1 7l4 4m26-4-4 4'],
 jigglypuff:['水手裏劍','M16 2l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM16 12l4 4-4 4-4-4z'],
 galaxy:['精神星環','M16 3a13 13 0 1 0 0 26 13 13 0 1 0 0-26ZM3 24 29 8M14 10l6 6-6 6'],
 lava:['烈焰龍','M16 2c1 9 9 9 6 16 9-6 10 13-6 13S0 14 10 13c-2 7 5 8 6-11Z']
 };
 // Props follow the tab order: home, rules, score, wish, collection.
 const propLabels = {
   conan: ["變聲領結與眼鏡", "偵探手帳", "追蹤手錶", "足球禮盒", "指紋卷宗"],
   haibara: ["灰原的研究員頭像", "試管紀錄板", "刻度燒瓶", "試管吊飾禮盒", "樣本收納箱"],
   ran: ["空手道道服", "道場守則牌", "空手道獎牌", "櫻花結禮物", "黑帶展示框"],
   akai: ["黑色針織帽", "調查筆記本", "觀測望遠鏡", "銀繩包裹", "探員裝備箱"],
   kogoro: ["小鬍子與領帶", "委託檔案夾", "賽馬獎盃", "公事包禮盒", "偵探皮革卷宗"],
   amuro: ["波洛咖啡杯", "點單手冊", "咖啡秤", "咖啡豆禮盒", "拿鐵食譜"],
   kid: ["白禮帽與單片眼鏡", "月牙預告函", "銀色懷錶", "藍寶石禮盒", "寶石展示匣"],
   heiji: ["平次的棒球帽", "大阪偵探手帳", "劍道獎座", "章魚燒風呂敷", "大阪橋梁案簿"],
   chihaya: ["白色警用安全帽", "交通勤務紀錄板", "機車儀表", "輪胎吊飾禮盒", "騎士裝備包"],
   vermouth: ["化裝舞會面具", "後台通行手冊", "劇院金星獎座", "香水禮盒", "易容化妝盤"],
   pompompurin: ["貝雷帽布丁狗", "焦糖食譜", "布丁獎盃", "貝雷帽禮盒", "布丁貼紙相簿"],
   cinnamoroll: ["大耳狗喜拿", "雲朵清單", "雲朵獎章", "雲結禮盒", "肉桂捲相簿"],
   pochacco: ["垂耳帕恰狗", "運動訓練板", "足球獎盃", "足球禮盒", "運動員卡冊"],
   kuromi: ["黑頭巾酷洛米", "骷髏鎖日記", "紫星獎盃", "粉黑緞帶禮盒", "蝙蝠貼紙冊"],
   hellokitty: ["紅蝴蝶結凱蒂貓", "蘋果食譜", "蘋果獎章", "紅蝴蝶結禮物", "蘋果點點相簿"],
   pekkle: ["貝克鴨", "踢踏舞練習清單", "舞鞋獎盃", "橘緞帶禮盒", "鴨掌舞步冊"],
   mymelody: ["粉紅頭巾美樂蒂", "花園筆記", "花朵獎章", "野莓禮籃", "壓花圖冊"],
   tuxedosam: ["水手帽山姆企鵝", "領結禮儀書", "帆船獎章", "水手帽禮盒", "領結收藏匣"],
   hangyodon: ["人魚漢頓", "貝殼劇本", "珊瑚貝殼獎盃", "小章魚禮物", "海底紀念盒"],
   littletwinstars: ["雙星仙子", "月牙星圖", "流星獎章", "雙色星星禮物", "星空收藏冊"]
 };

 const pageKeys = ['rules', 'score', 'wish', 'dex'];
 const pageTitles = {
   conan: ['少年偵探守則','案件成績簿','米花町許願池','偵探證物圖鑑'],
   haibara: ['研究室規矩','實驗成績紀錄','研究員的許願瓶','樣本收藏圖鑑'],
   ran: ['道場規矩','空手道成績簿','道場許願箋','黑帶成就圖鑑'],
   akai: ['探員行動守則','觀測成績表','港區許願清單','裝備收藏圖鑑'],
   kogoro: ['事務所規矩','委託成績簿','名偵探許願箱','結案收藏圖鑑'],
   amuro: ['波洛值班守則','咖啡師成績單','波洛許願單','咖啡食譜圖鑑'],
   kid: ['月下魔術守則','魔術演出成績','月光寶石許願盒','寶石收藏圖鑑'],
   heiji: ['大阪偵探守則','推理成績簿','道頓堀許願池','大阪案件圖鑑'],
   chihaya: ['海岸巡邏守則','騎士成績表','海風許願站','巡邏徽章圖鑑'],
   vermouth: ['後台規矩','劇院演出成績','銀幕許願盒','舞台道具圖鑑'],
   pompompurin: ['布丁廚房守則','甜點師成績簿','焦糖許願罐','布丁食譜圖鑑'],
   cinnamoroll: ['雲朵咖啡守則','雲端成績單','彩虹許願池','雲朵點心圖鑑'],
   pochacco: ['運動場規矩','跑道成績表','終點許願站','運動收藏圖鑑'],
   kuromi: ['魔法書房守則','紫夜魔法成績','酷洛米許願盒','魔法收藏圖鑑'],
   hellokitty: ['烘焙屋規矩','蘋果派成績單','紅蝴蝶結許願盒','蘋果食譜圖鑑'],
   pekkle: ['舞台排練守則','踢踏舞成績單','河畔許願池','踢踏舞步圖鑑'],
   mymelody: ['野莓花園守則','園丁成績簿','林間許願籃','森林壓花圖鑑'],
   tuxedosam: ['領結工坊守則','紳士成績簿','海風許願盒','領結收藏圖鑑'],
   hangyodon: ['海底劇場守則','珊瑚舞台成績','貝殼許願池','海底紀念圖鑑'],
   littletwinstars: ['觀星守則','星河成績冊','流星許願池','雙星觀測圖鑑']
 };

 function propPath(theme, destination) {
   if (propLabels[theme.id]) return 'images/redesign/family-navigation/' + theme.id + '-' + destination + '.webp';
   if (theme.series === 'stage') return 'images/redesign/kpop-navigation/' + theme.memberId + '-' + destination + '.webp';
   return 'images/redesign/navigation-v2/' + theme.id + '-' + destination + '.webp';
 }

 function propImage(src, className) {
   const image = document.createElement('img');
   image.src = src;
   image.alt = '';
   image.className = className;
   image.width = image.height = 48;
   return image;
 }

 function refresh() {
   const nav = document.querySelector('.kid-tabbar');
   if (!nav) return;
   const theme = Object.values(STUDENT_THEMES).find(t => document.body.classList.contains(t.bodyClass));
   const hasProps = Boolean(theme && (marks[theme.id] || propLabels[theme.id]));
   const key = theme?.id || 'default';
   nav.dataset.world = theme?.id || '';
   nav.dataset.series = theme?.series || '';
   nav.dataset.props = String(hasProps);
   for (const tab of nav.querySelectorAll('.kid-tab')) {
     const icon = tab.querySelector('.kid-tab-icon');
     if (icon.dataset.navTheme === key) continue;
     const dot = icon.querySelector('.kid-tab-dot');
     if (hasProps) {
       const style = theme.series === 'stage' ? 'nav-prop kpop-prop' : 'nav-prop';
       icon.replaceChildren(propImage(propPath(theme, tab.dataset.tab), style));
     } else {
       icon.innerHTML = JDesign.icon(tab.dataset.tab);
     }
     if (dot) icon.append(dot);
     icon.dataset.navTheme = key;
     icon.dataset.drawn = '1';
   }
   for (const header of document.querySelectorAll('[data-page-prop]')) {
     if (header.dataset.navTheme === key) continue;
     const title = header.nextElementSibling;
     if (!title.dataset.defaultTitle) title.dataset.defaultTitle = title.textContent;
     if (theme && propLabels[theme.id]) {
       header.replaceChildren(propImage(propPath(theme, header.dataset.pageProp), 'kid-page-art'));
       title.textContent = pageTitles[theme.id][pageKeys.indexOf(header.dataset.pageProp)];
     } else {
       header.textContent = header.dataset.defaultIcon;
       title.textContent = title.dataset.defaultTitle;
     }
     header.dataset.navTheme = key;
   }
 }
 document.addEventListener('DOMContentLoaded', () => {
   if (!document.querySelector('.kid-tabbar')) return;
   refresh();
   new MutationObserver(refresh).observe(document.body, {attributes:true, attributeFilter:['class']});
 });
 return {marks, propLabels, pageTitles, propPath, refresh};
})();
