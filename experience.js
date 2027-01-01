(()=>{
"use strict";
const modal=document.getElementById('venueDialog');
const root=modal.querySelector('#stageHost').attachShadow({mode:'open'});
root.innerHTML="<style>*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n.studio{--ink:#193f38;--soft:#7f7668;--gold:#a76b31;--pad:clamp(18px,3.2vw,56px);--s:calc(env(safe-area-inset-top,0px) + 28px);--b:calc(env(safe-area-inset-bottom,0px) + 30px);--edge:1px solid #fff9;--shadow:0 2px 4px #3e2c1607,0 8px 32px #3328140e,inset 0 0 0 1px #665d460d}\n.studio{margin:0;overflow:hidden;overscroll-behavior:none;background:#f4f0e8;color:var(--ink);font:500 14px/1.65 \"IBM Plex Sans Arabic\",\"StudioArabic\",Tahoma,sans-serif;user-select:none;-webkit-user-select:none;height:100%;width:100%;touch-action:none}\n.studio{position:fixed;inset:0;height:100dvh}\n[hidden]{display:none!important}\nbutton,a{font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;border:0;text-decoration:none;background:none;cursor:pointer;touch-action:manipulation;border-radius:40px;margin:0;padding:0;transition:background .2s,color .18s,transform .18s;outline-offset:3px}\nbutton:focus-visible,a:focus-visible{outline:2px solid #d6913d}\nbutton:active,a:active{transform:scale(.96)}\nbutton:disabled{opacity:.42}\nsvg{display:block;width:21px;height:21px;flex:none}\ni{display:inline-flex;align-items:center;justify-content:center;font-style:normal;flex-shrink:0}\n#scene,#soft,#stage,#vignette,#pins,#shadow,#loading{position:absolute;inset:0;height:100%;width:100%}\n#scene{isolation:isolate;overflow:hidden}\n#soft,#loading{background:radial-gradient(ellipse at 55% 38%,#fffdf6 0,#f6f2ea 62%,#eae3d6 115%)}\n#soft:before{content:'';position:absolute;inset:0;background-image:radial-gradient(#8160392a .75px,transparent .95px);background-size:22px 22px;mask-image:radial-gradient(ellipse at center,black,#0007 55%,transparent 86%)}\n#shadow{pointer-events:none;filter:blur(15px);transform:translate(-6px,14px)}\n#shadow:after{content:'';position:absolute;inset:0;clip-path:var(--shape);background:#54300954}\n#stage{display:block;touch-action:none;cursor:grab;outline:0}\n#stage:active{cursor:grabbing}\n#pins,#vignette{pointer-events:none}\n#vignette{background:linear-gradient(#170e0896,transparent 22%,transparent 68%,#2012077d);opacity:0;transition:.38s}\n.studio.inside #vignette{opacity:1}\n.pin{position:absolute;left:0;top:0;pointer-events:auto;background:#fffcf3f5;color:#26473f;font-size:12px;font-weight:670;padding:5px 13px;gap:6px;box-shadow:0 2px 8px #291b1030,0 7px 22px #3f260f1c;transform:translate(-50%,calc(-100% - 23px));transition:background .2s;line-height:1.75;border:1px solid #fff9}\n.pin i svg{height:15px;width:15px}\n.pin:after,.pin:before{content:'';position:absolute;pointer-events:none;left:50%}\n.pin:before{top:100%;height:22px;width:1px;background:linear-gradient(#fdf7ed,#fff);box-shadow:0 1px 3px #332a20aa}\n.pin:after{top:calc(100% + 18px);margin-left:-5px;width:7px;height:7px;border-radius:50%;border:2px solid #fff;background:#c69053;box-shadow:0 1px 3px #503619aa}\n.pin.pick{color:white;background:#174c42f5;border-color:#ffffff70}\n.pin:active{transform:translate(-50%,calc(-100% - 23px))}\n#pins .measurement{position:absolute;transform:translate(-50%,-50%);background:#fdfbf6ea;padding:4px 12px;border-radius:28px;font-weight:650;font-size:12px;line-height:1.65;box-shadow:var(--shadow);white-space:nowrap}\n.surface{background:#fffcf6eb;border:var(--edge);box-shadow:var(--shadow);backdrop-filter:blur(17px);-webkit-backdrop-filter:blur(17px)}\nheader{pointer-events:none;position:absolute;inset:var(--s) var(--pad) auto;display:flex;align-items:center;justify-content:space-between}\nheader>*{pointer-events:auto}\n.brand,.actions,#modes,#dock,#places,.access,.panelHead,#seatNav,.sheetTitle{display:flex;align-items:center}\n.brand{gap:13px}.brand .logo{width:46px;height:50px;color:var(--gold)}\n.eyebrow{display:flex;align-items:center;gap:7px;color:#79694f;font-size:12px;font-weight:600}\n.eyebrow i{width:3px;height:3px;background:#b08a54;border-radius:50%}\nh1,h2,p{margin:0}h1{line-height:1.45;font-weight:760;font-size:clamp(23px,2vw,32px)}\n.inside .brand,.inside .eyebrow,.inside .logo{color:#fff8ec;text-shadow:0 1px 12px #2313009e}\n#modes,#places{padding:5px;border-radius:40px;gap:2px}\n#modes{position:absolute;left:50%;transform:translateX(-50%)}\n#modes button,#places button{height:39px;min-width:94px;padding:0 16px;color:#625e53;font-weight:610;font-size:13.5px}\n#modes svg,#places svg{width:19px;height:19px}\n#modes button[aria-pressed=true],.primary{background:#17493f;color:#fffdf7;box-shadow:0 3px 12px #0e322329}\n#places button[aria-pressed=true]{background:#e3ede5;color:#16473b;font-weight:730}\n.actions{gap:10px;direction:ltr}\n.book{height:45px;padding:0 17px;direction:rtl;font-size:13px;font-weight:640}\n.round{width:45px;height:45px;border-radius:50%;flex:none}\n#lighting{position:absolute;top:calc(var(--s) + 90px);left:var(--pad);padding:13px;width:173px;border-radius:23px;z-index:3}\n.panelHead{font-size:14px;gap:8px;padding:5px 8px 12px}\n.panelHead i{color:#bc8447}\n#lighting>button{justify-content:flex-start;gap:9px;font-size:12.5px;width:100%;border-radius:12px;padding:8px 10px;min-height:39px;color:#504c41}\nbutton[data-light] em{border-radius:50%;width:16px;height:16px;background:linear-gradient(130deg,#fffefa,#ecdabe);box-shadow:inset 0 0 0 1px #32210a1c}\nbutton[data-light=\"1\"] em{background:linear-gradient(130deg,#ffe6a6,#c97932)}\nbutton[data-light=\"2\"] em{background:linear-gradient(130deg,#796d90,#1c1b29)}\n#lighting button[data-light][aria-pressed=true]{background:#e8eee6;color:#193f38;font-weight:720}\nbutton[data-light] i{display:none;margin-right:auto}\nbutton[data-light][aria-pressed=true] i{display:flex}\nbutton[data-light] svg{width:16px;height:16px}\n.line{height:1px;background:#977d4b2b;margin:8px 6px}\n#lighting #door{gap:6px;padding:5px 6px}\n#door svg{width:17px}#door u{width:29px;height:17px;border-radius:17px;background:#d0c9bc;margin-right:auto;position:relative}\n#door u:before{content:'';position:absolute;width:13px;height:13px;background:white;top:2px;left:2px;border-radius:50%;transition:.24s}\n#door[aria-pressed=true] u{background:#1a594a}\n#door[aria-pressed=true] u:before{left:14px}\n#lightTrigger,#lightClose{display:none}\n.access{position:absolute;bottom:var(--b);left:var(--pad);gap:9px;min-height:58px}\n#zoom{position:absolute;bottom:var(--b);right:var(--pad);border-radius:34px;padding:4px;display:grid}\n#zoom button{width:39px;height:40px}\n#zoom button+button{box-shadow:0 -1px 0 -0.25px #c2b5a944}\n#zoom svg{width:19px}\n#dock,#seatNav,#tips,#navWalk,#toast{position:absolute;left:50%;transform:translateX(-50%)}\n#dock{bottom:var(--b);gap:12px;z-index:1}\n#dock #places button{height:44px;min-width:108px;font-size:14px}\n.primary{height:55px;gap:10px;padding:0 25px;font-weight:680;box-shadow:0 6px 22px #1a423229}\n#tips{bottom:calc(var(--b) + 70px);pointer-events:none;font-size:12px;color:#746852;text-align:center;width:max-content;max-width:82%;transition:opacity .28s}\n.inside #tips{background:#16100a87;color:white;padding:4px 12px;border-radius:30px;backdrop-filter:blur(8px)}\n#map,#navWalk{position:absolute;top:calc(var(--s) + 82px)}\n#map{right:var(--pad);width:128px;height:128px;overflow:hidden;padding:2px;border-radius:50%}\n#mapview{width:100%;height:100%;border-radius:50%}\n.compact{font-size:13px;padding:9px 16px}\n.compact svg{width:17px}\n#seatNav{bottom:calc(var(--b) + 76px);border-radius:40px;padding:4px;gap:4px}\n#seatNav button{height:36px;min-width:38px;font-size:12px}\n#seatNav svg{width:17px}#chooseSeat{padding:0 8px}\n.inside #labels,.inside #zoom{display:none}\n#joy{position:absolute;right:var(--pad);bottom:var(--b);width:118px;height:118px;border:1px solid #fff8;border-radius:50%;background:radial-gradient(#20160c27,#24160747);touch-action:none;cursor:move}\n#joy div{position:absolute;inset:12px;border-radius:50%;border:2px dotted #fff6}\n#joy i{position:absolute;left:50%;top:50%;width:44px;height:44px;border:1px solid #fff9;background:#fffcf0ce;box-shadow:0 3px 12px #1105023b;border-radius:50%;margin:-22px}\n#toast{z-index:7;background:#173f37;color:white;font-size:13px;border-radius:30px;padding:10px 19px;top:calc(50% - 26px);text-align:center;max-width:90vw;width:max-content;pointer-events:none}\ndialog{inset:auto 0 50%;transform:translateY(50%);border:0;border-radius:28px;background:#fcfaf5;color:var(--ink);box-shadow:0 24px 100px #24180744;width:min(436px,94vw);padding:22px 24px 25px;max-height:89dvh;overflow:auto;margin:auto;touch-action:pan-y}\ndialog::backdrop{background:#18191366;backdrop-filter:blur(5px)}\n.sheetTitle{justify-content:space-between;margin-bottom:15px}\nh2{font-weight:720;font-size:20px}\n.sheetTitle button,#lightClose{background:#ece9df;width:32px;height:32px}\n#content p{color:#756e5e;font-size:13px;margin:6px 0 16px;line-height:1.95}\n#content .option{padding:12px;border-radius:14px;justify-content:flex-start;gap:12px;width:100%;text-align:right;font-size:14px;min-height:49px}\n.option i:last-child{margin-right:auto}.option i svg{width:20px}\n.option[aria-pressed=true]{background:#e3ede5}\n#content .option+.option{border-top:1px solid #73613e14}\n#content .primary{width:100%;height:46px;margin-top:17px}\n.seatgrid{display:grid;gap:6px;grid-template-columns:repeat(7,1fr);direction:ltr}\n.seatgrid button{border:1px solid #cebea9;background:#f5efe6;color:#544333;min-height:35px;border-radius:8px 8px 13px 13px;font-size:13px;box-shadow:0 2px 0 #978b793f;font-weight:680;min-width:0}\n.seatgrid button.on{background:#185345;color:#fff}\n.seatgrid b{grid-column:1/-1;font-size:12px;direction:rtl;text-align:right;margin-top:3px}\n.seatgrid.maj{grid-template-columns:repeat(5,1fr)}\n.platform{margin:0 auto 8px;padding:6px;width:80%;text-align:center;color:#86643e;background:#e9dec7;border-radius:6px 6px 20px 20px;font-size:13px}\n#loading{z-index:10;display:grid;place-items:center;text-align:center;transition:opacity .34s}\n#loading.out{opacity:0;pointer-events:none}\n#loading .logo{width:64px;height:68px;margin:0 auto 20px;color:#ac773e}\n#loading h2{font-size:25px}\n#loading p{font-size:13px;color:#776a5d;padding:4px 0 11px}\nprogress{appearance:none;height:4px;width:196px;border-radius:10px;background:#e7decd;overflow:hidden;border:0;accent-color:#1c5347}\nprogress::-webkit-progress-bar{background:#e7decd}\nprogress::-webkit-progress-value{background:var(--ink);transition:.4s}\n#retry{margin:auto}\n@media(hover:hover){\nbutton:hover,a:hover{background-color:#e9e9df}.primary:hover,.pin:hover,.pin.pick:hover{background-color:#286558;color:#fff}\n}\n@media(max-width:1020px),(max-height:630px){\n #lighting{display:none;top:auto;bottom:calc(var(--b) + 134px);left:var(--pad);width:195px}\n #lighting.open{display:block}\n #lightTrigger,#lightClose{display:flex}\n #lightClose{margin-right:auto}\n .panelHead{padding:0 5px 8px}\n .book{width:45px;height:45px;padding:0}\n .book span{display:none}\n .access{bottom:calc(var(--b) + 76px);min-height:auto;flex-direction:column-reverse}\n #zoom{bottom:calc(var(--b) + 76px)}\n #joy{bottom:calc(var(--b) + 76px)}\n .inside .access{bottom:calc(var(--b) + 76px)}\n #tips{bottom:calc(var(--b) + 72px)}\n #seatNav{bottom:calc(var(--b) + 74px)}\n}\n@media(max-width:790px){\n .studio{--s:calc(env(safe-area-inset-top,0px) + 17px);--b:calc(env(safe-area-inset-bottom,0px) + 16px);--pad:16px}\n .brand{gap:8px}.brand .logo{width:37px;height:41px}\n .eyebrow{font-size:10.5px}h1{font-size:22px}\n .actions{gap:8px}.book,.round{width:41px;height:41px}\n #modes{top:calc(100% + 16px);width:max-content}\n #modes button,#places button,#dock #places button{min-width:0;height:38px;padding:0 14px;font-size:12.5px;gap:6px}\n #modes button{min-width:84px}\n #places,#modes{padding:4px}\n #dock{gap:7px}\n .primary{font-size:13px;height:48px;padding:0 16px;gap:7px}\n .primary svg,#dock svg{width:18px;height:18px}\n #tips{font-size:11px;bottom:calc(var(--b) + 68px);max-width:calc(100% - 112px)}\n #map{top:calc(var(--s) + 127px);width:92px;height:92px}\n #navWalk{top:calc(var(--s) + 128px);left:var(--pad);transform:none}\n .access{gap:6px;bottom:calc(var(--b) + 64px)}\n #zoom{bottom:calc(var(--b) + 64px);padding:2px}\n #joy{width:94px;height:94px;bottom:calc(var(--b) + 105px)}\n #pins .pin{font-size:10.5px;padding:4px 9px;gap:4px}\n #pins .pin svg{width:13px;height:13px}\n #seatNav{bottom:calc(var(--b) + 65px)}\n #lighting{bottom:calc(var(--b) + 114px)}\n #content p{font-size:12px}\n dialog{padding:19px 18px 22px}\n}\n@media(max-width:380px){\n .primary,#dock #places button{padding:0 10px;font-size:12px}\n #modes button{min-width:78px}\n #seatNav button{font-size:11px;min-width:28px;gap:4px}\n}\n@media(max-height:585px) and (orientation:landscape){\n .studio{--s:10px;--b:10px;--pad:max(20px,env(safe-area-inset-left),env(safe-area-inset-right))}\n .brand .logo{height:34px;width:30px}.brand{gap:5px}\n .eyebrow{font-size:9px}h1{font-size:17px}\n #modes{top:0;padding:3px}#modes button,#dock #places button{min-width:auto;height:32px;font-size:11px;padding:0 10px;gap:4px}\n #modes svg,#dock svg{width:16px;height:16px}\n .primary,.round,.book{height:38px;font-size:12px}\n .round,.book{width:38px}\n #places{padding:3px}\n #tips{display:none}\n #map{top:61px;width:74px;height:74px}#navWalk{top:61px;left:50%;transform:translateX(-50%)}\n #joy{width:84px;height:84px;bottom:var(--b)}\n .access{bottom:var(--b)}#zoom{bottom:var(--b)}\n #seatNav{bottom:calc(var(--b) + 48px)}\n #lighting{top:8px;bottom:auto;left:calc(var(--pad) + 44px);max-height:95vh;overflow:auto}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n#through{margin-top:8px;min-height:38px;font-size:13px;padding:7px 14px;border-radius:30px;margin-inline:auto}\n#through i svg{width:17px;height:17px}\n\n.studio{--ink:#17130f;--gold:#a96a04;--soft:#625745;background:#fffdf6}\n#soft,#loading{background:radial-gradient(ellipse at 50% 43%,#fffefb,#fbf7ed 73%,#f4eee1)}\n#name{font-size:clamp(20px,2vw,29px)}\n#dimensions{font-size:14px;line-height:1.7;gap:7px;font-weight:640;border-radius:0;color:#644d2e}\n#dimensions:hover{background:none;text-decoration:underline}\n.inside #dimensions{color:#fff;text-shadow:0 1px 6px #000}\n#dimensions svg{width:17px;height:17px}\n#exit,#modes button[aria-pressed=true],.pin.pick,.seatgrid button.on,.primary{color:#ffbe0b;background:#17130f}\n#exit:hover,#places button[aria-pressed=true],.pin:hover,.pin.pick:hover,.primary:hover,#door[aria-pressed=true] u,#lighting button[data-light][aria-pressed=true]{background:#f5b301;color:#17130f}\n#exit:hover,#leaveLoad{color:#17130f}\n#leaveLoad{margin:14px auto;text-decoration:underline}\n#loadCard{padding:26px}\n#tips{font-size:14px;color:#644d2e}\n.studio.inside #tips{color:white}\n.pin,#pins .measurement,#content p{color:#261c11;font-size:14px}\n.pin.pick{color:#fff}\n.pin:after{background:#ffb500}\n#lighting button,.platform{font-size:14px}\n#content b{font-weight:700}\n#more{color:#17130f}\n.seatgrid.maj{grid-template-columns:repeat(5,1fr)}\n.seatgrid button{font-size:14px}\n#mapview{width:100%}\n#progress{accent-color:#f5b301}\n#progress::-webkit-progress-value{background:#f5b301}\n#sheet{color:#17130f}\n#seats{background:#f5b301;color:#17130f}\n#seats:hover{background:#17130f;color:#ffbe0b}\n@media(max-width:790px){\n#tips{font-size:12px}#dimensions{font-size:12px}#dimensions svg{width:14px;height:14px}\n#pins .measurement{font-size:12px}#modes{top:calc(100% + 7px)}.pin{font-size:12px}\n}\n@media(max-height:585px) and (orientation:landscape){\n#name{font-size:16px}#dimensions{font-size:11px}#dimensions svg{display:none}#modes{top:0}\n}\n@media(max-height:585px) and (max-width:665px) and (orientation:landscape){\n#name{font-size:14px}#modes button{font-size:11px;padding:0 8px}#modes button svg{display:none}\n}\n\n.dotSeat{position:absolute;transform:translate(-50%,-50%);background:#ffbd09;width:14px;height:14px;box-shadow:0 0 0 1.8px #271d13,inset 0 0 0 1.4px #fff6d9;pointer-events:auto}\n.dotSeat:hover,.dotSeat:focus-visible{background:#17130f;transform:translate(-50%,-50%) scale(1.35)}\n@media(max-width:760px){.dotSeat{width:8px;height:8px;box-shadow:0 0 0 1px #17130f}}\n</style><div class=\"studio\" dir=\"rtl\" data-mode=\"model\"><main id=\"scene\" aria-label=\"عرض نماذجنا التفاعلية\">\n<div id=\"soft\"></div><div id=\"shadow\"></div>\n<canvas id=\"stage\" aria-label=\"مجسّم تفاعلي، اسحب لتغيير زاوية النظر\"></canvas>\n<div id=\"vignette\"></div><div id=\"pins\"></div>\n</main>\n<header>\n<div class=\"brand\">\n\n<div><h1 id=\"name\">المسرح</h1><button id=\"dimensions\" title=\"تفاصيل النموذج\"></button></div>\n</div>\n<nav class=\"surface\" id=\"modes\" aria-label=\"طريقة العرض\">\n<button data-view=\"model\" aria-pressed=\"true\"><i data-i=\"cube\"></i>مجسّم</button>\n<button data-view=\"plan\"><i data-i=\"plan\"></i>مخطط</button>\n<button data-view=\"walk\"><i data-i=\"walk\"></i>تجوّل</button>\n</nav>\n<div class=\"actions\">\n<button class=\"surface round\" id=\"exit\" aria-label=\"إغلاق الجولة\"><i data-i=\"close\"></i></button>\n<button class=\"round surface\" id=\"more\" aria-label=\"خيارات الجولة\"><i data-i=\"more\"></i></button>\n</div>\n</header>\n<button id=\"map\" class=\"surface\" aria-label=\"افتح مخطط القاعة\" hidden><canvas id=\"mapview\" width=\"264\" height=\"264\"></canvas></button>\n<div id=\"navWalk\" hidden><button class=\"surface compact\" id=\"landmarks\"><i data-i=\"pin\"></i><span id=\"where\"></span><i data-i=\"down\"></i></button><button class=\"primary\" id=\"through\" hidden><i data-i=\"door\"></i><span id=\"throughText\"></span></button></div>\n<section id=\"lighting\" class=\"surface\" aria-label=\"إعدادات القاعة\">\n<div class=\"panelHead\"><i data-i=\"sun\"></i><b>الإضاءة</b><button id=\"lightClose\" class=\"round\" aria-label=\"إغلاق\"><i data-i=\"close\"></i></button></div>\n<button data-light=\"0\" aria-pressed=\"true\"><em></em>طبيعية<i data-i=\"check\"></i></button>\n<button data-light=\"1\"><em></em>دافئة<i data-i=\"check\"></i></button>\n<button data-light=\"2\"><em></em><span id=\"showText\">عرض مسرحي</span><i data-i=\"check\"></i></button>\n<div class=\"line\"></div><button id=\"door\" aria-pressed=\"false\"><i data-i=\"door\"></i><span>باب المجلس</span><u></u></button>\n</section>\n<div class=\"access\">\n<button class=\"surface round\" id=\"lightTrigger\" aria-label=\"الإضاءة وباب المجلس\" aria-expanded=\"false\"><i data-i=\"sun\"></i></button>\n<button class=\"surface round\" id=\"labels\" aria-pressed=\"true\" aria-label=\"إظهار أو إخفاء أسماء المواقع\"><i data-i=\"tag\"></i></button>\n<button class=\"surface round\" id=\"info\" aria-label=\"تفاصيل القاعة\"><i data-i=\"info\"></i></button>\n</div>\n<div id=\"zoom\" class=\"surface\">\n<button id=\"plus\" aria-label=\"تقريب\"><i data-i=\"plus\"></i></button>\n<button id=\"minus\" aria-label=\"إبعاد\"><i data-i=\"minus\"></i></button>\n<button id=\"reset\" aria-label=\"إعادة ضبط الكاميرا\"><i data-i=\"home\"></i></button>\n</div>\n<div id=\"joy\" hidden><div></div><i></i></div>\n<div id=\"tips\" aria-live=\"polite\"></div>\n<footer id=\"dock\">\n<div class=\"surface\" id=\"places\" role=\"group\" aria-label=\"اختيار القاعة\">\n<button data-place=\"0\" aria-pressed=\"true\"><i data-i=\"theatre\"></i>المسرح</button>\n<button data-place=\"1\"><i data-i=\"sofa\"></i>المجلس</button>\n</div>\n<button class=\"primary\" id=\"seats\"><i data-i=\"seat\"></i><span id=\"seatText\">جرّب مقعدًا</span></button>\n</footer>\n<div id=\"seatNav\" class=\"surface\" hidden>\n<button id=\"prevSeat\" aria-label=\"المقعد السابق\"><i data-i=\"right\"></i></button>\n<button id=\"chooseSeat\"><b id=\"seatNumber\"></b><i data-i=\"down\"></i></button>\n<button id=\"nextSeat\" aria-label=\"المقعد التالي\"><i data-i=\"left\"></i></button>\n</div>\n<dialog id=\"sheet\" aria-labelledby=\"heading\"><div class=\"sheetTitle\"><h2 id=\"heading\"></h2><button class=\"round\" id=\"close\" aria-label=\"إغلاق\"><i data-i=\"close\"></i></button></div><div id=\"content\"></div></dialog>\n<div id=\"toast\" role=\"status\" hidden></div>\n<div id=\"loading\">\n <div id=\"loadCard\"><h2>S3D Studio</h2><p id=\"loadMessage\">نحمّل المجسّم التفاعلي</p><progress id=\"progress\" max=\"100\" value=\"5\"></progress><button id=\"retry\" hidden class=\"primary\">حاول مجددًا</button><button id=\"leaveLoad\">العودة للصور</button></div>\n</div>\n</div>";
const shell=root.querySelector('.studio');
/* Usable spans between each set of armrests, measured in the 3D mesh.
   The model stores dimensions in metres and excludes the two speaker chairs. */
const modelLayouts = [
 {width:15.2,length:19.12,counts:[7,7,7,7],slug:"theatre",name:"المسرح"},
 {width:10.8,length:15.3,slug:"majlis",name:"المجلس",spans:[
 [[71.94,74.06],[74.29,76.36],[76.59,78.65],[78.88,80.95],[81.18,83.30]],
 [[260.66,262.95],[263.18,265.42],[265.65,267.94]],
 [[73.81,75.56],[75.79,77.48],[77.71,79.40],[79.63,81.32],[81.55,83.30]]]}
];
modelLayouts[1].counts=modelLayouts[1].spans.map(row=>row.reduce((n,[a,b])=>n+Math.floor((b-a)/.65),0));
for(const layout of modelLayouts){
 layout.count=layout.counts.reduce((a,b)=>a+b,0);
 layout.area=Math.round(layout.width*layout.length);
 layout.dims=layout.width+' × '+layout.length;

}
const GEO={"pages":[0,0,0,0,0,0,0,0,0.21216309070587158,0.0027868151664733887,0.09715820103883743,0.3420290946960449,0.8000537157058716,0.0027868151664733887,0.09715820103883743,0.3420290946960449,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.5383349657058716,0.7373758554458618,0.10204101353883743,0.13911814987659454,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.7492724657058716,0.824704647064209,0.06200195476412773,0.03552225977182388,0.4563037157058716,0.4308690130710602,0.06200195476412773,0.03552225977182388,0.4563037157058716,0.47196489572525024,0.06200195476412773,0.03552225977182388,0.4563037157058716,0.5130608081817627,0.06200195476412773,0.03552225977182388,0.4563037157058716,0.5541566610336304,0.06200195476412773,0.03552225977182388,0.9231005907058716,0.2185402363538742,0.06200195476412773,0.03552225977182388,0.9231005907058716,0.25963613390922546,0.06200195476412773,0.03552225977182388,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.8234912157058716,0.966827929019928,0.05125976726412773,0.030385274440050125,0.8820849657058716,0.966827929019928,0.05125976726412773,0.030385274440050125,0.9231005907058716,0.3007320165634155,0.03661132976412773,0.03894691914319992,0.5090380907058716,0.699704647064209,0.17040039598941803,0.03166951984167099,0.3156787157058716,0.1723073571920395,0.17040039598941803,0.028672944754362106,0.6984912157058716,0.30415669083595276,0.09325195103883743,0.028672944754362106,0.5383349657058716,0.8829237818717957,0.09325195103883743,0.028672944754362106,0.003178711049258709,0.858951210975647,0.45848631858825684,0.0817551389336586,0.3254443407058716,0.7390881776809692,0.08739257603883743,0.10315924882888794,0.003178711049258709,0.9462799429893494,0.23387695848941803,0.04750856012105942,0.6984912157058716,0.47196489572525024,0.27879881858825684,0.13312500715255737,0.8234912157058716,0.910321056842804,0.08836913853883743,0.0505051352083683,0.9445849657058716,0.7390881776809692,0.04833007976412773,0.055214039981365204,0.4836474657058716,0.9514169692993164,0.18553711473941803,0.03980308398604393,0.4680224657058716,0.24936215579509735,0.05809570476412773,0.050933219492435455,0.3254443407058716,0.699704647064209,0.17674805223941803,0.03338184952735901,0.6984912157058716,0.6106635332107544,0.27489256858825684,0.12285102903842926,0.6770068407058716,0.8709375262260437,0.14012695848941803,0.12327910959720612,0.21216309070587158,0.3503895401954651,0.31590819358825684,0.07490582019090652,0.4680224657058716,0.7390881776809692,0.06395507603883743,0.20632705092430115,0.3254443407058716,0.0027868151664733887,0.46825194358825684,0.1630907505750656,0.7492724657058716,0.7390881776809692,0.09129882603883743,0.08004280924797058,0.8469287157058716,0.7390881776809692,0.09129882603883743,0.08004280924797058,0.8234912157058716,0.824704647064209,0.09129882603883743,0.08004280924797058,0.5344287157058716,0.1723073571920395,0.15770508348941803,0.24613869190216064,0.003178711049258709,0.0027868151664733887,0.16942383348941803,0.42422088980674744,0.6984912157058716,0.3503895401954651,0.28075194358825684,0.11600171029567719,0.24341309070587158,0.9514169692993164,0.23387695848941803,0.0457962341606617,0.3156787157058716,0.20655393600463867,0.14598633348941803,0.12285102903842926,0.9231005907058716,0.0027868151664733887,0.06883788853883743,0.20932362973690033,0.6984912157058716,0.1723073571920395,0.09422851353883743,0.1262756884098053,0.6477099657058716,0.7390881776809692,0.09422851353883743,0.1262756884098053,0.3254443407058716,0.6226498484611511,0.18504883348941803,0.07062499970197678,0.4934130907058716,0.1723073571920395,0.03172851726412773,0.07019691914319992,0.3254443407058716,0.4308690130710602,0.12401366978883743,0.18620719015598297,0.4191943407058716,0.7390881776809692,0.03563476726412773,0.03552225977182388,0.4191943407058716,0.7801840901374817,0.03661132976412773,0.03552225977182388,0.4680224657058716,0.3058690130710602,0.04540039226412773,0.03552225977182388,0.003178711049258709,0.4325813353061676,0.15184570848941803,0.4199400544166565,0.16138184070587158,0.4325813353061676,0.15770508348941803,0.4199400544166565,0.17895996570587158,0.0027868151664733887,0.025869140401482582,0.38997432589530945,0.9035693407058716,0.0027868151664733887,0.013173827901482582,0.31805649399757385,0.5344287157058716,0.4240196943283081,0.15770508348941803,0.24613869190216064,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"nSolid":507519,"vol":{"region":3,"low":[257,-4,-0.36],"unit":0.128,"dim":[344,680,36]},"walls":[[284.838,69.77,288.31,69.77,0.115,-0.04,3.7],[283.7995,64.3587,283.8365,64.2993,0.63,-0.04,3.7],[281.7251,64.9786,281.7889,65.0074,0.63,-0.04,3.7],[282.997,65.07,282.997,65.078,0.3938,-0.04,3.7],[269.7,84.89,284.9,84.89,0.1,-0.04,3.7],[284.9,65.77,284.9,84.89,0.1,-0.04,3.7],[269.7,65.77,278.59,65.77,0.1,-0.04,3.7],[280.29,65.77,284.9,65.77,0.1,-0.04,3.7],[269.7,65.77,269.7,71.042,0.148,-0.04,3.7],[269.7,73.078,269.7,84.89,0.148,-0.04,3.7],[269.7,71.042,269.7,72.048,0.123,-0.04,3.7],[269.889,73.911,269.889,81.691,0.124,-0.04,3.7],[270.072,84.676,272.412,84.676,0.409,-0.04,3.7],[276.216,84.676,278.556,84.676,0.409,-0.04,3.7],[270.018,66.218,273.283,66.218,0.067,-0.04,3.7],[274.427,66.218,274.573,66.218,0.067,-0.04,3.7],[275.717,66.218,277.468,66.218,0.067,-0.04,3.7],[274.619,65.874,274.619,66.237,0.049,-0.04,3.7],[275.671,65.874,275.671,66.237,0.049,-0.04,3.7],[274.639,65.935,275.651,65.935,0.088,-0.04,3.7],[273.329,65.874,273.329,66.237,0.049,-0.04,3.7],[274.381,65.874,274.381,66.237,0.049,-0.04,3.7],[273.349,65.935,274.361,65.935,0.088,-0.04,3.7],[276.441,66.475,277.123,66.475,0.397,-0.04,3.7],[272.229,66.482,272.667,66.482,0.423,-0.04,3.7],[284.84,65.91,284.84,73.225,0.106,-0.04,3.7],[278.294,71.343,278.294,71.517,0.59,-0.04,3.7],[279.057,84.289,279.057,84.463,0.59,-0.04,3.7],[258.9,84.89,269.7,84.89,0.1,-0.04,3.7],[258.9,69.59,258.9,84.89,0.1,-0.04,3.7],[258.9,69.59,269.7,69.59,0.1,-0.04,3.7],[259.465,84.298,259.515,84.298,0.62,-0.04,3.7],[259.585,71.8335,259.585,83.4075,0.87,-0.04,3.7],[260.77,73.672,260.77,74.564,0.59,-0.04,3.7],[260.77,76.169,260.77,77.061,0.59,-0.04,3.7],[260.77,78.716,260.77,79.608,0.59,-0.04,3.7],[260.77,81.236,260.77,82.128,0.59,-0.04,3.7],[269.085,84.298,269.135,84.298,0.62,-0.04,3.7],[269.015,83.4075,269.015,73.7045,0.87,-0.04,3.7],[267.83,75.961,267.83,75.069,0.59,-0.04,3.7],[267.83,79.027,267.83,78.135,0.59,-0.04,3.7],[267.83,82.093,267.83,81.201,0.59,-0.04,3.7],[260.5505,84.347,268.0495,84.347,0.87,-0.04,3.7],[261.292,83.056,262.474,83.056,0.59,-0.04,3.7],[263.709,83.056,264.891,83.056,0.59,-0.04,3.7],[266.126,83.056,267.308,83.056,0.59,-0.04,3.7],[264.89,69.954,263.71,69.954,0.17,-0.04,3.7],[265.8006,70.3706,264.8734,69.9454,0.15,-0.04,3.7],[264.99,71.43,264.93,71.41,0.71,0.046,3.786],[263.7266,69.9454,262.7994,70.3706,0.15,-0.04,3.7],[263.61,71.43,263.67,71.41,0.71,0.046,3.786],[264.211,70.507,264.111,70.507,0.346,-0.04,3.7],[264.32,72.1,264.28,72.1,0.74,-0.04,3.7],[266.9992,70.3929,266.9428,70.3791,0.53,-0.04,3.7],[261.6572,70.3791,261.6008,70.3929,0.53,-0.04,3.7],[259.165,71.453,259.165,71.499,0.259,-0.04,3.7],[260.208,83.738,260.308,83.738,0.234,-0.04,3.7]],"steps":[[271.62399999999997,77.801,0.3,3.89,1.84,6.123233995736766e-17,1],[271.62399999999997,73.714,0.15,0.1955,1.84,6.123233995736766e-17,1],[271.62399999999997,81.888,0.15,0.1955,1.84,6.123233995736766e-17,1],[281.351,78.279,0.351,4.06,0.505,6.123233995736766e-17,-1],[282.36100000000005,78.279,0.702,4.06,0.505,6.123233995736766e-17,-1],[283.37100000000004,78.279,1.053,4.06,0.505,6.123233995736766e-17,-1],[284.38100000000003,78.279,1.404,4.06,0.505,6.123233995736766e-17,-1],[264.3,71.354,0.086,1.855,1.535,-1,1.2246467991473532e-16],[281.0143333333333,73.783,0.11699999999999999,0.436,0.16833333333333333,0.0,-1.0],[281.0143333333333,82.775,0.11699999999999999,0.436,0.16833333333333333,0.0,-1.0],[281.351,73.783,0.23399999999999999,0.436,0.16833333333333333,0.0,-1.0],[281.351,82.775,0.23399999999999999,0.436,0.16833333333333333,0.0,-1.0],[281.6876666666667,73.783,0.351,0.436,0.16833333333333333,0.0,-1.0],[281.6876666666667,82.775,0.351,0.436,0.16833333333333333,0.0,-1.0],[282.0243333333333,73.783,0.46799999999999997,0.436,0.16833333333333333,0.0,-1.0],[282.0243333333333,82.775,0.46799999999999997,0.436,0.16833333333333333,0.0,-1.0],[282.361,73.783,0.585,0.436,0.16833333333333333,0.0,-1.0],[282.361,82.775,0.585,0.436,0.16833333333333333,0.0,-1.0],[282.6976666666667,73.783,0.702,0.436,0.16833333333333333,0.0,-1.0],[282.6976666666667,82.775,0.702,0.436,0.16833333333333333,0.0,-1.0],[283.0343333333333,73.783,0.819,0.436,0.16833333333333333,0.0,-1.0],[283.0343333333333,82.775,0.819,0.436,0.16833333333333333,0.0,-1.0],[283.371,73.783,0.9359999999999999,0.436,0.16833333333333333,0.0,-1.0],[283.371,82.775,0.9359999999999999,0.436,0.16833333333333333,0.0,-1.0],[283.7076666666667,73.783,1.053,0.436,0.16833333333333333,0.0,-1.0],[283.7076666666667,82.775,1.053,0.436,0.16833333333333333,0.0,-1.0],[284.04433333333327,73.783,1.17,0.436,0.16833333333333333,0.0,-1.0],[284.04433333333327,82.775,1.17,0.436,0.16833333333333333,0.0,-1.0],[284.381,73.783,1.287,0.436,0.16833333333333333,0.0,-1.0],[284.381,82.775,1.287,0.436,0.16833333333333333,0.0,-1.0],[284.7176666666667,73.783,1.404,0.436,0.16833333333333333,0.0,-1.0],[284.7176666666667,82.775,1.404,0.436,0.16833333333333333,0.0,-1.0]],"doors":[[25.28,-4.376,-1.056,0,2.64,"entry"],[25.28,-4.376,1.056,0,2.64,"entry"],[20.78,-2.0360000000000005,-3.3371625276765375e-17,0.545,2.4,"A1"],[20.78,-2.0360000000000005,3.3371625276765375e-17,-0.545,2.4,"A1"],[20.78,0.4139999999999997,-3.3371625276765375e-17,0.545,2.4,"A2"],[20.78,0.4139999999999997,3.3371625276765375e-17,-0.545,2.4,"A2"],[288.315,9.703,-0.9219999999999999,0,1.93,""],[288.315,9.703,0.9219999999999999,0,1.93,""],[285.048,60.277,-5.4374317882142485e-17,-0.888,1.93,""],[285.048,60.277,5.4374317882142485e-17,0.888,1.93,""],[269.7,73.078,0,0,2.35,"council"],[279.44,65.70600000000002,-0.828,0,1.93,""],[279.44,65.70600000000002,0.828,0,1.93,""],[290,0,-0.545,0,2.4,"A1"],[290,0,0.545,0,2.4,"A1"],[287.55,0,-0.545,0,2.4,"A2"],[287.55,0,0.545,0,2.4,"A2"]]};
const vs="#version 300 es\nprecision highp float;\nlayout(location=0) in vec3 point;\nlayout(location=1) in vec4 paint;\nlayout(location=2) in vec3 normal;\nlayout(location=3) in vec2 coord;\nlayout(location=4) in float slot;\nlayout(location=5) in float panel;\nuniform vec4 slices[184];\nuniform vec2 shifts[40];\nuniform vec2 councilPin;\nuniform vec3 eye,rightV,upV,front;\nuniform vec2 shiftView;\nuniform vec2 span, stretch;\nuniform highp int zone;\nout vec3 pos,N,dye;\nflat out vec4 slice;\nflat out int id;\nout vec2 uv;\nout vec3 eyeVec;\nvoid main(){\n int i=int(panel+.5);\n pos=point;\n vec3 faceNormal=normal;\n if(i>0){\n   vec2 shift=shifts[i-1];\n   if(abs(shift.y)>100.){\n     float angle=shift.x;\n     mat2 R=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));\n     vec2 hinge=shift.y>150.?councilPin:vec2(25.28+sign(shift.y)*1.048,-4.284);\n     pos.xy=hinge+R*(pos.xy-hinge);\n     faceNormal.xy=R*faceNormal.xy;\n   }else pos.xy+=shift;\n }\n vec3 d=pos-eye;\n if(zone==0||zone==2)d.xy+=stretch*vec2(clamp((pos.x-9.)/29.26,0.,1.)-clamp((eye.x-9.)/29.26,0.,1.),clamp(pos.y/16.,0.,1.)-clamp(eye.y/16.,0.,1.));\n if(zone==4){\n  float my=pos.y>48.?pos.y-32.:pos.y/3.;\n  d.y=my-eye.y+stretch.y*(clamp(pos.y/48.,0.,1.)-clamp(eye.y/16.,0.,1.));\n  d.x-=stretch.x*clamp((eye.x-9.)/29.26,0.,1.);\n }\n if(zone==1){\n  float mx=9.+(pos.x-9.)*29.26/60.;\n  d.x=mx-eye.x+stretch.x*(clamp((pos.x-9.)/60.,0.,1.)-clamp((eye.x-9.)/29.26,0.,1.));\n  d.y+=stretch.y*(1.-clamp(eye.y/16.,0.,1.));\n }\n eyeVec=-d;\n float z=dot(d,front);\n gl_Position=vec4(vec2(dot(d,rightV),dot(d,upV))/span,z*1.0006113-.2200672,z);\n gl_Position.xy+=shiftView*z;\n N=faceNormal;dye=paint.rgb;id=int(paint.a*255.+.5);slice=slices[int(slot+.5)];uv=coord/1024.;\n // Stable paint order for abutting floor finishes, frames and prints.\n float layer=0.;\n if(id==3||id==5)layer=-1.;\n if(id==8||id==4||id==1||id==19||id==21||id==22)layer=1.;\n if(id==2||id==11||id==15)layer=2.;\n if(slot>0.)layer=3.;\n if(id==12||id==6||id==9)layer=4.;\n gl_Position.z-=z*(layer*.00000042);\n}";
const fs="#version 300 es\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nprecision highp sampler2DShadow;\nin vec3 eyeVec;\nin vec3 pos,N,dye;\nflat in vec4 slice;\nflat in int id;\nin vec2 uv;\nuniform vec3 eye,low,scale,actor;\nuniform sampler2D atlas,grain,reflections;\nuniform highp int zone;\nuniform sampler3D lamps;\nuniform sampler2DShadow sunMap;\nuniform bool antialiased;\nuniform float sheenWeight;\nconst vec3 L=normalize(vec3(.48,-.58,1.0)), R=normalize(vec3(.58,.48,0)), U=cross(L,R);\n// Rejoin the original city sun in survey coordinates, independent of FOV.\n// Project the receiver plane into the shadow map. Each hardware PCF\n// tap compares against the local surface depth, including the subtexel\n// footprint, so sloping stone and paving cannot shadow themselves.\nfloat visibility(vec3 p,vec3 n,float cosine){\n vec3 rel=p+n*.022-vec3(0.,19.,3.);\n vec3 q=.5+vec3(dot(rel,R),dot(rel,U),-dot(rel,L))/vec3(300.,272.,292.);\n if(any(greaterThan(abs(q-.5),vec3(.498))))return 1.;\n vec2 inv=1./vec2(textureSize(sunMap,0));\n vec2 grad=vec2(dot(n,R),dot(n,U))*vec2(300.,272.)*inv/(292.*max(cosine,.17));\n q.z-=.000021+.81*(abs(grad.x)+abs(grad.y));\n vec3 dx=vec3(inv.x,0.,grad.x)*.5,dy=vec3(0.,inv.y,grad.y)*.5;\n return .5*(texture(sunMap,q-dx-dy)+texture(sunMap,q+dx+dy));\n} \nfloat sunAt(vec3 p,vec3 n,float c){\n if(zone==1)p.x=9.+(p.x-9.)*(29.26/60.);\n if(zone==4)p.y=p.y>48.?p.y-32.:p.y/3.;\n return visibility(p,n,c);\n}\nuniform float dusk;\nuniform float ddCut,ddRoom,ddWarm,ddDim,ddShow;\nuniform vec4 ddRect;\nuniform vec2 ddNear;\nuniform vec3 selectedSeat;\n\nuniform bool reflectPass,polished;\nuniform vec2 size;\nout vec4 color;\nfloat hash(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}\nfloat stripe(float a,float w){\n float f=max(fwidth(a),.002);\n return clamp((w-abs(a))/f+.5,0.,min(1.,2.*w/f));\n}\nvec2 gridLines(vec2 p,float w){\n vec2 f=max(fwidth(p),vec2(.00001)),d=abs(fract(p+.5)-.5);\n vec2 line=clamp((w-d)/f+.5,vec2(0.),min(vec2(1.),2.*w/f));\n return mix(line,vec2(2.*w),smoothstep(vec2(.25),vec2(.83),f));\n}\n// Neutral carpet fibres. Attenuate subpixel detail at glancing angles.\nfloat tuft(vec2 uv){\n  vec2 deriv=fwidth(uv),i=floor(uv),f=fract(uv);\n  float keep=1.-smoothstep(.285,.875,max(deriv.x,deriv.y));\n  if(keep==0.)return 0.;\n  f=f*f*(3.-2.*f);\n  vec2 a=vec2(hash(i),hash(i+vec2(1.,0.)));\n  vec2 b=vec2(hash(i+vec2(0.,1.)),hash(i+1.));\n  vec2 r=mix(a,b,f.y);\n  return keep*(mix(r.x,r.y,f.x)-.5);\n}\nfloat pile(vec2 p){\n  p=mat2(.8,.6,-.6,.8)*(p-vec2(270.,70.));\n  return .044*tuft(p*8.2)+.107*tuft(p*58.47);\n}\nvoid main(){\n\n if(ddCut>.001){\n   vec2 l=pos.xy-ddRect.xy,r=ddRect.zw-pos.xy;\n   if(min(min(l.x,l.y),min(r.x,r.y))<-.073 || pos.z<-.3)discard;\n   vec2 f=mix(l,r,step(vec2(0.),ddNear));\n   float side=max(step(.18,abs(ddNear.x))*(1.-smoothstep(.136,.235,f.x)),step(.18,abs(ddNear.y))*(1.-smoothstep(.136,.235,f.y)));\n   float top=mix(3.79,2.68,ddCut);\n   if(ddRoom<.5&&pos.x>280.65&&pos.y>73.24&&pos.y<83.33)top+=.174*ddCut;\n   if(pos.z>mix(top,ddRoom<.5&&pos.x>280.65?.93:.28,side*ddCut))discard;\n }\n if(reflectPass&&pos.z<.035)discard;\n\n if(id==12){\n  vec2 q=abs(uv*2.-1.);float d=dot(q*q,q*q);\n  if(zone==3&&pos.z>.09&&pos.z<.095&&pos.x>262.7&&pos.x<265.94&&pos.y>69.71&&pos.y<72.99)d=dot(q,q);\n  color=vec4(.062,.039,.026,dye.r*(1.-smoothstep(.02,1.,d))*.86);return;\n }\n vec3 n=normalize(N),v=normalize(eyeVec);\n if(dot(n,v)<0.)n=-n;\n float facing=clamp(dot(n,v),0.,1.);\n vec3 base=dye;float coverage=1.;\n if(slice.z>0.){\n   vec2 p=slice.xy+fract(uv)*slice.zw;\n   vec4 tx=textureGrad(atlas,p,dFdx(uv)*slice.zw,dFdy(uv)*slice.zw);\n   if(tx.a<.035)discard;\n   coverage=smoothstep(.035,.69,tx.a);\n   if(!antialiased&&coverage<.31)discard;\n   base*=tx.rgb/max(.035,tx.a);\n }\n vec3 an=abs(n);vec2 st=an.z>.65?pos.xy:vec2(an.x>an.y?pos.y:pos.x,pos.z);\n // Bare wood uses its own grain lookup. The broad colour variation\n // remains shared by all finishes, including fully painted wood.\n bool bare=id==1&&slice.z==0.;\n vec3 fine=vec3(0.);\n if(!bare)fine=texture(grain,st*1.62,.35).rgb-.5;\n vec3 broad=texture(grain,st*.194,.12).rgb-.5;\n float rnd=hash(gl_FragCoord.xy);\n float alpha=coverage;\n bool wood=id==1,metal=id==2||id==11||id==15,glass=id==6||id==9;\n if(bare){\n   vec2 grainuv=st*vec2(2.18,.165)+.027*broad.xy;\n   float a=texture(grain,grainuv,.27).r-.5;\n   float phase=136.*grainuv.x+14.*a;\n   base*=1.+a*.52+.024*sin(phase)*(1.-smoothstep(1.,3.14,fwidth(phase)))+.042*broad.b;\n }else if(id==3||id==4){\n   // Anchor the weave to the floor instead of to the display pixels.\n   base*=1.+fine.r*.284+broad.g*.11+fine.b*(id==3?.115:.062);\n }else if(id==5||id==8||id==13){\n   float cloud=texture(grain,st*vec2(.27,1.18)+.062*broad.xy).g;\n   base*=1.+(cloud-.5)*.33+.108*broad.r+.069*fine.g;\n   if(id==8){\n     vec2 seams=gridLines(st/vec2(1.2,.6),.00165);\n     base*=1.-.19*max(seams.x,seams.y);\n   }\n }else base*=1.+fine.r*.063+broad.g*.054;\n vec3 probePos=pos;\n bool inside=zone==2||zone==3;\n vec3 radiance=vec3(0.);float ao=1.;\n // The unlit sign colours below replace their complete diffuse term.\n // Avoid both volume samples on those parts.\n bool unlit=id==7||id==10||id==17;\n if(inside&&!unlit&&id!=14){\n    // Keep the office, corridor and reception on the original light field.\n    // The room extension only changes where the stage samples its lights.\n    \n    if(zone==3&&pos.y>65.83&&pos.x<284.94){\n      probePos.y-=pos.x<269.78?3.82:clamp(pos.y-66.88,0.,3.82);\n    }\n    vec4 probe=texture(lamps,(probePos+n*.128-low)*scale);\n    vec4 nearP=texture(lamps,(probePos+n*.056-low)*scale);\n    ao=mix(nearP.a,probe.a,.46);\n    radiance=probe.rgb*1.46;\n }\n vec3 light;\n if(inside){\n   float day=zone==2?1.-dusk:1.-.5*dusk;\n   vec3 warm=mix(vec3(1.,.865,.714),vec3(1.,.973,.933),zone==2?day:.34*day);\n   float level=zone==2?.92-.14*dusk:.783-.042*dusk;\n   float direct=.055*n.x-.043*n.y+.10*n.z;\n   light=warm*(level+direct)+radiance;\n   light*=mix(1.,ao,.831);\n   if(zone==3){\n     float wing=smoothstep(64.7,66.85,probePos.y)*(1.-smoothstep(284.3,285.,pos.x));\n     // The meeting room has daylight from six tall windows and the\n     // open-plan room behind its glazed wall. Falloff uses world space.\n     float majlis=wing*(1.-smoothstep(269.3,269.87,pos.x));\n     light*=1.-.028*wing;\n     light+=vec3(.043,.077,.124)*majlis*(1.-.75*dusk);\n     light+=vec3(.04,.061,.082)*majlis*smoothstep(76.82,84.92,pos.y)*(1.-dusk);\n     // Warm, downward pools of light cast by the recessed wall washers.\n     if(pos.x<269.78&&pos.y>69.60){\n       vec2 corner=min(pos.xy-vec2(258.9,69.59),vec2(269.7,84.89)-pos.xy);\n       float h=max(.01,3.02-pos.z),dist=min(corner.x,corner.y);\n       float t=abs(fract((pos.y-69.59)/1.093)-.5);\n       float cones=exp(-(t*t+dist*dist)/(.036+.15*h*h));\n       light+=vec3(.167,.132,.082)*cones*smoothstep(.0,.67,h)*(1.-smoothstep(1.05,2.84,h));\n       light*=.89+.11*smoothstep(.0,.54,dist);\n       // Upholstery is assigned per part. Both chairs use the same\n       // fabric across the seat, arms, curved back and base.\n       if(id==3&&pos.z<.004&&abs(n.z)>.9){\n          base=dye*(1.+pile(st));\n       }else if(id==19){\n          base=vec3(.738,.767,.82)*(1.+fine.g*.115+fine.b*.064);\n          vec2 p=vec2(abs(pos.x-264.3)-.66,pos.y-71.42)/vec2(1.095,1.068);\n          float inset=1.-smoothstep(.094,.206,dot(p,vec2(-.348,.937)));\n          float radius=length(p);\n          float seam=1.-smoothstep(.002,.043,abs(pos.z-.413));\n          float joint=(1.-smoothstep(.009,.108,abs(pos.z-.514)))\n            *smoothstep(.164,.253,radius)*(1.-smoothstep(.268,.326,radius))*inset;\n          float shade=.91+.14*smoothstep(.134,.76,pos.z)-.26*joint-.24*seam;\n          light*=vec3(.984,1.015,1.049)*shade;\n       }else if(id>=20&&id<=22){\n          float rim=smoothstep(.2,2.3,pos.z);\n          light=mix(light,vec3(1.,.991,.984),.42)+.085*rim;\n          if(id==22)light*=.8;\n          if(id==20)light+=vec3(.096,.103,.119)*n.z;\n       }else if(id==4&&pos.y>71.58&&pos.z<1.21){\n          float cloth=smoothstep(.025,.36,pos.z);\n          float lum=max(base.r,max(base.g,base.b));\n          light+=vec3(.31,.309,.325)*cloth*(1.-dusk*.52)*(1.-.61*smoothstep(.62,1.,lum));\n          base+=base*(1.-base)*(.41*cloth+.107);\n          // Feather the transition into the direct light beneath the windows.\n          light-=.74*max(light-vec3(1.017,1.002,.988),vec3(0.));\n          light*=mix(1.,.914+.151*n.z+.035*n.x,cloth);\n          if(slice.z==0.)light*=.897+.123*smoothstep(.42,.846,pos.z);\n       }\n       // Concealed warm strip between the single-door casing and plaster.\n       float edge=abs(pos.y-71.255);\n       light+=vec3(.61,.317,.091)*exp(-edge*6.5)*max(0.,1.-corner.x*3.9)*smoothstep(.0,.09,pos.y-71.215);\n     }\n   }\n   // These materials are local to the auditorium. No scene-wide\n   // exposure switches, animated textures or camera-relative bands.\n   if(zone==3&&pos.y>65.7601&&pos.x>269.77&&pos.x<284.992){\n     if(id==3&&pos.z<.001&&abs(n.z)>.9){\n       vec2 xy=pos.xy;\n       float grey=max(max(step(71.21,xy.y)-step(72.94,xy.y),step(77.09,xy.y)-step(78.87,xy.y)),\n                       max(1.-step(67.29,xy.y),step(278.39,xy.x)-step(280.846,xy.x)));\n       vec3 field=mix(vec3(.785,.691,.591),vec3(.876,.771,.634),step(xy.x,274.65)*step(xy.y,71.21));\n       base=mix(field,vec3(.696,.708,.713),grey);\n       base*=1.+pile(st);\n       light=mix(light,vec3(.965,.946,.971),.55);\n       light+=vec3(.009,.029,.051)*(1.-dusk);\n       float falloff=1.-smoothstep(0.,.82,distance(xy,vec2(278.294,71.43)));\n       light*=1.-.32*falloff;\n     }else if(id==3&&pos.x>280.82&&pos.y>73.22&&pos.y<83.28){\n        base=vec3(.875,.804,.718)*(1.+2.65*pile(st)+.092*tuft(st*2.54));\n        light+=vec3(.055,.095,.12)*(1.-.47*dusk);\n     }else if(id==24){\n        float lobes=.5+.5*sin((pos.y-74.)*5.1);\n        light=light*vec3(1.025,1.078,1.20)+vec3(.055,.095,.179)+lobes*.07;\n     }else if(id==25){\n        base*=1.+fine.b*.095;\n        light+=vec3(.084,.111,.18)*max(n.z,0.);\n     }else if(id==27){\n        light=vec3(.91,.897,.893)*(.97+.06*n.x+.025*n.y-.085*dusk);\n     }else if(id==26){\n        light*=vec3(1.0,1.04,1.12)*(.68+.55*facing+.22*n.y);\n     }\n   }\n   if(pos.z<.21&&abs(n.z)<.6)light*=.76+.24*smoothstep(-.05,.21,pos.z);\n   if(id==14)light=mix(vec3(1.19,1.24,1.275),vec3(.28,.34,.51),dusk);\n }else{\n   float roof=zone==1?max(1.-smoothstep(3.,13.,abs(pos.x-21.)),1.-smoothstep(4.,8.,abs(pos.x-65.))):0.;\n   float sun=max(0.,dot(n,L));\n   // No direct term on the back face, under full shade.\n   float sky=0.;\n   if(!unlit&&sun>0.&&roof<1.)sky=sunAt(pos,n,sun)*(1.-roof);\n   float wall=1.-abs(n.z);\n   float baseLevel=.78+.26*(.5+.5*n.z)+.055*max(0.,dot(n,vec3(-.63,-.7,.2)));\n   vec3 ambient=mix(vec3(.735,.738,.765),vec3(.897,.818,.737),roof)*baseLevel;\n   ambient+=vec3(.068,.04,.021)*wall;\n   vec3 direct=sky*(.13+.48*sun)*smoothstep(.0,.24,sun)*vec3(1.,.88,.68);\n   light=mix(ambient+direct,vec3(.415,.365,.336)+.12*n.z,dusk);\n   if(id==17||id==10||id==7)light=vec3(1.);\n   if(pos.z<.31&&abs(n.z)<.6)light*=.72+.28*smoothstep(-.06,.31,pos.z);\n }\n vec3 r=reflect(-v,n);float fres=pow(1.-facing,3.);\n vec3 spec=vec3(.0);\n if(metal||wood||glass||id==8||id==5){\n   float t=r.z+.12*sin(7.*r.x+.5*pos.x);float u=dot(r.xy,vec2(.69,-.726));\n   float grid=exp(-12.*abs(t-.54))+.53*exp(-7.*abs(u-.28))+.39*exp(-6.*abs(u+.53));\n   float s=metal?.20:glass?.17:wood?.037:.074;\n   spec=vec3(1.,.915,.796)*((grid+.23*fres)*s);\n   if(metal){\n     base*=.92+.13*sin(4.*t+u)+.05*fine.r;\n     if(id==11)base+=.09*sin(vec3(.2,.1,0.)+u*6.+st.x)+.088*stripe(t-.59,.007)+.056*stripe(u-.41,.047);\n   }\n   if(glass){alpha=(id==6?.136:.43)+.23*fres+.057*grid;spec*=1.9;}\n }\n vec3 result=base*light+spec;\n if(id==23){\n   vec2 honey=gridLines(vec2(pos.x+pos.z*.48,pos.y)*29.,.139);\n   result=base*mix(.58,.17,max(honey.x,honey.y));\n }\n if(id==18){\n   vec2 bars=gridLines(pos.xy*11.4,.064);\n   result=base*mix(.225,.93,max(bars.x,bars.y));\n }\n if(id==7||id==10)result=base*(id==7?1.21:1.06);\n if(id==17)result=base*(.97+.15*dusk);\n if(inside&&pos.z<.05&&n.z>.69){\n   vec2 delta=(pos.xy-actor.xy)*vec2(1.93,1.82);\n   result*=1.-.47*exp(-2.2*dot(delta,delta));\n   if(polished&&!reflectPass&&(id==8||id==5||id==13)){\n    vec2 p=gl_FragCoord.xy/size+.018*mix(broad.rg,fine.rg,.33);\n    vec3 refl=textureLod(reflections,p,1.44+.77*broad.b).rgb;\n    result=mix(result,refl,sheenWeight*(.079+.26*fres));\n   }\n }\n if(inside)result=mix(result,vec3(.83,.738,.64),min(.16,length(eyeVec)*.0024));\n result-=max(vec3(0.),result-.88)*.27;\n vec2 screen=gl_FragCoord.xy/size-.5;\n\n float ambient=1.-ddDim*.52;\n vec3 golden=vec3(1.105,.919,.723);\n vec3 penumbra=vec3(.48,.49,.60);\n result*=mix(vec3(1.),golden,ddWarm)*ambient;\n if(ddDim>.001||ddShow>.001){\n  float t=abs(fract((pos.y-69.59)/2.18)-.5);\n  float wall=min(abs(pos.x-258.96),abs(pos.x-269.63));\n  float wash=exp(-1.85*wall-t*t*9.)*smoothstep(.0,.7,pos.z);\n  if(ddRoom>.5){\n    result+=vec3(1.,.61,.29)*wash*.59*(ddDim+ddShow);\n    result+=ddDim*.14*vec3(1.,.69,.32)*exp(-.26*length(vec2(pos.x-264.3,pos.y-72.25)));\n  }else{\n    float curtain=1.-smoothstep(273.45,275.84,pos.x);\n    vec2 spot=vec2(pos.x-271.50,pos.y-77.80);\n    float beam=exp(-dot(spot*vec2(.34,.25),spot*vec2(.34,.25)));\n    float bands=pow(.5+.5*cos((pos.y-77.8)*2.65),3.)*exp(-1.7*abs(pos.x-270.0));\n    result=mix(result,result*(penumbra+.27*curtain)+vec3(.045,.028,.013)*curtain,ddShow);\n    result+=ddShow*(beam*vec3(.47,.29,.13)+bands*vec3(.62,.35,.135)*smoothstep(.12,2.5,pos.z));\n    result+=ddDim*.135*vec3(1.,.71,.38)*curtain;\n  }\n  if(id==7||id==10)result+=vec3(1.,.7,.37)*.31*(ddShow+ddDim);\n }\n if(ddCut>.01){\n   float m=max(max(result.r,result.g),result.b);\n   result=mix(result, (result-vec3(m)) * 1.13 + vec3(m)*1.064,ddCut);\n   float s=1.-smoothstep(.27,.56,distance(pos.xy,selectedSeat.xy));\n   if(abs(pos.z-selectedSeat.z)<.30)result=mix(result,vec3(.91,.68,.33),s*.75*ddCut);\n }\n color=vec4(result*(1.023-.205*dot(screen,screen))+(rnd-.5)*.0039,alpha);\n}";
// DD-Walk upper3 survey coordinates. These are selectable points in the model,
// not room capacities. World Z is height. Yaw 0 faces +Y and Math.PI/2 faces +X.
const ddSeatStage = {x:270.4, y:77.801, z:1.55};
const ddSeatCenter = {x:264.3, y:77.24, z:.80};
function ddSeatView(row,col,x,y,z,look) {
  const h=z+.77, dx=look.x-x, dy=look.y-y;
  return {row,col,x,y,z,h,yaw:Math.atan2(dx,dy),pitch:Math.atan2(look.z-h,Math.hypot(dx,dy))};
}
// Tier #1 is nearest the stage. Columns increase from left to right when seated.
const ddSeatTheatre=Array.from({length:28},(_,n)=>{
  const r=Math.floor(n/7), i=n%7;
  return ddSeatView(r+1,i+1,281.264+1.01*r,74.805+1.158*i,.430+.351*r,ddSeatStage);
});

const ddSeatMajlis=modelLayouts[1].spans.flatMap((spans,j)=>{
 let column=0;
 return spans.flatMap(([a,b])=>{
   const n=Math.floor((b-a)/.65);
   return Array.from({length:n},(_,i)=>{
     const t=a+(i+.5)*(b-a)/n;
     return ddSeatView(j+1,++column,j===1?t:j===0?259.817:268.783,j===1?84.112:t,.43,ddSeatCenter);
   });
 });
});
const $=id=>root.getElementById(id),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,k)=>a+(b-a)*k;
const pi=Math.PI, rad=pi/180, sin=Math.sin,cos=Math.cos;
const rooms=[
 {name:'المسرح',short:'المسرح',slug:'theatre',bounds:[269.7,65.77,284.9,84.89],cx:277.3,cy:75.33,yaw:-.95,tilt:-.87,seats:ddSeatTheatre,
  points:[['وسط القاعة',279.54,77.80,-pi/2,-.105],['المدخل',279.50,66.81,-.15,-.07],['خشبة المسرح',271.28,77.8,pi/2,-.08],['المدرّج',284.03,82.82,-2.07,-.17]]},
 {name:'المجلس',short:'المجلس',slug:'majlis',bounds:[258.9,69.59,269.7,84.89],cx:264.3,cy:77.24,yaw:.56,tilt:-.91,seats:ddSeatMajlis,
  points:[['وسط المجلس',264.30,79.60,pi,-.12],['المدخل',267.29,72.70,-.47,-.17],['صدر المجلس',264.3,73.26,.02,-.15],['النوافذ',262.24,81.66,2.61,-.13]]}
];
const project=(c,x,y,z=0)=>{
 const dx=x-c.x,dy=y-c.y,dz=z-c.h,q=dx*sin(c.yaw)+dy*cos(c.yaw),d=q*cos(c.pitch)+dz*sin(c.pitch);
 return [W*.5*(1+c.ox+(dx*cos(c.yaw)-dy*sin(c.yaw))/(d*c.ax)),H*.5*(1-c.oy-(dz*cos(c.pitch)-q*sin(c.pitch))/(d*c.ay)),d];
}
async function inData(file){
 const r=await fetch('./'+file);
 if(!r.ok)throw Error('تنزيل '+file);
 const bytes=new Uint8Array(await r.arrayBuffer());
 if(bytes[0]!=31||bytes[1]!=139)return bytes;
 if(typeof DecompressionStream!=='undefined'){
  try{return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}catch{}
 }
 const {gunzipSync}=await import('./fflate.js');return gunzipSync(bytes)
}
async function photo(n){
 const im=new Image();im.src='./'+n+'.webp';await im.decode();return im
}
const touch=matchMedia('(pointer:coarse)').matches;
async function renderer(canvas,progress){
 const g=canvas.getContext('webgl2',{antialias:true,alpha:true,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 if(!g)return software(canvas,progress);
 let n=0;
 const load=p=>p.then(q=>{progress(9+(++n)*19);return q});
 const pages=Promise.all([load(inData('upper3.pack')),load(inData('lighting.pack')),load(photo('upper3')),load(photo('material'))]);
 const prog=g.createProgram();
 for(const [type,glsl] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
  const shader=g.createShader(type);g.shaderSource(shader,glsl);g.compileShader(shader);
  if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
  g.attachShader(prog,shader);g.deleteShader(shader)
 }
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
 g.useProgram(prog);
 const locations=new Map(),u=k=>{if(!locations.has(k))locations.set(k,g.getUniformLocation(prog,k));return locations.get(k)};
 const [raw,vol,atlas,grain]=await pages;
 const count=new DataView(raw.buffer).getUint32(0,true),split=4+28*count;
 const vertices=raw.subarray(4,split),pts=new Float32Array(raw.buffer,4,count*7),idx=new Uint32Array(raw.buffer,split);
 for(let i=1;i<idx.length;i++)idx[i]+=idx[i-1];
 if(count!==281602||idx.length!==516861)throw Error('تغيّر إصدار النموذج');
 const vao=g.createVertexArray();g.bindVertexArray(vao);
 const vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,vertices,g.STATIC_DRAW);
 const attr=(l,k,t,off,norm=false)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,k,t,norm,28,off)};
 attr(0,3,g.FLOAT,0);attr(1,4,g.UNSIGNED_BYTE,12,true);attr(2,3,g.BYTE,16,true);attr(3,2,g.SHORT,20);attr(4,1,g.UNSIGNED_SHORT,24);attr(5,1,g.UNSIGNED_BYTE,19);
 function batch(rect,cut){
  const [x0,y0,x1,y1]=rect;
  let data=new Uint32Array(idx.length),m=0,k=0;
  for(let i=0;i<idx.length;i+=3){
   if(i===GEO.nSolid)k=m;
   const a=idx[i]*7,b=idx[i+1]*7,c=idx[i+2]*7;
   if(Math.max(pts[a],pts[b],pts[c])<x0-.11||Math.min(pts[a],pts[b],pts[c])>x1+.11||
   Math.max(pts[a+1],pts[b+1],pts[c+1])<y0-.11||Math.min(pts[a+1],pts[b+1],pts[c+1])>y1+.11||
   (cut&&Math.min(pts[a+2],pts[b+2],pts[c+2])>2.87))continue;
   data[m++]=idx[i];data[m++]=idx[i+1];data[m++]=idx[i+2]
  }
  const buf=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf);g.bufferData(g.ELEMENT_ARRAY_BUFFER,data.subarray(0,m),g.STATIC_DRAW);
  return {buf,k,m}
 }
 const batches=[batch(rooms[0].bounds,true),batch(rooms[1].bounds,true),batch([257,56,292,88],false)];
 const ext=g.getExtension('EXT_texture_filter_anisotropic');
 function tex(i,t,wrap=false,mip=false){
  g.activeTexture(g.TEXTURE0+i);g.bindTexture(t,g.createTexture());
  for(let d of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(t,d,wrap?g.REPEAT:g.CLAMP_TO_EDGE);
  g.texParameteri(t,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(t,g.TEXTURE_MAG_FILTER,g.LINEAR)
 }
 for(const [i,key,im] of [[0,'atlas',atlas],[1,'grain',grain]]){
  tex(i,g.TEXTURE_2D,i===1,true);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i===0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.generateMipmap(g.TEXTURE_2D);
  if(ext)g.texParameterf(g.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  g.uniform1i(u(key),i);im.removeAttribute('src')
 }
 const [x,y,z]=GEO.vol.dim,ww=238,hh=221,off=461;
 const trimmed=vol;
 tex(2,g.TEXTURE_3D);g.texImage3D(g.TEXTURE_3D,0,g.RGBA8,ww,hh,z,0,g.RGBA,g.UNSIGNED_BYTE,trimmed);
 g.uniform1i(u('lamps'),2);g.uniform3f(u('low'),257,-4+off*.128,-.36);g.uniform3f(u('scale'),1/(ww*.128),1/(hh*.128),1/(z*.128));
 tex(3,g.TEXTURE_2D);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT16,1,1,0,g.DEPTH_COMPONENT,g.UNSIGNED_SHORT,null);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
 g.uniform1i(u('sunMap'),3);g.uniform1i(u('reflections'),1);g.uniform1i(u('zone'),3);
 g.uniform4fv(u('slices[0]'),new Float32Array(GEO.pages));g.uniform3f(u('actor'),0,0,0);
 g.uniform2f(u('councilPin'),269.7,73.078);
 g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA);
 const shifts=new Float32Array(80),aa=g.getContextAttributes().antialias;
 g.uniform1i(u('antialiased'),+aa);
 const bundles=new Map()
 function drawItems(room){
  for(const [item,r] of bundles)if(!staged.some(arr=>arr.includes(item))){
   g.deleteVertexArray(r.va);g.deleteBuffer(r.vb);g.deleteBuffer(r.ib);bundles.delete(item)
  }
  for(const item of staged[room]){
   const data=packed(item)
   let r=bundles.get(item)
   if(!r){
    r={va:g.createVertexArray(),vb:g.createBuffer(),ib:g.createBuffer()};bundles.set(item,r)
    g.bindVertexArray(r.va);g.bindBuffer(g.ARRAY_BUFFER,r.vb)
    attr(0,3,g.FLOAT,0);attr(1,4,g.UNSIGNED_BYTE,12,true);attr(2,3,g.BYTE,16,true)
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,r.ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,data.faces,g.STATIC_DRAW)
   }
   g.bindVertexArray(r.va)
   if(r.last!==data){g.bindBuffer(g.ARRAY_BUFFER,r.vb);g.bufferData(g.ARRAY_BUFFER,data.bytes,g.DYNAMIC_DRAW);r.last=data}
   g.drawElements(g.TRIANGLES,data.faces.length,g.UNSIGNED_INT,0)
  }
  g.bindVertexArray(vao)
 }
 progress(97);
 return function draw(c,room,levels,angle,seat,moving){
  const ratio=Math.min((moving&&touch?1.28:2.2),Math.max(devicePixelRatio||1,moving?1:1.55),Math.sqrt((moving?1080000:2350000)/(W*H)));
  const w=Math.round(W*ratio),h=Math.round(H*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.uniform2f(u('size'),w,h);g.uniform2f(u('span'),c.ax,c.ay);g.uniform2f(u('shiftView'),c.ox,c.oy);
  const a=sin(c.yaw),b=cos(c.yaw),d=cos(c.pitch),e=sin(c.pitch);
  g.uniform3f(u('eye'),c.x,c.y,c.h);g.uniform3f(u('rightV'),b,-a,0);g.uniform3f(u('front'),a*d,b*d,e);g.uniform3f(u('upV'),-a*e,-b*e,d);
  g.uniform1f(u('ddCut'),c.cut);g.uniform1f(u('ddRoom'),room);g.uniform2f(u('ddNear'),-a*d,-b*d);g.uniform4f(u('ddRect'),...rooms[room].bounds);
  g.uniform3f(u('selectedSeat'),seat?.x||0,seat?.y||0,seat?.z||0);
  const [warm,dim,show]=levels;g.uniform1f(u('dusk'),Math.min(1,dim*.95+show));g.uniform1f(u('ddWarm'),warm);g.uniform1f(u('ddDim'),dim);g.uniform1f(u('ddShow'),show);
  shifts[20]=-1.57*angle;shifts[21]=222;g.uniform2fv(u('shifts[0]'),shifts);
  const {buf,k,m}=batches[c.cut>=.998?room:2];
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,buf);
  if(aa)g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);
  g.drawElements(g.TRIANGLES,k,g.UNSIGNED_INT,0);
  if(aa)g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);drawItems(room);
  g.enable(g.BLEND);g.depthMask(false);g.drawElements(g.TRIANGLES,m-k,g.UNSIGNED_INT,k*4);g.disable(g.BLEND);g.depthMask(true);
 };
}

const paths={
 cube:'M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9.1 5',
 plan:'M9 3H3v18h18v-6m0-5V3h-7M3 11h6V3m0 8h4m4 0h4M12 21v-5',
 walk:'M15 5a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 1 0 15 5ZM6 13l1.4-4 5.5-2.1 3.2 4.7 3.4 1M13 7l-2.1 7 4.9 3.2 1 4.7M10.9 14 9 18l-4.3 3.3',
 theatre:'M2.5 3v18H6l1.6-7M21.5 3v18H18l-1.6-7M2.5 3h19m-19 10c4.2 0 6-4 6.5-10m12.5 10C17.3 13 15.5 9 15 3M6 21h12M9 4q3 5 6 0M2.5 14H7m10 0h4.5',
 sofa:'M5 12V7q0-3 3-3h8q3 0 3 3v5M6 13h12v-2a2 2 0 0 1 4 0v5q0 2-2 2H4q-2 0-2-2v-5a2 2 0 0 1 4 0v2ZM5 18v2m14-2v2M12 4v9',
 seat:'M6 13V6q0-3 3-3h6q3 0 3 3v7M6 14h12v-2a2 2 0 1 1 4 0v4c0 2-1 3-3 3H5q-3 0-3-3v-4a2 2 0 1 1 4 0v2ZM6 19l-1 2m13-2 1 2',
 plus:'M5 12h14m-7-7v14',minus:'M5 12h14',close:'M6 6l12 12M6 18 18 6',check:'m5 12 5 5L20 7',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 door:'M3 21h18M5 21V3h13v18m-13 0 10-3V6L5 3m7 9v.7',
 home:'M3 10a9 9 0 1 1 1.2 7M3 4v6h6M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 more:'M5 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2m7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2m7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2',
 tag:'M3 5q0-2 2-2h7l9 9q1 1 0 2l-7 7q-1 1-2 0l-9-9ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 pin:'M19.5 10c0 6-7.5 12-7.5 12S4.5 16 4.5 10a7.5 7.5 0 0 1 15 0Zm-4.5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',down:'m6 10 6 6 6-6',
 wa:'M3 21l1.4-5a9.3 9.3 0 1 1 3.8 3.8L3 21ZM8 7Q6 9 9 13t6 4q2 .1 2.5-2l-3-1.5-1.3 1a10 10 0 0 1-4-4l1-1.2L9 6.8Z',
 share:'M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 play:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6 4 6 4-6 4V8Z',
 link:'M14 4h6v6m0-6L9 15m0-10H4v15h15v-5'
};
const ic=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const all=s=>Array.from(root.querySelectorAll(s));
all('i[data-i]').forEach(i=>i.innerHTML=ic(i.dataset.i));
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
const dialog=$('sheet');
function dismiss(){dialog.close();$('lighting').classList.remove('open');$('lightTrigger').setAttribute('aria-expanded','false')}
function panel(title,markup){
 dismiss();$('heading').textContent=title;$('content').innerHTML=markup;dialog.showModal();
}
const option=(icon,text,key,active=false)=>'<button class="option" data-choice="'+key+'" aria-pressed="'+active+'">'+ic(icon)+text+'<i>'+ic(active?'check':'left')+'</i></button>';
const link=(icon,text,url)=>'<a class="option" rel="noopener noreferrer" target="_blank" href="'+url+'">'+ic(icon)+text+'<i>'+ic('link')+'</i></a>';
const names=['الأول','الثاني','الثالث','الرابع'],sideNames=['مقابل الباب','عند النوافذ','بجوار الباب'];
function seatLabel(s){return room?sideNames[s.row-1]+' · '+s.col:'الصف '+names[s.row-1]+' · مقعد '+s.col}
let toastId;
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').hidden=true,2450)}
function openSeats(){
 let a=rooms[room].seats,n=0;
 let html='<p>'+(room?'اختر جهة الجلوس وشاهد المجلس من مستوى العين.':'اختر مقعدًا لمشاهدة الخشبة من مكانك في المدرّج.')+'</p><div class="platform">'+(room?'وسط المجلس':'خشبة المسرح')+'</div><div class="seatgrid '+(room?'maj':'')+'">';
 for(const [i,s] of a.entries()){
  if(n!==s.row){n=s.row;html+='<b>'+(room?sideNames[n-1]:'الصف '+names[n-1])+'</b>'}
  html+='<button class="'+(mode==='seat'&&i===seatIndex?'on':'')+'" aria-label="'+seatLabel(s)+'" data-choice="s'+i+'">'+s.col+'</button>';
 }
 panel(room?'اختر جلستك':'اختر مقعدك',html+'</div>');
}
function details(){
 const spec=modelLayouts[room];
 panel('مساحة '+spec.name+' في النموذج','<div class="platform" style="width:100%;border-radius:15px;padding:14px"><b dir="ltr" style="font-size:20px">'+spec.dims+' m</b><br>المساحة الإجمالية نحو '+spec.area+' م²</div>'+option('plan','عرض الأبعاد والمقاعد','plan')+option('seat','تجربة مقعد','seats'));
}
function menu(){
 panel('خيارات الجولة',option('sofa',lang('أضف أثاث','Add furniture'),'menuF')+option('info','المساحة في النموذج','info')+option('pin','زوايا المشاهدة','points')+option('home','إعادة ضبط الكاميرا','reset')+option('close','إغلاق الجولة','out'));
}
function pointList(){panel('زوايا المشاهدة',rooms[room].points.map(([label],i)=>option('pin',label,'p'+i,mode==='walk'&&currentPoint===i)).join('')+option('door','باب المجلس','doorview'))}
$('close').onclick=dismiss;
dialog.addEventListener('click',ev=>{
 const b=dialog.getBoundingClientRect();
 if(ev.target===dialog&&(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom))return dismiss();
 const el=ev.target.closest('[data-choice]');if(!el)return;let k=el.dataset.choice;dismiss();
 if(k==='menuF')chooseFurniture();else if(/^(addF|editF|importF)/.test(k))decorChoice(k);else if(k==='info')details();else if(k==='points')pointList();else if(k==='seats')openSeats();else if(k==='reset')setMode(mode);else if(k==='out')exitTour();
 else if(k==='plan')setMode('plan');
 else if(k==='doorview')setMode('walk',4);
 else if(k[0]==='s')setMode('seat',Number(k.slice(1)));
 else if(k[0]==='p')setMode('walk',Number(k.slice(1)))
});
$('more').onclick=menu;$('info').onclick=details;
$('lightTrigger').onclick=()=>$('lightTrigger').setAttribute('aria-expanded',String($('lighting').classList.toggle('open')));
$('lightClose').onclick=dismiss;$('landmarks').onclick=pointList;
$('seats').onclick=$('chooseSeat').onclick=openSeats;
$('prevSeat').onclick=()=>setMode('seat',(seatIndex+rooms[room].seats.length-1)%rooms[room].seats.length);
$('nextSeat').onclick=()=>setMode('seat',(seatIndex+1)%rooms[room].seats.length);
$('map').onclick=()=>setMode('plan');
$('retry').onclick=()=>{exitTour();initGraphics()};

let W=innerWidth,H=innerHeight,cam=null,render=null,mode='model',room=0,light=0,levels=[0,0,0],doorTarget=0,angle=0;
let seatIndex=0,currentPoint=0,flight=null,dirty=true,frame=0,zoom=1,labels=true,panX=0,panY=0,az=0,tilt=0,last=0,settle=0,walkTo=null;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=$('stage'),mod=()=>mode==='model'||mode==='plan',roomNow=()=>rooms[room];
const reducedScreen=()=>matchMedia('(max-width:1020px),(max-height:630px)').matches;
const staged=[[],[]],activeItem=[null,null]
let editing=false
const lang=(a,b)=>document.documentElement.lang==='en'?b:a
const stock=[
 ['كرسي','Chair',.62,.64,.9],['كنبة','Sofa',1.85,.82,.88],['طاولة','Table',1.12,.62,.48],['منصّة إلقاء','Lectern',.64,.5,1.16],['شاشة','Screen',1.6,.48,1.72]
]
function geometry(o){
 const positions=[],colors=[],faces=[],normals=[]
 function cube(x,y,z,w,d,h,color){
  const corners=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]]
  for(const [i,j,k,l,a,b,c] of [[0,3,2,1,0,0,-1],[4,5,6,7,0,0,1],[0,1,5,4,0,-1,0],[2,3,7,6,0,1,0],[1,2,6,5,1,0,0],[3,0,4,7,-1,0,0]]){
   const n=positions.length/3
   for(const id of [i,j,k,l]){
    const [u,v,t]=corners[id]
    positions.push(x+(u-.5)*w,y+(v-.5)*d,z+t*h);colors.push(...color);normals.push(a,b,c)
   }
   faces.push(n,n+1,n+2,n,n+2,n+3)
  }
 }
 const wood=[154,91,43],metal=[43,41,39],cloth=[19,120,115],gold=[215,164,85]
 const {w,d,h,k}=o
 if(o.mesh){
  const {pos,idx,normals:N,atlas,base}=o.mesh
  const tex=atlas.getContext('2d').getImageData(0,0,1024,1024).data
  for(let i=0;i<pos.length;i+=3){
   const x=pos[i],y=pos[i+1],z=pos[i+2],a=N[i],b=N[i+1],c=N[i+2]
   positions.push(x*w,-z*d,(y+.5)*h);normals.push(a,-c,b)
   const side=Math.abs(a)>Math.abs(c)
   const u=side?(a>0?.5-z:1.5+z):(c>0?.5+x:1.5-x)
   const loc=4*(Math.floor(clamp(u*512,0,1023))+1024*Math.floor(clamp((side?1.5:.5)-y,0,1.999)*512))
   if(Math.abs(b)>Math.max(Math.abs(a),Math.abs(c)))colors.push(...base)
   else colors.push(tex[loc],tex[loc+1],tex[loc+2])
  }
  return {positions,colors,normals,faces:new Uint32Array(idx)}
 }
 if(k<=2){
  for(const sx of [-1,1])for(const sy of [-1,1])cube(sx*(w/2-.07),sy*(d/2-.07),0,.055,.055,.41,wood)
  if(k===2)cube(0,0,.4,w,d,.08,wood)
  else{
   cube(0,0,.27,w,d,.18,cloth);cube(0,d/2-.09,.45,w,.18,h-.45,cloth)
   for(const s of [-1,1])cube(s*(w/2-.05),-.05,.45,.1,d-.1,.18,cloth)
   if(k===1)for(let a=-1;a<=1;a++)cube(a*.54,-.07,.45,.53,d-.2,.08,[44,149,140])
  }
 }else if(k===3){
  cube(0,0,0,w,d,.08,metal);cube(0,0,.08,.43,.32,.99,wood);cube(0,0,1.07,w,d,.09,gold)
 }else{
  cube(0,0,0,.72,.48,.07,metal);cube(0,0,0,.1,.1,1,metal);cube(0,0,.82,w,.09,.9,metal);cube(0,-.05,.86,w-.09,.02,.82,[44,81,105])
 }
 return {positions,colors,normals,faces:new Uint32Array(faces)}
}
function packed(o){
 if(o.bytes)return o.bytes
 const {positions:p,colors,faces,normals:n}=o.shape,a=cos(o.a),b=sin(o.a)
 const data=new ArrayBuffer(p.length/3*28),f=new Float32Array(data),bytes=new Uint8Array(data),s=new Int8Array(data)
 for(let i=0,j=0;i<p.length;i+=3,j+=7){
  f[j]=o.x+a*p[i]-b*p[i+1];f[j+1]=o.y+b*p[i]+a*p[i+1];f[j+2]=o.z+p[i+2]
  const l=j*4+12
  bytes[l]=colors[i];bytes[l+1]=colors[i+1];bytes[l+2]=colors[i+2];bytes[l+3]=0
  s[l+4]=Math.round(127*(a*n[i]-b*n[i+1]));s[l+5]=Math.round(127*(b*n[i]+a*n[i+1]));s[l+6]=Math.round(127*n[i+2])
 }
 return o.bytes={f,bytes,faces}
}
function put(o,x,y,a){
 const u=(Math.abs(cos(a))*o.w+Math.abs(sin(a))*o.d)/2,v=(Math.abs(sin(a))*o.w+Math.abs(cos(a))*o.d)/2
 const [l,m,r,t]=room?[261.2,72.8,267.4,82.1]:[270.38,66.45,280.55,84.25]
 if(x-u<l||x+u>r||y-v<m||y+v>t)return false
 const z=floorAt(x,y)
 for(const i of [-u,u])for(const j of [-v,v])if(Math.abs(floorAt(x+i,y+j)-z)>.06||!safePoint(x+i,y+j))return false
 if(staged[room].some(q=>q!==o&&Math.abs(q.x-x)<u+q.u+.04&&Math.abs(q.y-y)<v+q.v+.04))return false
 Object.assign(o,{x,y,a,u,v,z:z+.023,bytes:null});update();return true
}
const tray=document.createElement('div')
tray.id='furnish'
shell.append(tray)
const styleF=document.createElement('style')
styleF.textContent=`
#furnish{position:absolute;z-index:5;bottom:calc(var(--b) + 68px);left:50%;transform:translateX(-50%);width:max-content;max-width:96%;text-align:center}
#furnish button,#furnish select{appearance:none;background:#fffaf0;color:#193f38;border:1px solid #193f381a;border-radius:24px;padding:7px 14px;min-height:42px;font-size:14px;font-weight:600;font-family:inherit;cursor:pointer}
#furnish .on{color:#1e251e;background:#ffc32e;box-shadow:0 3px 15px #0002}
#furnish .bar{background:#fffcf5f5;border-radius:22px;box-shadow:0 8px 28px #0002;display:flex;gap:4px;padding:5px;align-items:center;justify-content:center}
#furnish small{display:block;color:#fff;background:#193f38ef;border-radius:18px;width:fit-content;max-width:100%;margin:0 auto 4px;padding:4px 10px}
.studio #tips,.studio[data-mode=seat] #furnish{display:none}
.studio.arrange #pins{pointer-events:none;display:none}
#furnish .bar>*{font-size:13px;padding-inline:10px}
@media(max-width:420px){#furnish .bar>*{padding-inline:7px;font-size:12px}}
@media(max-height:520px){#furnish{bottom:9px}.arrange #dock{visibility:hidden}.studio:not(.arrange) #furnish{bottom:63px}}
`
root.append(styleF)
function refreshTools(){
 shell.classList.toggle('arrange',editing)
 const o=activeItem[room],list=staged[room]
 if(!editing){
  tray.innerHTML='<button class="on">＋ '+lang('أضف أثاث','Add furniture')+'</button>'
  tray.firstChild.onclick=chooseFurniture
  return
 }
 tray.innerHTML='<small>'+lang('اضغط على الأرض لنقل القطعة','Tap the floor to move the item')+'</small><div class="bar"><button class="on">'+lang('تم','Done')+'</button><select aria-label="'+lang('القطعة','Item')+'">'+list.map((item,i)=>'<option value="'+i+'" '+(o===item?'selected':'')+'>'+item.label+' '+(i+1)+'</option>').join('')+'</select><button>'+lang('تدوير','Rotate')+'</button><button>'+lang('حذف','Delete')+'</button><button aria-label="'+lang('أضف أثاث','Add furniture')+'">＋</button></div>'
 const [done,turn,del,more]=tray.querySelectorAll('button')
 done.onclick=()=>{editing=false;refreshTools();update()}
 turn.onclick=()=>{if(!put(o,o.x,o.y,o.a+pi/4))blocked()}
 del.onclick=()=>{list.splice(list.indexOf(o),1);activeItem[room]=list.at(-1);editing=!!list.length;refreshTools();update()}
 more.onclick=chooseFurniture
 tray.querySelector('select').onchange=e=>{activeItem[room]=list[+e.target.value];refreshTools()}
}
function blocked(){toast(lang('اختر مساحة أوسع وبعيدة عن الدرج','Choose more space away from steps'))}
function chooseFurniture(){
 panel(lang('أثاث '+roomNow().name,'Furniture'),(staged[room].length?option('plan',lang('حرّك القطع المضافة','Edit furniture'),'editF'):'')+option('cube',lang('من فيديو أو صورة','Video or photo'),'importF')+stock.map((q,i)=>option(i<2?'sofa':'cube',lang(q[0],q[1]),'addF'+i)).join(''))
}
function insertFurniture(k,model){
 const q=stock[k],o={k,w:model?.pw??q?.[2],d:model?.pd??q?.[3],h:model?.ph??q?.[4],label:q?lang(q[0],q[1]):lang('مجسّم','Model'),mesh:model?.mesh}
 if(o.h>2.6)return false
 const x=room?264.3:271.95,y=room?77.24:77.8
 let found=false
 for(let step=0;step<=20&&!found;step++){
  for(let i=-step;i<=step&&!found;i++)for(let j=-step;j<=step;j++){
   if(Math.max(Math.abs(i),Math.abs(j))!==step)continue
   if(put(o,x+i*.45,y+j*.45,room?0:pi/2)){found=true;break}
  }
 }
 if(!found)return false
 o.shape=geometry(o);delete o.mesh
 staged[room].push(o);activeItem[room]=o;editing=true;refreshTools();update();return true
}
function decorChoice(k){
 if(!mod())setMode('model',0,true)
 if(k==='editF'){editing=true;refreshTools()}
 else if(k==='importF')window.dispatchEvent(new CustomEvent('s3d-furniture',{detail:{label:lang('أضف إلى '+roomNow().name,'Add to venue'),add:m=>insertFurniture(-1,m)}}))
 else if(!insertFurniture(+k.slice(4)))blocked()
}
function placeAt(x,y){
 const o=activeItem[room],s=(2*x/W-1-cam.ox)*cam.ax,u=(1-2*y/H-cam.oy)*cam.ay
 const z=sin(cam.pitch)+cos(cam.pitch)*u,f=cos(cam.pitch)-u*sin(cam.pitch)
 if(z>-.05)return blocked()
 let a,b,h=0
 for(let i=0;i<3;i++){
  const q=(h-cam.h)/z
  a=cam.x+(f*sin(cam.yaw)+s*cos(cam.yaw))*q;b=cam.y+(f*cos(cam.yaw)-s*sin(cam.yaw))*q;h=floorAt(a,b)
 }
 if(!put(o,a,b,o.a))blocked()
}
refreshTools()
window.addEventListener('studio-locale',refreshTools)

function fit(){
 W=shell.clientWidth;H=shell.clientHeight;
 const r=roomNow(),plan=mode==='plan',yaw=plan?(room?0:-pi/2):az,pitch=plan?-pi/2:tilt;
 const wide=W>790,short=H<585&&W>H,desktop=!reducedScreen();
 const side=desktop?192:0;
 let lx=desktop?side+W*.029:short?83:wide?75:12,rx=desktop?W-74:short?W-83:wide?W-75:W-12;
 let top=short?47:wide?94:Math.max(152,$('modes').getBoundingClientRect().bottom+14);
 let bot=short?H-58:H-(wide?137:Math.max(128,H-$('dock').getBoundingClientRect().top+71));
 if(!wide&&!short)bot=Math.min(bot,H-155);
 if(!wide&&!short&&H<676){bot=H-121;top=125}
 if(plan){lx+=32;rx-=32;top+=26;bot-=26}
 const [x,y,X,Y]=r.bounds;
 const dist=plan?104:65;
 let c={x:r.cx-sin(yaw)*cos(pitch)*dist,y:r.cy-cos(yaw)*cos(pitch)*dist,h:1.24-sin(pitch)*dist,yaw,pitch,ox:0,oy:0,ax:1,ay:H/W,cut:1};
 let xs=[],ys=[];
 for(const a of [x,X])for(const b of [y,Y])for(const z of [-.22,2.73]){
   let [s,t]=project(c,a,b,z);xs.push(s-W/2);ys.push(t-H/2)
 }
 const a=Math.min(...xs),b=Math.max(...xs),j=Math.min(...ys),k=Math.max(...ys);
 const scale=Math.max((b-a)/(rx-lx),(k-j)/(bot-top))/zoom;
 c.ax=scale;c.ay=scale*H/W;c.ox=(lx+rx-W-(a+b)/scale+2*panX)/W;c.oy=(H-top-bot+(j+k)/scale-2*panY)/H;
 return c
}
function floorAt(x,y){
 let z=0;
 for(const [a,b,h,u,v,c,s] of GEO.steps){
  const dx=x-a,dy=y-b;
  if(Math.abs(dx*c+dy*s)<=u&&Math.abs(dy*c-dx*s)<=v)z=Math.max(z,h)
 }
 return z
}
function view(x,y,h,yaw,pitch){
 const ax=clamp(.77*W/H,.655,1.21);
 return {x,y,h,yaw,pitch,ax,ay:ax*H/W,ox:0,oy:0,cut:0}
}
function preset(n){
 let spot=roomNow().points[n]||roomNow().points[0];
 if(n===4)spot=room?['باب المجلس',266.61,72.55,pi/2,-.12]:['باب المجلس',273.37,72.55,-pi/2,-.10];
 const [name,x,y,yaw,pitch]=spot;
 $('where').textContent=name;
 return view(x,y,1.61+floorAt(x,y),yaw,pitch)
}
function seated(n){const v=roomNow().seats[n];return view(v.x,v.y,v.h,v.yaw,v.pitch)}
function overheadCam(){return mod()?fit():mode==='walk'?preset(currentPoint):seated(seatIndex)}
function setLens(c){const l=view();c.ax=l.ax;c.ay=l.ay;return c}
function resize(){
 if(!modal.open)return;
 W=shell.clientWidth;H=shell.clientHeight;
 if(!cam)return;
 if(flight)cam=flight.to;
 flight=null;cam=mod()?fit():setLens(cam);makePins();update(true)
}
function update(pause=false){
 dirty=true;if(pause)settle=performance.now()+90;
 if(render&&modal.open&&!frame)frame=requestAnimationFrame(tick)
}
function smooth(t){return t*t*(3-2*t)}
function moveCam(c,ms=1100){
 walkTo=null;
 if(ms&&cam&&!reduce&&render){
  let start={...cam},delta=c.yaw-start.yaw;
  start.yaw=c.yaw-Math.atan2(sin(delta),cos(delta));
  flight={start,to:c,since:performance.now(),ms}
 }else {cam=c;flight=null}
 update()
}
function animate(t){
 const {start:a,to:b,since,ms}=flight;
 let v=clamp((t-since)/ms,0,1),m=smooth(v);
 if(v>=1){cam=b;flight=null;return}
 if(a.cut!==b.cut){
  const top=a.cut?a:b,base=a.cut?b:a;
  let k=smooth(a.cut?v:1-v),p=clamp(k,0,1),vector=mix(1,0,p),q=Math.pow(vector,2);
  const aim=roomNow(),horizontal=mix(1,0,p),height=(top.h-1.2)*q;
  const theta=mix(top.yaw,base.yaw,smooth(clamp(p*1.27,0,1)));
  const pivotX=mix(aim.cx,base.x+sin(base.yaw)*3,p),pivotY=mix(aim.cy,base.y+cos(base.yaw)*3,p);
  const back=Math.hypot(top.x-aim.cx,top.y-aim.cy)*q+3*p;
  const virtualD=Math.hypot(height,back);
  let span=mix(Math.hypot(top.h-1.24,top.x-aim.cx,top.y-aim.cy)*top.ax,base.ax*3,p)/virtualD;
  span=Math.min(span,Math.max(1.27,base.ax));
  cam={x:pivotX-sin(theta)*back,y:pivotY-cos(theta)*back,h:base.h+(1.24-base.h)*horizontal+height,yaw:theta,pitch:mix(-Math.atan2(height,back),base.pitch,p**4),
       ax:span,ay:span*H/W,ox:top.ox*vector,oy:top.oy*vector,cut:smooth(clamp((height-.9)/2.65,0,1))};
 }else if(a.cut&&b.cut){
  const r=roomNow(),ang=mix(a.yaw,b.yaw,m),pitch=mix(a.pitch,b.pitch,m),d0=Math.hypot(a.x-r.cx,a.y-r.cy,a.h-1.24),d1=Math.hypot(b.x-r.cx,b.y-r.cy,b.h-1.24),dist=mix(d0,d1,m);
  const ax=mix(a.ax*d0,b.ax*d1,m)/dist;
  cam={x:r.cx-sin(ang)*cos(pitch)*dist,y:r.cy-cos(ang)*cos(pitch)*dist,h:1.24-sin(pitch)*dist,pitch,yaw:ang,ax,ay:ax*H/W,ox:mix(a.ox,b.ox,m),oy:mix(a.oy,b.oy,m),cut:1}
 }else {
  for(const k of Object.keys(a))cam[k]=mix(a[k],b[k],m);
  if(!a.cut)cam.h+=Math.sin(pi*m)*.23;
 }
}
function sync(){}
function setMode(next,n=0,instant=false){
 if(!['model','plan','walk','seat'].includes(next))next='model';
 if(flight){cam=flight.to;flight=null}
 const same=mode===next,from=mode;
 stopMove();mode=next;if(!mod()){editing=false;refreshTools()}
 if(mod()){zoom=1;panX=panY=0;az=roomNow().yaw;tilt=roomNow().tilt}
 if(mode==='seat')seatIndex=clamp(n|0,0,roomNow().seats.length-1);
 if(mode==='walk')currentPoint=clamp(n|0,0,4);
 shell.dataset.mode=next;shell.classList.toggle('inside',!mod());
 $('joy').hidden=mode!=='walk';$('map').hidden=mod();$('seatNav').hidden=mode!=='seat';$('navWalk').hidden=mode!=='walk';
 $('seatNumber').textContent=seatLabel(roomNow().seats[seatIndex]);
 $('labels').hidden=!mod();$('tips').hidden=mode==='seat';
 $('tips').style.opacity='1';$('tips').textContent=mode==='walk'?(touch?'حرّك العصا للمشي واسحب للنظر':'اسحب للنظر وامشِ بمفاتيح WASD أو اضغط على الأرض'):mode==='plan'?'اضغط على نقطة لتجربة الجلوس أو على الأرض للتجوّل':'اسحب لتدوير المجسّم وغيّر ارتفاع النظر. قرّب بعجلة الماوس أو بإصبعين.';
 all('[data-view]').forEach(b=>pressed(b,b.dataset.view===mode));
 makePins();moveCam(overheadCam(),instant?0:same?550:(from==='model'&&mode==='plan'||from==='plan'&&mode==='model')?650:1050);sync()
}
function updateRoom(i){
 room=i;editing=false;refreshTools();seatIndex=0;currentPoint=0;
 $('name').textContent=roomNow().name;
 $('showText').textContent=room?'مسائية':'عرض مسرحي';$('seatText').textContent=room?'اختر جلستك':'جرّب مقعدًا';
 const data=modelLayouts[room];$('dimensions').innerHTML='≈ '+data.area+' م² '+ic('info');all('[data-place]').forEach(b=>pressed(b,Number(b.dataset.place)===room));
 $('throughText').textContent=room?'ادخل المسرح':'ادخل المجلس';
}
function selectRoom(i,first=false){
 if(!first&&i===room)return;
 updateRoom(i);
 if(!first&&!reduce)$('scene').animate([{opacity:.26,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:440,easing:'ease-out'});
 setMode('model',0,true)
}
const palettes=[[0,0,0],[1,0,0],[0,0,1]];
function lightValues(){return room&&light===2?[.53,1,0]:palettes[light]}
function tone(n){light=n;all('[data-light]').forEach(b=>pressed(b,+b.dataset.light===n));update();sync()}
function door(n){
 if(!n&&doorTarget&&mode==='walk'&&cam&&cam.x>268.34&&cam.x<270.04&&cam.y>71.93&&cam.y<73.38){toast('ابتعد قليلًا عن الباب أولًا');return}
 doorTarget=n;pressed($('door'),!!n);$('door').setAttribute('aria-label',n?'إغلاق باب المجلس':'فتح باب المجلس');update();sync()}
const markers=[
 [['خشبة المسرح',272.4,77.9,.41,2,'theatre'],['المدرّج',282.19,78.23,.98,-1,'seat'],['المدخل',279.4,67.72,.04,1,'door']],
 [['ركن اللقاءات',264.3,71.65,.47,2,'sofa'],['الجلسات',264.3,83.67,.53,-1,'seat'],['المدخل',268.6,72.2,.35,1,'door']]
];
let pins=[];
function makePins(){
 const r=roomNow(),p=$('pins');p.replaceChildren();pins=[];
 if(!mod()||(!labels&&mode!=='plan'))return;
 if(mode==='plan'){
   for(const [n,v] of r.seats.entries()){
     const el=document.createElement('button');el.className='dotSeat';el.title=seatLabel(v);el.setAttribute('aria-label',seatLabel(v));
     el.onclick=()=>setMode('seat',n);p.append(el);pins.push({el,x:v.x,y:v.y,z:v.z+.04,id:10});
   }
 }
 for(let [name,x,y,z,id,icon] of mode==='plan'?[]:markers[room]){
  const el=document.createElement('button');el.className='pin'+(id<0?' pick':'');el.innerHTML=ic(icon)+name;
  el.onclick=ev=>{ev.stopPropagation();id<0?openSeats():setMode('walk',id)};
  p.append(el);pins.push({el,x,y,z,name,id});
 }
 if(mode==='plan'){
  const [x,y,X,Y]=r.bounds;
  const dim=(a,b,k)=>{const el=document.createElement('span');el.className='measurement';el.textContent='≈ '+k.toFixed(1)+' م';p.append(el);pins.push({el,x:a,y:b,z:0,id:9})};
  dim(r.cx,Y+.95,X-x);dim(x-.93,r.cy,Y-y)
 }
}
function shadowAndTags(){
 const s=$('shadow'),p=$('pins'),r=roomNow();
 p.hidden=!!flight||!mod();s.hidden=cam.cut<.15;
 if(cam.cut<.15)return;
 const [x,y,X,Y]=r.bounds,screen=[[x,y],[x,Y],[X,Y],[X,y]].map(([a,b])=>project(cam,a,b,-.07));
 s.style.setProperty('--shape','polygon('+screen.map(([x,y])=>x.toFixed(2)+'px '+y.toFixed(2)+'px').join(',')+')');
 s.style.opacity=String(cam.cut);
 if(p.hidden)return;
 const occ=[];
 for(const {el,x,y,z,id} of pins){
   let [a,b]=project(cam,x,y,z);
   if(id===10){el.style.left=a+'px';el.style.top=b+'px';continue}
   if(id===9){a=clamp(a,45,W-45);b=clamp(b,80,H-100)}
   if(a<15||a>W-15||b<50||b>H-60||occ.some(([i,j])=>Math.abs(a-i)<86&&Math.abs(b-j)<39)){el.hidden=true;continue}
   el.hidden=false;a=clamp(a,45,W-45);el.style.left=a+'px';el.style.top=b+'px';occ.push([a,b])
 }
}
function mini(){
 const c=$('mapview').getContext('2d'),r=roomNow(),[x,y,X,Y]=r.bounds;
 c.clearRect(0,0,264,264);c.save();c.translate(132,132);
 const scale=221/Math.hypot(X-x,Y-y),pos=(x,y)=>[(x-r.cx)*scale,(r.cy-y)*scale];
 c.fillStyle='#ede7da';c.strokeStyle='#5d6555';c.lineWidth=3;
 c.fillRect(...pos(x,Y),(X-x)*scale,(Y-y)*scale);c.strokeRect(...pos(x,Y),(X-x)*scale,(Y-y)*scale);
 if(!room){c.fillStyle='#8c7759';c.fillRect(...pos(269.8,81.69),3.6*scale,7.78*scale)}
 else{c.fillStyle='#bc8a78';c.fillRect(...pos(261.4,82.53),5.8*scale,10.09*scale)}
 c.fillStyle='#a38364';for(const q of r.seats){const [a,b]=pos(q.x,q.y);c.fillRect(a-3,b-3,6,6)}
 c.translate(...pos(cam.x,cam.y));c.rotate(cam.yaw);c.beginPath();c.moveTo(0,0);c.arc(0,0,81,-2.18,-.97);
 const d=c.createRadialGradient(0,0,0,0,0,81);d.addColorStop(0,'#007458aa');d.addColorStop(1,'#00745800');c.fillStyle=d;c.fill();
 c.fillStyle='#0a5749';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(0,0,8,0,pi*2);c.fill();c.stroke();c.restore()
}
const keys=new Set();let drag=new Map(),stick=[0,0],finger=-1;
function stopMove(){keys.clear();walkTo=null;stick=[0,0];finger=-1;$('joy').lastElementChild.style.transform='';drag.clear()}
function safePoint(x,y){
 const [a,b,c,d]=roomNow().bounds;
 const bridge=angle>.95&&x>269.25&&x<270.15&&y>72.31&&y<72.81;
 if(!bridge&&(x<a+.29||y<b+.29||x>c-.29||y>d-.29))return false;
 if(!room&&x>280.7&&y>74.21&&y<82.35)return false;
 if(!room&&x<273.65&&y>73.76&&y<81.81&&Math.abs(y-77.8)>3.8)return false;
 for(const [u,v,U,V,dia,z1,z2] of GEO.walls){
  if(z2<.34||z1>1.69)continue;
  const dx=U-u,dy=V-v,t=clamp(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1),0,1);
  if((x-u-t*dx)**2+(y-v-t*dy)**2<(.229+dia*.5)**2)return false;
 }
 if(angle>.05){
  const a=sin(angle*1.57),b=cos(angle*1.57),t=clamp((269.7-x)*a+(73.078-y)*b,0,1.018);
  if(Math.hypot(x-269.7+a*t,y-73.078+b*t)<.28)return false
 }
 return true
}
function walk(dt){
 if(mode!=='walk'||flight||dialog.open)return false;
 const has=k=>+keys.has(k);
 let f=-stick[1]+has('KeyW')+has('ArrowUp')-has('KeyS')-has('ArrowDown'),side=stick[0]+has('KeyD')-has('KeyA'),turn=has('ArrowRight')-has('ArrowLeft');
 if(turn)cam.yaw+=turn*dt*1.45;
 let dx=sin(cam.yaw)*f+cos(cam.yaw)*side,dy=cos(cam.yaw)*f-sin(cam.yaw)*side;
 if(Math.hypot(dx,dy)>.04||turn)walkTo=null;
 if(walkTo){
  dx=walkTo[0]-cam.x;dy=walkTo[1]-cam.y;
  const d=Math.hypot(dx,dy);
  if(d<.075){walkTo=null;return true}
  dx/=d;dy/=d
 }
 let v=dt*2.25/Math.max(1,Math.hypot(dx,dy));
 const X=cam.x,Y=cam.y;
 if(v&&(dx||dy)){
  if(safePoint(X+v*dx,Y))cam.x+=v*dx;
  if(safePoint(cam.x,Y+v*dy))cam.y+=v*dy;
  if((cam.x<269.7)!==Boolean(room)&&angle>.95){
    updateRoom(1-room);currentPoint=-1;sync();toast(room?'المجلس':'المسرح')
  }
  if(Math.hypot(cam.x-X,cam.y-Y)<v*.03)walkTo=null;
  if(Math.hypot(cam.x-X,cam.y-Y)>.0001){$('where').textContent='تجوّل حر';currentPoint=-1}
 }
 const z=1.61+floorAt(cam.x,cam.y);cam.h=mix(cam.h,z,1-Math.exp(-12*dt));
 return !!(f||side||turn||walkTo||Math.abs(z-cam.h)>.003||Math.hypot(cam.x-X,cam.y-Y)>.001)
}
function tick(t){
 frame=0;if(!modal.open)return;const dt=clamp((t-last)/1000,.001,.053);last=t;let active=false;
 if(flight){animate(t);dirty=true;active=!!flight}
 const a=1-Math.exp(-8*dt);
 const toward=(n,v)=>{if(Math.abs(n-v)>.002&&!reduce){active=true;dirty=true;return mix(n,v,a)}if(n!==v)dirty=true;return v};
 angle=toward(angle,doorTarget);levels=levels.map((n,i)=>toward(n,lightValues()[i]));
 if(walk(dt))active=dirty=true;
 if(dirty||settle&&t>=settle){
  const move=active||drag.size>0||finger>=0;
  if(move)settle=t+110;else if(t>=settle)settle=0;
  render(cam,room,levels,angle,mode==='seat'?roomNow().seats[seatIndex]:null,move);
  shadowAndTags();if(!mod())mini();
  $('through').hidden=mode!=='walk'||!!flight||angle<.96||Math.abs(cam.y-72.55)>1.18||Math.abs(cam.x-269.7)>4.4||sin(cam.yaw)*(room?1:-1)<.55;
  dirty=false
 }
 if(active||settle||walkTo||keys.size||finger>=0)frame=requestAnimationFrame(tick);
}
function zoomBy(f){
 if(flight)return;if(!mod()){if(cam){const ax=clamp(cam.ax/f,.4,1.5);cam.ax=ax;cam.ay=ax*H/W;update(true)}return}
 zoom=clamp(zoom*f,.79,3.7);
 if(zoom<=1)panX=panY=0;
 cam=fit();update(true)
}
function clickFloor(x,y){
 if(editing&&mod()&&!flight)return placeAt(x,y);
 if(flight||mode==='seat')return;
 const r=roomNow(),[left,bottom,right,top]=r.bounds;
 if(mod()){
  let best=Infinity,which=-1;
  for(let [i,s] of r.seats.entries()){
   let [a,b]=project(cam,s.x,s.y,s.z);
   if(Math.hypot(x-a,y-b)<best){best=Math.hypot(x-a,y-b);which=i}
  }
  if(best<Math.max(touch?16:12,W/(2*cam.ax*Math.hypot(cam.x-r.cx,cam.y-r.cy,cam.h-1.24))*.56)){
   setMode('seat',which);return
  }
 }
 const side=(2*x/W-1-cam.ox)*cam.ax,up=(1-2*y/H-cam.oy)*cam.ay;
 const z=sin(cam.pitch)+cos(cam.pitch)*up;
 const f=cos(cam.pitch)-up*sin(cam.pitch);
 if(!mod()&&Math.abs(cam.x-269.7)<5.4&&Math.abs(cam.y-72.06)<2.8){
   const q=(269.7-cam.x)/(f*sin(cam.yaw)+side*cos(cam.yaw)),h=cam.h+q*z,v=cam.y+q*(f*cos(cam.yaw)-side*sin(cam.yaw));
   if(q>0&&h>.12&&h<2.6&&v>71.04&&v<73.1){
     if(angle>.95&&v>72.05&&!$('through').hidden)$('through').click();else door(1-doorTarget);return
   }
 }
 if(z>-.06)return;
 const t=-cam.h/z;
 let a=cam.x+(f*sin(cam.yaw)+side*cos(cam.yaw))*t,b=cam.y+(f*cos(cam.yaw)-side*sin(cam.yaw))*t;
 if(a<left||a>right||b<bottom||b>top)return;
 if(!room&&a>280.85&&b>73.7&&b<82.6&&mod()){openSeats();return}
 if(mod()){
   let choices=r.points.map((v,i)=>[i,Math.hypot(a-v[1],b-v[2])]).sort((a,b)=>a[1]-b[1]);
   if(!safePoint(a,b)){setMode('walk',choices[0][0]);return}
   setMode('walk',choices[0][0]);
   const c=view(a,b,floorAt(a,b)+1.61,room?(b>77?pi:0):a<273.76?pi/2:-pi/2,-.115);
   if(flight)flight.to=c;else cam=c;
   currentPoint=-1;$('where').textContent='تجوّل حر';update()
 }else{walkTo=[a,b];update()}
}
const pinch=()=>{let [a,b]=drag.values();return [Math.hypot(a.x-b.x,a.y-b.y),(a.x+b.x)*.5,(a.y+b.y)*.5]};
scene.onpointerdown=e=>{
 if(e.button>0||flight||!render)return;
 dismiss();e.preventDefault();scene.setPointerCapture(e.pointerId);
 drag.set(e.pointerId,{x:e.clientX,y:e.clientY,d:0});walkTo=null;
 if(drag.size>1)for(let a of drag.values())a.d=10;
};
scene.onpointermove=e=>{
 const a=drag.get(e.pointerId);if(!a||flight)return;
 const dx=e.clientX-a.x,dy=e.clientY-a.y;
 const before=drag.size===2?pinch():null;
 a.x=e.clientX;a.y=e.clientY;a.d+=Math.hypot(dx,dy);
 if(a.d<4)return;
 $('tips').style.opacity='0';
 if(mod()){
  if(before){
   const after=pinch();zoomBy(after[0]/Math.max(1,before[0]));panX+=after[1]-before[1];panY+=after[2]-before[2]
  }else if(mode==='plan'||e.shiftKey||e.buttons===4){
   panX+=dx;panY+=dy
  }else{az-=dx*.0075;tilt=clamp(tilt+dy*.004,-1.45,-.39)}
  panX=clamp(panX,-W*.35*zoom,W*.35*zoom);panY=clamp(panY,-H*.31*zoom,H*.31*zoom);
  cam=fit()
 }else{
  if(before){zoomBy(pinch()[0]/Math.max(1,before[0]));return}cam.yaw+=dx*2.7/clamp(W,490,1040);cam.pitch=clamp(cam.pitch-dy*2/clamp(H,460,950),-1.26,1.25)
 }
 update(true)
};
scene.onpointercancel=scene.onlostpointercapture=scene.onpointerup=e=>{
 let a=drag.get(e.pointerId);if(!a)return;
 drag.delete(e.pointerId);if(e.type==='pointerup'&&a.d<5)clickFloor(a.x,a.y);update(true)
};
scene.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY,-230,230)*.00155))},{passive:false});
$('joy').onpointerdown=e=>{if(finger>-1||flight)return;e.preventDefault();finger=e.pointerId;$('joy').setPointerCapture(finger);stickMove(e)};
function stickMove(e){
 if(e.pointerId!==finger)return;
 const box=$('joy').getBoundingClientRect(),a=e.clientX-box.x-box.width*.5,b=e.clientY-box.y-box.height*.5,lim=box.width*.308;
 const d=Math.max(lim,Math.hypot(a,b));stick=[a/d,b/d];$('joy').lastElementChild.style.transform='translate('+stick[0]*lim+'px,'+stick[1]*lim+'px)';$('tips').style.opacity=0;update()
}
$('joy').onpointermove=stickMove;
$('joy').onpointercancel=$('joy').onpointerup=$('joy').onlostpointercapture=e=>{if(e.pointerId===finger){finger=-1;stick=[0,0];$('joy').lastElementChild.style.transform='';update()}};
window.addEventListener('keydown',e=>{
 if(e.target.closest?.('#roomApp,select')||!modal.open||dialog.open||!render||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.code==='Escape'){e.preventDefault();exitTour();return}
 if(mode==='walk'&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowRight','ArrowLeft','ArrowDown'].includes(e.code)){
  e.preventDefault();keys.add(e.code);$('tips').style.opacity=0;update()
 }else if(mode==='seat'&&['ArrowRight','ArrowLeft'].includes(e.code))$(e.code==='ArrowRight'?'prevSeat':'nextSeat').click();
 else if(mod()&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.code)){
  e.preventDefault();if(e.code==='ArrowUp'||e.code==='ArrowDown')zoomBy(e.code==='ArrowUp'?1.12:.88);
  else {az+=e.code==='ArrowLeft'?.1:-.1;cam=fit();update()}
 }
});
window.addEventListener('keyup',e=>{keys.delete(e.code);update()});window.addEventListener('blur',stopMove);
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{stopMove();if(!document.hidden)update()});
all('[data-place]').forEach(b=>b.onclick=()=>{dismiss();selectRoom(+b.dataset.place)});
all('[data-view]').forEach(b=>b.onclick=()=>{dismiss();setMode(b.dataset.view,room&&b.dataset.view==='walk'?1:0)});
all('[data-light]').forEach(b=>b.onclick=()=>tone(+b.dataset.light));
$('through').onclick=()=>{
 if(flight||mode!=='walk'||angle<.95)return;
 const direction=room?1:-1;
 if(Math.abs(cam.y-72.55)>.12)cam.y=72.55;
 walkTo=[269.7+direction*1.88,72.55];
 $('tips').style.opacity=0;update()
};
$('door').onclick=()=>{door(1-doorTarget);if(reducedScreen())dismiss();if(!mod()&&(currentPoint!==4||mode!=='walk'))setMode('walk',4);else if(mod())toast(doorTarget?'فُتح باب المجلس':'أُغلق باب المجلس')};
$('labels').onclick=()=>{pressed($('labels'),labels=!labels);makePins();update()};
$('reset').onclick=()=>setMode(mode);$('plus').onclick=()=>zoomBy(1.23);$('minus').onclick=()=>zoomBy(1/1.23);

// CPU rendering path for browsers without WebGL2. It reads the same surveyed
// mesh, UV atlas and lighting grid. Both cameras use perspective projection.
async function software(canvas,progress){
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)throw Error('canvas');
 progress(15);
 const [raw,vol,atlas]=await Promise.all([inData('upper3.pack'),inData('lighting.pack'),photo('upper3')]);
 const tex=document.createElement('canvas');tex.width=atlas.naturalWidth;tex.height=atlas.naturalHeight;
 const tc=tex.getContext('2d');tc.drawImage(atlas,0,0);
 const tw=tex.width,th=tex.height,map=tc.getImageData(0,0,tw,th).data;
 tex.width=tex.height=1;atlas.removeAttribute('src');
 const V=new DataView(raw.buffer),len=V.getUint32(0,true),xyz=new Float32Array(raw.buffer,4,len*7),ids=new Uint32Array(raw.buffer,4+len*28);
 for(let i=1;i<ids.length;i++)ids[i]+=ids[i-1];
 const vertex=new Float64Array((len+6)*8),tris=[[],[],[]],verts=[],inuse=new Uint8Array(len);
 const slots=GEO.pages;
 for(let i=0;i<ids.length;i+=3){
   const a=ids[i],b=ids[i+1],c=ids[i+2],A=a*7,B=b*7,C=c*7;
   const X=Math.max(xyz[A],xyz[B],xyz[C]),x=Math.min(xyz[A],xyz[B],xyz[C]),Y=Math.max(xyz[A+1],xyz[B+1],xyz[C+1]),y=Math.min(xyz[A+1],xyz[B+1],xyz[C+1]),z=Math.min(xyz[A+2],xyz[B+2],xyz[C+2]);
   if(X<257||x>292||Y<61||y>88||raw[4+28*a+15]===12)continue;
   if(X>=269.60&&x<=285.01&&Y>=65.65&&y<=85&&z<2.88)tris[0].push(a,b,c);
   if(X>=258.79&&x<=269.81&&Y>=69.48&&y<=85&&z<2.88)tris[1].push(a,b,c);
   tris[2].push(a,b,c);inuse[a]=inuse[b]=inuse[c]=1;
 }
 for(let i=0;i<len;i++)if(inuse[i]){
   verts.push(i);vertex[i*8+6]=V.getInt16(i*28+24,true)/1024;vertex[i*8+7]=V.getInt16(i*28+26,true)/1024
 }
 const sets=tris.map(a=>{const idx=new Uint32Array(a);return {idx,points:Uint32Array.from(new Set(a))}});
 let buf,Z;
 const near=.104,scratch=new Int32Array(4);
 progress(99);
 return function draw(C,room,tone,angle,seat,moving){
  const limit=moving?145000:1160000;
  const ratio=Math.min(moving?.92:1.55,Math.sqrt(limit/(W*H)));
  const w=Math.max(1,Math.round(W*ratio)),h=Math.max(1,Math.round(H*ratio));
  if(!buf||w!==canvas.width||h!==canvas.height){
   canvas.width=w;canvas.height=h;buf=ctx.createImageData(w,h);Z=new Float32Array(w*h)
  }
  const screen=buf.data;screen.fill(0);Z.fill(0);
  const {idx,points}=sets[C.cut>=.998?room:2],p=vertex;
  const a=sin(C.yaw),b=cos(C.yaw),d=cos(C.pitch),e=sin(C.pitch);
  const cw=w*.5*(1+C.ox),ch=h*.5*(1-C.oy),fx=.5*w/C.ax,fy=-.5*h/C.ay;
  const A=cos(-1.57*angle),B=sin(-1.57*angle);
  for(let j=0;j<points.length;j++){
    let i=points[j],r=i*8,o=i*7;
    let x=xyz[o],y=xyz[o+1],z=xyz[o+2];
    if(angle&&raw[i*28+23]===11){
      let u=x-269.7,v=y-73.078;
      x=269.7+u*A-v*B;y=73.078+u*B+v*A
    }
    p[r+3]=x;p[r+4]=y;p[r+5]=z;
    x-=C.x;y-=C.y;z-=C.h;
    const s=x*a+y*b;
    p[r]=(x*b-y*a)*fx;p[r+1]=(z*d-s*e)*fy;p[r+2]=s*d+z*e
  }
  const [xmin,ymin,xmax,ymax]=rooms[room].bounds,cut=C.cut,compx=-a*d,compy=-b*d;
  const warm=tone[0],night=tone[1],show=tone[2];
  const lightR=(1+.11*warm-.43*night-.27*show),lightG=(1-.055*warm-.48*night-.26*show),lightB=(1-.19*warm-.53*night-.22*show);
  function triangle(t,u,v,mat,custom){
   const da=1/p[t+2],db=1/p[u+2],dc=1/p[v+2];
   const x0=cw+p[t]*da,y0=ch+p[t+1]*da,x1=cw+p[u]*db,y1=ch+p[u+1]*db,x2=cw+p[v]*dc,y2=ch+p[v+1]*dc;
   const xminP=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),xmaxP=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)-.5));
   if(xminP>xmaxP)return;
   const yminP=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),ymaxP=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)-.5));
   if(yminP>ymaxP)return;
   const den=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);
   if(Math.abs(den)<.016)return;
   const aa=(y1-y2)/den,ab=(x2-x1)/den,ba=(y2-y0)/den,bb=(x0-x2)/den;
   const off=mat*28+4,kind=raw[off+15],slot=V.getUint16(off+24,true)*4;
   const R=raw[off+12],G=raw[off+13],D=raw[off+14],unlit=kind===7||kind===10||kind===17;
   const ns=V.getInt8(off+16,true)/127,nt=V.getInt8(off+17,true)/127,nz=V.getInt8(off+18,true)/127;
   const sign=(C.x-p[t+3])*ns+(C.y-p[t+4])*nt+(C.h-p[t+5])*nz>0?1:-1;
   const nx=ns*sign,ny=nt*sign,n=nz*sign;
   const bright=.80+.056*nx-.044*ny+.092*n;
   const left=slots[slot],top=slots[slot+1],sx=slots[slot+2],sy=slots[slot+3];
   const bias=(slot?3:kind===3||kind===5?-1:kind===4||kind===8||kind===1?1:kind===2?2:0)*.000002;
   const aa0=aa*(xminP+.5-x2),ba0=ba*(xminP+.5-x2);
   for(let py=yminP;py<=ymaxP;py++){
     let k=aa0+ab*(py+.5-y2),l=ba0+bb*(py+.5-y2),at=py*w+xminP,entered=false;
     for(let px=xminP;px<=xmaxP;px++,at++,k+=aa,l+=ba){
       const m=1-k-l;
       if(k<-.0000001||l<-.0000001||m<-.0000001){if(entered)break;continue}
       entered=true;
       const z0=k*da,z1=l*db,z2=m*dc,depth=z0+z1+z2;
       if(depth+bias<Z[at])continue;
       const f=1/depth;
       const x=(z0*p[t+3]+z1*p[u+3]+z2*p[v+3])*f;
       const y=(z0*p[t+4]+z1*p[u+4]+z2*p[v+4])*f;
       const z=(z0*p[t+5]+z1*p[u+5]+z2*p[v+5])*f;
       if(cut>.001){
         if(x<xmin-.073||x>xmax+.073||y<ymin-.073||y>ymax+.073||z<-.3)continue;
         const side=compx>.18&&x>xmax-.19||compx<-.18&&x<xmin+.19||compy>.18&&y>ymax-.19||compy<-.18&&y<ymin+.19;
         const ceiling=side?(!room&&x>280.65?.93:.28):!room&&x>280.65&&y>73.24&&y<83.33?2.854:2.68;
         if(z>3.79+(ceiling-3.79)*cut)continue;
       }
       let r=R,g=G,b=D;
       if(custom){
        const scale=(.83+.16*custom[3])
        const off=at*4;Z[at]=depth;screen[off]=custom[0]*scale*lightR;screen[off+1]=custom[1]*scale*lightG;screen[off+2]=custom[2]*scale*lightB;screen[off+3]=255;continue
       }
       if(sx>0){
         const su=(z0*p[t+6]+z1*p[u+6]+z2*p[v+6])*f,sv=(z0*p[t+7]+z1*p[u+7]+z2*p[v+7])*f;
         const tx=((left+sx*(su-Math.floor(su)))*tw)|0,ty=((top+sy*(sv-Math.floor(sv)))*th)|0,loc=4*(ty*tw+tx);
         if(map[loc+3]<50)continue;
         r=r*map[loc]/255;g=g*map[loc+1]/255;b=b*map[loc+2]/255;
       }
       if(!unlit){
         const yy=y-(y>65.83&&x<284.94?(x<269.78?3.82:Math.max(0,Math.min(3.82,y-66.88))):0);
         const xx=Math.min(237,Math.max(0,((x-257)/.128+nx*.87)|0));
         const yy2=Math.min(220,Math.max(0,((yy+4)/.128-461+ny*.87)|0));
         const zz=Math.min(35,Math.max(0,((z+.36)/.128+n*.87)|0));
         const vi=((zz*221+yy2)*238+xx)*4;
         const ao=.30+vol[vi+3]*.00275;
         const extra=room&&kind===4&&z>.2?.13:0;
         let factor=1.03+cut*.056;
         if(kind===1&&!slot)factor+=.05*Math.sin(x*118+y*152+z*3);
         const base=bright+extra;
         r*=((base+vol[vi]*.0051)*ao+.027)*lightR*factor;
         g*=((base*.91+vol[vi+1]*.0051)*ao+.036)*lightG*factor;
         b*=((base*.83+vol[vi+2]*.0051)*ao+.048)*lightB*factor;
         if(kind===6||kind===9){r=r*.4+139;g=g*.4+148;b=b*.4+151}
         if(show>0&&x<275){const glow=show*Math.max(0,1-Math.abs(y-77.8)*.17);r+=glow*116;g+=glow*69;b+=glow*33}
         if(night>0){const glow=night*Math.max(0,1-Math.min(Math.abs(x-259),Math.abs(x-269.6))*.82)*(1+cos(2.88*y));r+=glow*45;g+=glow*22;b+=glow*9}
       }
       if(seat&&cut&&Math.abs(z-seat.z)<.30&&(x-seat.x)**2+(y-seat.y)**2<.18){r=234;g=181;b=54}
       Z[at]=depth+bias;let o=at*4;screen[o]=r;screen[o+1]=g;screen[o+2]=b;screen[o+3]=255;
     }
   }
  }
  for(let i=0;i<idx.length;i+=3){
   let t=idx[i]*8,u=idx[i+1]*8,v=idx[i+2]*8;
   if(p[t+2]>=near&&p[u+2]>=near&&p[v+2]>=near){triangle(t,u,v,idx[i]);continue}
   if(p[t+2]<near&&p[u+2]<near&&p[v+2]<near)continue;
   let m=0,head=len*8;
   for(let j=0;j<3;j++){
    const r=idx[i+j]*8,s=idx[i+(j+1)%3]*8,l=p[r+2],h=p[s+2];
    if(l>=near)scratch[m++]=r;
    if((l<near)!==(h<near)){
     const f=(near-l)/(h-l);
     for(let k=0;k<8;k++)p[head+k]=p[r+k]+f*(p[s+k]-p[r+k]);
     scratch[m++]=head;head+=8;
    }
   }
   if(m>=3)triangle(scratch[0],scratch[1],scratch[2],idx[i]);
   if(m===4)triangle(scratch[0],scratch[2],scratch[3],idx[i]);
  }
  for(const item of staged[room]){
   const {f,bytes,faces}=packed(item)
   for(let i=0;i<f.length/7;i++){
    const r=i*8,j=i*7
    const x=(p[r+3]=f[j])-C.x,y=(p[r+4]=f[j+1])-C.y,z=(p[r+5]=f[j+2])-C.h
    const s=x*a+y*b
    p[r]=(x*b-y*a)*fx;p[r+1]=(z*d-s*e)*fy;p[r+2]=s*d+z*e
   }
   for(let i=0;i<faces.length;i+=3){
    const t=faces[i]*8,u=faces[i+1]*8,v=faces[i+2]*8,j=faces[i]*28+12
    if(p[t+2]>near&&p[u+2]>near&&p[v+2]>near)triangle(t,u,v,0,[bytes[j],bytes[j+1],bytes[j+2],item.shape.normals[faces[i]*3+2]])
   }
  }
  ctx.putImageData(buf,0,0);
 }
}
const gallery=document.getElementById('venues');
const tileSet=Array.from(gallery.querySelectorAll('.v-tile'));
let status='idle',renderId=0,showingInside=false;
const coord=rooms.map((r,i)=>({az:r.yaw,tilt:r.tilt,zoom:1,
 yaw:i?Math.PI:-Math.PI/2,pitch:i?-.12:-.105,ax:1.02}));
const preview=tileSet.map(tile=>tile.querySelector('canvas'));
const selectView=(i)=>{const a=coord[i];return showingInside?
 {x:i?264.3:279.54,y:i?81.66:77.8,h:i?1.61:1.61,yaw:a.yaw,pitch:a.pitch,ax:a.ax,ay:a.ax*H/W,ox:0,oy:0,cut:0}:getOrbit(i,a)};
function getOrbit(i,p){
 const r=rooms[i],yaw=p.az,pitch=p.tilt,d=65;
 const c={x:r.cx-sin(yaw)*cos(pitch)*d,y:r.cy-cos(yaw)*cos(pitch)*d,h:1.24-sin(pitch)*d,yaw,pitch,ox:0,oy:0,ax:1,ay:H/W,cut:1};
 const [x,y,X,Y]=r.bounds,A=[],B=[];
 for(const a of [x,X])for(const b of [y,Y])for(const z of [-.15,2.8]){
  let [s,t]=project(c,a,b,z);A.push(s-W/2);B.push(t-H/2);
 }
 const l=Math.min(...A),j=Math.min(...B),k=Math.max(...A),m=Math.max(...B);
 const f=Math.max((k-l)/(.95*W),(m-j)/(.91*H))/p.zoom;
 c.ax=f;c.ay=f*H/W;c.ox=-(l+k)/f/W;c.oy=(j+m)/f/H;
 return c;
}
function drawTile(i,moving=false){
 if(modal.open||status!=='ready')return;
 const t=preview[i];W=t.parentElement.clientWidth;H=t.parentElement.clientHeight;if(!W||!H)return;
 const v=selectView(i);
 render(v,i,showingInside?i?[.53,1,0]:[0,0,1]:[0,0,0],0,null,moving);
 if(t.width!==scene.width||t.height!==scene.height){t.width=scene.width;t.height=scene.height}
 const ctx=t.getContext('2d');ctx.clearRect(0,0,t.width,t.height);ctx.drawImage(scene,0,0);
 tileSet[i].classList.add('live');
}
const pending=new Map();
function queue(i,moving=false){
 pending.set(i,moving);if(!renderId)renderId=requestAnimationFrame(()=>{
  renderId=0;for(const [n,move] of pending)drawTile(n,move);pending.clear()
 });
}
function refresh(){queue(0);queue(1)}
function activate(i,forceModel=false){
 if(modal.open)return;
 if(status==='failed'){fallback(i);return}
 modal.showModal();shell.style.display='';$('exit').focus({preventScroll:true});
 const inside=showingInside&&!forceModel, state=coord[i];
 W=shell.clientWidth;H=shell.clientHeight;
 updateRoom(i);angle=doorTarget=0;pressed($('door'),false);tone(inside?2:0);levels=lightValues().slice();
 setMode(inside?'walk':'model',0,true);
 if(inside){cam=selectView(i);cam.ax=Math.min(1.1,Math.max(.65,.77*W/H));cam.ay=cam.ax*H/W;$('where').textContent=i?'عند النوافذ':'وسط القاعة';currentPoint=-1}
 else{az=state.az;tilt=state.tilt;zoom=state.zoom;cam=fit()}
 if(status==='ready'){$('loading').hidden=true;update()}else initGraphics()
}
function exitTour(){if(dialog.open)dialog.close();if(modal.open)modal.close()}
modal.addEventListener('close',()=>{
 if(dialog.open)dialog.close();
 stopMove();flight=null;cancelAnimationFrame(frame);frame=0;dismiss();$('toast').hidden=true;
 modal.classList.remove('no-3d');refresh()
});
$('exit').onclick=exitTour;$('leaveLoad').onclick=exitTour;
$('dimensions').onclick=details;
const failPanel=document.getElementById('fallback');
function fallback(i){
 if(!modal.open)modal.showModal();
 modal.classList.add('no-3d');
 const place=failPanel.querySelector('.poster');place.replaceChildren();
 for(const svg of tileSet[i].querySelectorAll('.v-visual>svg'))place.appendChild(svg.cloneNode(true));
 failPanel.querySelector('h3').textContent=rooms[i].name;
 failPanel.querySelector('.readout').textContent=modelLayouts[i].area+' م²';
 failPanel.querySelector('.back').onclick=exitTour;
 failPanel.querySelector('.change').onclick=()=>place.classList.toggle('interior');
 failPanel.querySelector('.reload').onclick=()=>{exitTour();initGraphics()};
}
function fail(e){
 console.error(e);render=null;status='failed';gallery.dataset.engine='failed';tileSet.forEach(t=>t.classList.remove('live'));
 if(modal.open)fallback(room);
}
function initGraphics(){
 if(status==='loading'||status==='ready')return;
 status='loading';gallery.dataset.engine='loading';
 renderer(scene,n=>$('progress').value=n).then(draw=>{
  render=draw;status='ready';gallery.dataset.engine='ready';$('loading').hidden=true;
  if(modal.open)update();else refresh()
 }).catch(fail)
}
scene.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('WebGL context lost')});
scene.addEventListener('webglcontextrestored',()=>{modal.classList.remove('no-3d');initGraphics()});
let observer=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){observer.disconnect();initGraphics()}
},{rootMargin:'390px'});observer.observe(gallery);
new ResizeObserver(refresh).observe(gallery);
for(const el of gallery.querySelectorAll('[data-angle]')){
 el.onclick=()=>{
  showingInside=el.dataset.angle==='inside';
  gallery.dataset.view=el.dataset.angle;
  gallery.querySelectorAll('[data-angle]').forEach(b=>pressed(b,b===el));
  refresh();
 }
}
tileSet.forEach((tile,i)=>{
 const state=coord[i];let origin=null,ignoreClick=false,timer;
 tile.onpointerenter=()=>{if(status==='idle')initGraphics()};
 tile.onpointerdown=e=>{
  if(e.button!==0||e.pointerType==='touch'&&status!=='ready')return;
  ignoreClick=false;origin={x:e.clientX,y:e.clientY,id:e.pointerId,changed:false};
  tile.setPointerCapture(e.pointerId);
 };
 tile.onpointermove=e=>{
  if(!origin||e.pointerId!==origin.id)return;
  const dx=e.clientX-origin.x,dy=e.clientY-origin.y;
  if(!origin.changed&&Math.hypot(dx,dy)<4)return;
  if(status==='failed')return;
  origin.x=e.clientX;origin.y=e.clientY;origin.changed=true;ignoreClick=true;
  if(showingInside){state.yaw+=dx*.0055;state.pitch=clamp(state.pitch-dy*.005,-1.38,1.38)}
  else{state.az-=dx*.009;state.tilt=clamp(state.tilt+dy*.006,-1.52,-.24)}
  queue(i,true);
 };
 tile.onpointerup=tile.onpointercancel=tile.onlostpointercapture=e=>{
  if(origin&&origin.id===e.pointerId){origin=null;queue(i)}
 };
 tile.onclick=e=>{
  if(ignoreClick&&e.detail){ignoreClick=false;return}
  ignoreClick=false;activate(i)
 };
 tile.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')ignoreClick=false};
 tile.addEventListener('wheel',e=>{
  if(status!=='ready'||!e.shiftKey&&!e.ctrlKey&&!tile.matches(':focus'))return;
  e.preventDefault();
  const f=Math.exp(-clamp(e.deltaY||e.deltaX,-210,210)*.0018);
  if(showingInside)state.ax=clamp(state.ax/f,.4,1.5);
  else state.zoom=clamp(state.zoom*f,.75,2.6);
  queue(i,true);clearTimeout(timer);timer=setTimeout(()=>queue(i),125);
 },{passive:false})
});
for(const el of document.querySelectorAll('.v-detail'))el.onclick=()=>activate(el.dataset.key==='majlis'?1:0,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!modal.open)refresh()});

})();