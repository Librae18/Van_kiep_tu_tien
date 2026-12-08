// ==UserScript==
// @name         Vạn Kiếp Tu Tiên Tool 4.0
// @namespace    http://tampermonkey.net/
// @version      5.4.1
// @description  Vạn Kiếp Tu Tiên Tool · Xuất Bản Bởi Claude · Tu Chỉnh Dữ Liệu & Ngự Linh
// @author       Claude
// @match        https://van-kiep-tu-tien.vuhaiquan2k1.workers.dev/*
// @updateURL    https://raw.githubusercontent.com/Librae18/Van_kiep_tu_tien/main/vankiep.user.js
// @downloadURL  https://raw.githubusercontent.com/Librae18/Van_kiep_tu_tien/main/vankiep.user.js
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    /* 0. BẢO VỆ KHI NGƯỜI DÙNG BẤM ĐÚP FILE .JS TRỰC TIẾP TRÊN WINDOWS (WINDOWS SCRIPT HOST) */
    if (typeof WScript !== 'undefined') {
        var copiedOk = false;
        try {
            var sh = WScript.CreateObject('WScript.Shell');
            var p = WScript.ScriptFullName;
            sh.Run('powershell -NoProfile -WindowStyle Hidden -Command "Get-Content -LiteralPath \'' + p.replace(/'/g, "''") + '\' -Encoding UTF8 | Set-Clipboard"', 0, true);
            copiedOk = true;
        } catch (e) {}

        var msg = (copiedOk ? "✅ ĐÃ TỰ ĐỘNG COPY TOÀN BỘ MÃ TOOL VÀO BỘ NHỚ TẠM (CLIPBOARD)!\n\n" : "") +
            "⚠️ Lưu ý: File .js này là Script chạy trong Trình Duyệt Web (không phải phần mềm .exe mở trực tiếp trên Windows).\n\n" +
            "👉 CÁCH 1 (Nhanh nhất - Chạy ngay trong 5 giây):\n" +
            "1. Mở trang Web Game Vạn Kiếp Tu Tiên trên trình duyệt (Edge / Chrome).\n" +
            "2. Bấm phím F12 (hoặc chuột phải chọn Kiểm tra / Inspect) -> chuyển sang tab 'Console'.\n" +
            "3. Bấm Ctrl + V để dán mã (đã được tự động Copy sẵn) rồi nhấn Enter là Vạn Kiếp Tu Tiên Tool hiện ra ngay!\n\n" +
            "👉 CÁCH 2 (Dùng Tampermonkey - Tự động chạy mỗi khi vào game):\n" +
            "1. Bấm vào biểu tượng tiện ích Tampermonkey trên trình duyệt -> chọn 'Tạo script mới' (Create a new script).\n" +
            "2. Xóa mã mặc định, bấm Ctrl + V để dán mã này vào -> bấm Ctrl + S để Lưu!";
        WScript.Echo(msg);
        WScript.Quit(0); return;
    }

    /* Chạy trực tiếp trong trang game (@grant none) để đọc/ghi game.store. */
    var gWin = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
    if (gWin.__vkxMerged) { try { gWin.__vkxMerged.open(); } catch (e) {} return; }
    var TOOL_VER = '5.4.1';
    var THEME_CSS = "/* ═════════ THEME (biến màu) ═════════ */\n#vkx-win, #vkx-fab, #vkx-toast {\n  --bg:#0b1210; --bg2:#111b18; --bg3:#16231f; --line:#233832; --txt:#e7f1ec; --mut:#8aa397;\n  --acc:#3ddc97; --acc2:#e6c36a; --ink:#05140d; --ok:#4ade80; --bad:#f87171; --warn:#fbbf24;\n  --glow:rgba(61,220,151,.22); --shade:rgba(0,0,0,.55); --hi:rgba(61,220,151,.10);\n}\n#vkx-win[data-vkx-theme=\"tuTieu\"], #vkx-fab[data-vkx-theme=\"tuTieu\"], #vkx-toast[data-vkx-theme=\"tuTieu\"] {\n  --bg:#0f0c1a; --bg2:#161226; --bg3:#1d1832; --line:#2e2650; --txt:#ece8fa; --mut:#9a92bd;\n  --acc:#a78bfa; --acc2:#f0abfc; --ink:#14092a; --ok:#86efac; --bad:#fb7185; --warn:#fcd34d;\n  --glow:rgba(167,139,250,.25); --hi:rgba(167,139,250,.12);\n}\n#vkx-win[data-vkx-theme=\"giayCo\"], #vkx-fab[data-vkx-theme=\"giayCo\"], #vkx-toast[data-vkx-theme=\"giayCo\"] {\n  --bg:#f3ebdc; --bg2:#fbf6ea; --bg3:#fffdf7; --line:#dccdab; --txt:#2a1d14; --mut:#6f5c49;\n  --acc:#8c2f24; --acc2:#a9741a; --ink:#ffffff; --ok:#1a7f37; --bad:#b3261e; --warn:#9a6700;\n  --glow:rgba(140,47,36,.18); --shade:rgba(60,40,20,.28); --hi:rgba(140,47,36,.07);\n}\n\n/* ═════════ NÚT MỞ (FAB) ═════════ */\n#vkx-fab {\n  position:fixed; right:14px; bottom:190px; z-index:2147483001; width:50px; height:50px;\n  border-radius:16px; border:1px solid color-mix(in srgb,var(--acc) 55%,transparent);\n  background:linear-gradient(145deg,var(--bg3),var(--bg)); color:var(--acc);\n  font:400 24px/1 system-ui,\"Segoe UI Symbol\",sans-serif; cursor:pointer;\n  box-shadow:0 6px 22px var(--shade),0 0 0 4px var(--glow); display:none;\n  transition:transform .15s ease, box-shadow .2s ease;\n}\n#vkx-fab:hover { transform:translateY(-2px) scale(1.04); }\n#vkx-fab:active { transform:scale(.95); }\n@media (min-width:721px){ #vkx-fab { bottom:24px; right:24px; } }\n\n/* ═════════ CỬA SỔ ═════════ */\n#vkx-win {\n  position:fixed; top:16px; right:16px; width:440px; max-width:calc(100vw - 16px);\n  max-height:min(88vh,800px); height:min(88vh,800px); z-index:2147483000;\n  display:none; flex-direction:column; overflow:hidden;\n  background:var(--bg); color:var(--txt); border-radius:18px;\n  border:1px solid color-mix(in srgb,var(--acc) 35%,var(--line));\n  box-shadow:0 24px 60px var(--shade),0 0 0 1px var(--glow),0 0 34px var(--glow);\n  font:14px/1.45 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;\n  -webkit-font-smoothing:antialiased;\n}\n#vkx-win *, #vkx-win *::before, #vkx-win *::after { box-sizing:border-box; }\n#vkx-win.open { display:flex; }\n@media (max-width:720px){\n  #vkx-win { inset:0; top:0; right:0; width:100%; max-width:none; height:100%; max-height:none; border-radius:0; border:0;\n    padding-top:env(safe-area-inset-top,0); padding-bottom:env(safe-area-inset-bottom,0); }\n}\n\n/* header */\n.vkx-hd { display:flex; align-items:center; gap:10px; padding:12px 12px 10px 14px; cursor:grab; user-select:none; -webkit-user-select:none;\n  background:linear-gradient(180deg,var(--hi),transparent); touch-action:none; }\n.vkx-hd:active { cursor:grabbing; }\n@media (max-width:720px){ .vkx-hd { cursor:default; touch-action:auto; } }\n.vkx-logo { width:34px; height:34px; border-radius:11px; display:grid; place-items:center; flex:0 0 34px;\n  background:linear-gradient(145deg,var(--acc),color-mix(in srgb,var(--acc) 55%,var(--acc2)));\n  color:var(--ink); font:400 22px/1 system-ui,\"Segoe UI Symbol\",sans-serif; box-shadow:0 4px 14px var(--glow); }\n.vkx-ttl { flex:1; min-width:0; line-height:1.15; }\n.vkx-ttl b { display:block; font-size:15px; letter-spacing:.2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.vkx-ttl span { font-size:11px; color:var(--mut); }\n.vkx-ib { width:34px; height:34px; border-radius:10px; border:1px solid var(--line); background:var(--bg2); color:var(--txt);\n  font-size:15px; cursor:pointer; display:grid; place-items:center; transition:background .15s,border-color .15s; }\n.vkx-ib:hover { border-color:var(--acc); background:var(--bg3); }\n.vkx-ib.x:hover { border-color:var(--bad); color:var(--bad); }\n\n/* segmented */\n.vkx-seg { display:flex; gap:4px; margin:2px 12px 10px; padding:4px; background:var(--bg2); border:1px solid var(--line); border-radius:13px; }\n.vkx-seg button { flex:1; border:0; background:none; color:var(--mut); font:600 14px/1 inherit; padding:10px 8px; border-radius:10px; cursor:pointer; transition:all .15s; }\n.vkx-seg button.on { background:linear-gradient(145deg,var(--acc),color-mix(in srgb,var(--acc) 60%,var(--acc2))); color:var(--ink); box-shadow:0 3px 12px var(--glow); }\n\n/* sections */\n.vkx-sec { display:none; flex:1; min-height:0; flex-direction:column; }\n.vkx-sec.on { display:flex; }\n.vkx-scroll { flex:1; min-height:0; overflow-y:auto; padding:2px 12px 28px; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--line) transparent; }\n.vkx-scroll::-webkit-scrollbar { width:7px; } .vkx-scroll::-webkit-scrollbar-thumb { background:var(--line); border-radius:6px; }\n\n/* tab con của Trợ lý */\n.vkx-tabbar { display:flex; align-items:center; gap:6px; padding:0 12px 8px; }\n#vkx-tabs { flex:1; display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; padding:2px 0; }\n#vkx-tabs::-webkit-scrollbar { display:none; }\n#vkx-tabs button { flex:0 0 auto; border:1px solid var(--line); background:var(--bg2); color:var(--mut); font:600 13px/1 inherit; padding:8px 12px; border-radius:999px; cursor:pointer; white-space:nowrap; transition:all .15s; }\n#vkx-tabs button:hover { color:var(--txt); border-color:var(--acc); }\n#vkx-tabs button.on { background:var(--acc); border-color:var(--acc); color:var(--ink); }\n#vk-rf { flex:0 0 auto; }\n\n/* toast */\n#vkx-toast { position:fixed; left:50%; bottom:26px; transform:translate(-50%,20px); z-index:2147483002; max-width:min(92vw,520px);\n  background:var(--bg2); color:var(--txt); padding:11px 16px; border-radius:12px; border:1px solid var(--line); border-left:4px solid var(--acc);\n  font:600 13px/1.4 system-ui,-apple-system,\"Segoe UI\",sans-serif; box-shadow:0 10px 30px var(--shade); opacity:0; pointer-events:none; transition:opacity .22s,transform .22s; }\n#vkx-toast.on { opacity:1; transform:translate(-50%,0); }\n\n/* ═════════ PHẦN TỬ DÙNG CHUNG ═════════ */\n#vkx-win button { font-family:inherit; }\n#vkx-win input[type=text], #vkx-win input[type=number], #vkx-win select, #vkx-win textarea {\n  font-family:inherit; font-size:14px; color:var(--txt); background:var(--bg3); border:1px solid var(--line); border-radius:9px;\n  padding:8px 10px; outline:none; min-width:0; max-width:100%; transition:border-color .15s, box-shadow .15s; color-scheme:dark; }\n#vkx-win[data-vkx-theme=\"giayCo\"] input, #vkx-win[data-vkx-theme=\"giayCo\"] select { color-scheme:light; }\n#vkx-win input:focus, #vkx-win select:focus { border-color:var(--acc); box-shadow:0 0 0 3px var(--glow); }\n#vkx-win input[type=checkbox] { width:16px; height:16px; accent-color:var(--acc); vertical-align:-3px; }\n@media (max-width:720px){ #vkx-win input[type=text], #vkx-win input[type=number], #vkx-win select { font-size:16px; }\n  .vm-row > .vm-lbl { flex-basis:76px; font-size:12px; } .vm-row > input[type=number] { padding-left:7px; padding-right:7px; } .vm-b { padding:9px 10px; } }\n\n/* ═════════ PANEL MOD (vm-*) ═════════ */\n.vm-stat { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px; }\n.vm-chip { background:var(--bg2); border:1px solid var(--line); border-radius:12px; padding:9px 11px; min-width:0; }\n.vm-chip small { display:block; color:var(--mut); font-size:11px; letter-spacing:.3px; }\n.vm-chip b { display:block; font-size:16px; margin-top:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.vm-chip.wide { grid-column:span 2; display:flex; justify-content:space-between; align-items:center; gap:10px; }\n.vm-chip.wide b { font-size:14px; margin:0; text-align:right; color:var(--acc2); }\n.vm-chip.hl b { color:var(--acc2); }\n.vm-quick { display:flex; gap:8px; margin-bottom:12px; }\n\n.vm-b { border:0; cursor:pointer; white-space:nowrap; font-weight:700; font-size:13px; padding:9px 13px; border-radius:10px;\n  color:var(--ink); background:linear-gradient(145deg,var(--acc),color-mix(in srgb,var(--acc) 65%,var(--acc2))); transition:transform .1s,filter .15s,box-shadow .15s; }\n.vm-b:hover { filter:brightness(1.08); box-shadow:0 4px 14px var(--glow); }\n.vm-b:active { transform:scale(.97); }\n.vm-b.cy { background:linear-gradient(145deg,#22b8cf,#0e7490); color:#fff; }\n.vm-b.pu { background:linear-gradient(145deg,#9b5cf6,#6d28d9); color:#fff; }\n.vm-b.gh { background:var(--bg3); color:var(--txt); border:1px solid var(--line); }\n.vm-stack .vm-b, .vm-b.full { white-space:normal; line-height:1.3; }\n.vm-b.big { flex:1; padding:12px 14px; font-size:14px; }\n.vm-b.full { width:100%; margin-top:6px; }\n.vm-b.warn { background:linear-gradient(145deg,var(--acc2),color-mix(in srgb,var(--acc2) 60%,#b45309)); color:#1c1002; }\n\n.vm-acc { background:var(--bg2); border:1px solid var(--line); border-radius:14px; margin-bottom:8px; overflow:hidden; transition:border-color .2s; }\n.vm-acc.open { border-color:color-mix(in srgb,var(--acc) 60%,var(--line)); }\n.vm-acc-h { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:12px 13px; cursor:pointer; font-weight:700; font-size:14px; user-select:none; -webkit-user-select:none; }\n.vm-acc-h:hover { background:var(--hi); }\n.vm-acc-h i { font-style:normal; width:24px; height:24px; border-radius:8px; display:grid; place-items:center; background:var(--bg3); color:var(--mut); font-size:11px; transition:transform .2s; }\n.vm-acc.open .vm-acc-h i { transform:rotate(180deg); color:var(--acc); }\n.vm-acc-b { display:none; padding:4px 13px 13px; border-top:1px solid var(--line); background:var(--bg); }\n.vm-acc.open .vm-acc-b { display:block; }\n\n.vm-row { display:flex; gap:7px; align-items:center; margin-top:8px; }\n.vm-row > .vm-lbl { flex:0 0 96px; color:var(--mut); font-size:12.5px; }\n.vm-row > input, .vm-row > select { flex:1; min-width:0; }\n.vm-stack { display:flex; flex-direction:column; gap:8px; margin-top:10px; }\n.vm-flex { display:flex; gap:8px; margin-top:8px; }\n.vm-flex > * { flex:1; }\n.vm-hint { font-size:11.5px; color:var(--mut); text-align:center; margin:6px 0; }\n.vm-mini { font-size:12.5px; color:var(--mut); padding:8px 0 4px; display:grid; grid-template-columns:1fr; gap:2px; border-bottom:1px dashed var(--line); margin-bottom:2px; }\n.vm-mini b { color:var(--acc2); } .vm-mini b.w { color:var(--txt); }\n\n.vm-sub { border:1px solid var(--line); border-radius:11px; margin-top:10px; background:var(--bg2); }\n.vm-sub > summary { list-style:none; cursor:pointer; padding:10px 12px; font-weight:600; font-size:13px; color:var(--acc); display:flex; justify-content:space-between; align-items:center; }\n.vm-sub > summary::-webkit-details-marker { display:none; }\n.vm-sub > summary::after { content:\"Mở ▾\"; font-size:11px; color:var(--mut); }\n.vm-sub[open] > summary::after { content:\"Đóng ▴\"; color:var(--acc2); }\n.vm-sub-b { padding:2px 12px 12px; border-top:1px solid var(--line); }\n\n/* dropdown vật phẩm */\n.vm-dd { margin-top:8px; }\n.vm-dd-box { display:flex; justify-content:space-between; align-items:center; gap:8px; background:var(--bg3); border:1px solid var(--line); border-radius:9px; padding:10px 12px; cursor:pointer; min-height:42px; }\n.vm-dd-box:hover { border-color:var(--acc); }\n.vm-dd-box .lb { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--mut); display:flex; align-items:center; gap:7px; }\n.vm-dd-box em { font-style:normal; font-size:11px; color:var(--acc); }\n.vm-dd-list { display:none; position:static; margin-top:6px; max-height:280px; overflow-y:auto; background:var(--bg2); border:1px solid var(--acc); border-radius:12px; box-shadow:0 16px 40px var(--shade); }\n.vm-dd-search { position:sticky; top:0; padding:8px; background:var(--bg2); border-bottom:1px solid var(--line); z-index:1; }\n.vm-dd-search input { width:100%; }\n.vktt-custom-option { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:9px 12px; cursor:pointer; border-bottom:1px solid var(--line); font-size:13px; }\n.vktt-custom-option:hover { background:var(--hi); }\n.vktt-custom-option .nm { display:flex; align-items:center; gap:7px; min-width:0; }\n.vktt-custom-option .ct { color:var(--mut); font-size:11px; white-space:nowrap; }\n.vm-q { display:inline-block; flex:0 0 auto; min-width:28px; text-align:center; font-size:10.5px; font-weight:800; padding:2px 6px; border-radius:6px; color:#0b0b0b; background:var(--q,#a1a1aa); }\n.vm-q.rb { background:linear-gradient(90deg,#ff4d4d,#ffaf40,#fffa65,#32ff7e,#18dcff,#7d5fff,#ff4d4d); background-size:300% 300%; animation:vktt-rainbow-text 3s ease infinite; }\n@keyframes vktt-rainbow-text { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }\n\n/* lưới huyệt */\n#huyet-grid-container { display:grid; gap:3px; justify-content:center; margin:6px 0; overflow-x:auto; padding-bottom:2px; }\n.vm-hy { display:flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:6px; font-size:9px; font-weight:700; cursor:pointer; user-select:none;\n  background:var(--bg3); border:1px solid var(--line); color:var(--mut); transition:all .12s; }\n.vm-hy input { display:none; }\n.vm-hy.on { background:var(--acc2); border-color:var(--acc2); color:#1c1002; box-shadow:0 0 8px var(--glow); }\n.vm-hy.dan { background:#ef4444; border-color:#b91c1c; color:#fff; cursor:default; }\n.vm-hy.void { visibility:hidden; pointer-events:none; }\n.vm-hy-err { color:var(--bad); font-size:12px; }\n\n/* linh căn */\n.vm-lc { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-top:10px; }\n.vm-lc label { display:flex; flex-direction:column; align-items:center; gap:3px; background:var(--bg3); border:1px solid var(--line); border-radius:10px; padding:7px 2px; font-size:11.5px; cursor:pointer; }\n.vm-lc label:has(input:checked) { border-color:var(--acc); background:var(--hi); }\n\n/* ═════════ TRỢ LÝ (vk-*) ═════════ */\n.vk-card { background:var(--bg2); border:1px solid var(--line); border-radius:14px; padding:12px 13px; margin:0 0 10px; }\n.vk-card h3 { margin:0 0 8px; font-size:15px; color:var(--acc); letter-spacing:.2px; }\n.vk-row { display:flex; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px dashed var(--line); }\n.vk-row:last-child { border-bottom:0; }\n.vk-row > b { text-align:right; }\n.vk-mu { color:var(--mut); }\n.vk-ok { color:var(--ok); font-weight:600; } .vk-bad { color:var(--bad); font-weight:600; }\n.vk-btn { display:inline-block; border:0; cursor:pointer; font-weight:700; font-size:14px; padding:10px 15px; margin:4px 6px 4px 0; border-radius:10px;\n  color:var(--ink); background:linear-gradient(145deg,var(--acc),color-mix(in srgb,var(--acc) 65%,var(--acc2))); transition:transform .1s,filter .15s; }\n.vk-btn:hover { filter:brightness(1.08); } .vk-btn:active { transform:scale(.97); }\n.vk-btn.sec { background:var(--bg3); color:var(--txt); border:1px solid var(--line); }\n.vk-btn:disabled { opacity:.45; cursor:not-allowed; }\n.vk-img { width:100%; max-width:480px; display:block; margin:8px auto; border-radius:10px; border:1px solid var(--line); }\n.vk-note { font-size:12px; color:var(--mut); text-align:center; margin-bottom:6px; }\n.vk-lg { display:flex; align-items:center; gap:8px; padding:3px 0; font-size:14px; }\n.vk-sw { display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:8px; color:#fff; font-weight:700; font-size:13px; flex:0 0 26px; text-shadow:0 1px 2px #0008; }\ntable.vk-t { width:100%; border-collapse:collapse; font-size:13.5px; color:var(--txt); }\ntable.vk-t th, table.vk-t td { padding:7px 5px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }\ntable.vk-t th { color:var(--acc); font-weight:700; font-size:12.5px; }\ntable.vk-t tr:last-child td { border-bottom:0; }\n.vk-bar { height:9px; background:var(--bg3); border:1px solid var(--line); border-radius:6px; overflow:hidden; margin:8px 0; }\n.vk-bar i { display:block; height:100%; width:0; background:linear-gradient(90deg,var(--acc),var(--acc2)); transition:width .15s; }\n.vk-sel { font-size:14px; padding:8px 10px; max-width:100%; }\n.vk-err { background:color-mix(in srgb,var(--bad) 12%,var(--bg2)); border:1px solid color-mix(in srgb,var(--bad) 45%,var(--line)); color:var(--txt); border-radius:12px; padding:11px 13px; }\n#vkx-win details > summary { cursor:pointer; }\n#vkx-win details.vk-card > summary { font-size:14px; }\n#vkx-win summary { color:var(--txt); }\n#vkx-win ul { color:var(--txt); }\n#vkx-win a { color:var(--acc); }\n#vkx-win hr { border:0; border-top:1px solid var(--line); }\n";

    /* ═══════════════ GIAO DIỆN CHUNG (SHELL) ═══════════════ */
    var UI = (function () {
        var THEMES = [['mucNgoc', 'Mực Ngọc'], ['tuTieu', 'Tử Tiêu'], ['giayCo', 'Giấy Cổ']];
        function ls(k, v) {
            try {
                if (v === undefined) return localStorage.getItem(k);
                localStorage.setItem(k, v);
            } catch (e) {}
            return null;
        }

        var old = document.getElementById('vkx-win');
        if (old) old.remove();
        ['vkx-fab', 'vkx-toast', 'vkx-style'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.remove();
        });

        var style = document.createElement('style');
        style.id = 'vkx-style';
        style.textContent = THEME_CSS;
        document.head.appendChild(style);

        var win = document.createElement('div');
        win.id = 'vkx-win';
        win.innerHTML =
            '<div class="vkx-hd" id="vkx-hd">' +
            '<div class="vkx-logo">☯</div>' +
            '<div class="vkx-ttl"><b>Vạn Kiếp Tu Tiên Tool</b><span>Xuất Bản Bởi Claude · Phiên Bản ' + TOOL_VER + '</span></div>' +
            '<button class="vkx-ib" id="vkx-theme" title="Đổi giao diện">🎨</button>' +
            '<button class="vkx-ib x" id="vkx-close" title="Thu gọn">✕</button>' +
            '</div>' +
            '<div class="vkx-seg"><button data-s="mod">⚡ Tu Chỉnh</button><button data-s="nl">🐾 Ngự Linh</button></div>' +
            '<div class="vkx-sec" id="vkx-sec-mod"><div class="vkx-scroll" id="vkx-mod-body"></div></div>' +
            '<div class="vkx-sec" id="vkx-sec-nl"><div class="vkx-scroll" id="vkx-nl-body"></div></div>';
        document.body.appendChild(win);

        var fab = document.createElement('button');
        fab.id = 'vkx-fab';
        fab.title = 'Mở Vạn Kiếp Tu Tiên Tool';
        fab.textContent = '☯';
        document.body.appendChild(fab);

        var toastEl = document.createElement('div');
        toastEl.id = 'vkx-toast';
        document.body.appendChild(toastEl);

        /* ---- Title Case cho giao diện ---- */
        (function () {
            var RE = /(^|[\s(\[«“\/])(\p{L})(?!\d)(?![^\s]*(?:_|\.\p{L}))/gu;
            function tc(t) { return t.replace(RE, function (m, a, b) { return a + b.toUpperCase(); }); }
            var SEL = 'h3,summary,button,th,label,option,small,.vm-lbl,.vm-acc-h span,.vkx-ttl span,#vkx-toast';
            var busy = false, timer = null;
            function pass() {
                busy = true;
                try {
                    var els = document.querySelectorAll('#vkx-win ' + SEL.split(',').join(',#vkx-win ') + ',#vkx-toast');
                    for (var i = 0; i < els.length; i++) {
                        var ch = els[i].childNodes;
                        for (var j = 0; j < ch.length; j++) {
                            if (ch[j].nodeType === 3) { var v = ch[j].nodeValue, w = tc(v); if (w !== v) ch[j].nodeValue = w; }
                        }
                    }
                } catch (e) {}
                busy = false;
            }
            function later() { if (busy || timer) return; timer = setTimeout(function () { timer = null; pass(); }, 40); }
            var mo = new MutationObserver(later);
            mo.observe(win, { childList: true, subtree: true, characterData: true });
            mo.observe(toastEl, { childList: true, subtree: true, characterData: true });
            pass();
        })();

        /* ---- theme ---- */
        var themeIdx = 0;
        (function () {
            var saved = ls('vkx_theme');
            for (var i = 0; i < THEMES.length; i++) if (THEMES[i][0] === saved) themeIdx = i;
        })();
        function applyTheme() {
            [win, fab, toastEl].forEach(function (el) { el.setAttribute('data-vkx-theme', THEMES[themeIdx][0]); });
            ls('vkx_theme', THEMES[themeIdx][0]);
        }
        applyTheme();

        /* ---- toast ---- */
        var toastTimer = null;
        function notify(msg) {
            toastEl.textContent = msg;
            toastEl.classList.add('on');
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2800);
        }

        /* ---- mở / đóng / chuyển phần ---- */
        var api = {
            win: win, fab: fab, notify: notify,
            modBody: win.querySelector('#vkx-mod-body'),
            nlBody: win.querySelector('#vkx-nl-body'),
            _section: 'mod', _secCb: null, _openCb: null
        };
        var segBtns = win.querySelectorAll('.vkx-seg button');

        api.setSection = function (name) {
            api._section = name;
            ls('vkx_sec', name);
            for (var i = 0; i < segBtns.length; i++) segBtns[i].classList.toggle('on', segBtns[i].dataset.s === name);
            win.querySelector('#vkx-sec-mod').classList.toggle('on', name === 'mod');
            win.querySelector('#vkx-sec-nl').classList.toggle('on', name === 'nl');
            if (api._secCb) api._secCb(name, win.classList.contains('open'));
        };
        api.isOpen = function () { return win.classList.contains('open'); };
        api.open = function () {
            win.classList.add('open');
            fab.style.display = 'none';
            ls('vkx_open', '1');
            if (api._openCb) api._openCb(true);
            if (api._secCb) api._secCb(api._section, true);
        };
        api.close = function () {
            win.classList.remove('open');
            fab.style.display = 'block';
            ls('vkx_open', '0');
            if (api._openCb) api._openCb(false);
        };
        api.onSection = function (fn) { api._secCb = fn; };
        api.onOpenChange = function (fn) { api._openCb = fn; };

        for (var i = 0; i < segBtns.length; i++) {
            (function (b) { b.onclick = function () { api.setSection(b.dataset.s); }; })(segBtns[i]);
        }
        win.querySelector('#vkx-close').onclick = api.close;
        fab.onclick = api.open;

        /* ---- kéo nút ☯ bằng ngón tay / chuột (nhớ vị trí) ---- */
        (function () {
            var st = null, moved = false;
            fab.style.touchAction = 'none';
            function size() { return [fab.offsetWidth || 50, fab.offsetHeight || 50]; }
            function place(x, y) {
                var s = size();
                x = Math.min(Math.max(4, x), Math.max(4, window.innerWidth - s[0] - 4));
                y = Math.min(Math.max(4, y), Math.max(4, window.innerHeight - s[1] - 4));
                fab.style.left = x + 'px'; fab.style.top = y + 'px';
                fab.style.right = 'auto'; fab.style.bottom = 'auto';
                return { x: x, y: y };
            }
            try { var sv = JSON.parse(ls('vkx_fab') || 'null'); if (sv && typeof sv.x === 'number' && typeof sv.y === 'number') place(sv.x, sv.y); } catch (e) {}
            fab.addEventListener('pointerdown', function (e) {
                var r = fab.getBoundingClientRect();
                st = { sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top };
                moved = false;
                try { fab.setPointerCapture(e.pointerId); } catch (x) {}
            });
            fab.addEventListener('pointermove', function (e) {
                if (!st) return;
                var dx = e.clientX - st.sx, dy = e.clientY - st.sy;
                if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
                moved = true;
                place(st.ox + dx, st.oy + dy);
            });
            function end() {
                if (st && moved) { var r = fab.getBoundingClientRect(); ls('vkx_fab', JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) })); fab._dragged = true; setTimeout(function () { fab._dragged = false; }, 60); }
                else if (st) { setTimeout(function () { if (!api.isOpen()) api.open(); }, 0); }
                st = null;
            }
            fab.addEventListener('pointerup', end);
            fab.addEventListener('pointercancel', end);
            fab.addEventListener('click', function (e) { if (fab._dragged) { e.stopImmediatePropagation(); e.preventDefault(); fab._dragged = false; } }, true);
            window.addEventListener('resize', function () { if (fab.style.left) { var r = fab.getBoundingClientRect(); place(r.left, r.top); } });
        })();
        win.querySelector('#vkx-theme').onclick = function () {
            themeIdx = (themeIdx + 1) % THEMES.length;
            applyTheme();
            notify('🎨 Giao diện: ' + THEMES[themeIdx][1]);
        };

        /* tránh phím gõ trong bảng kích hoạt phím tắt của game */
        ['keydown', 'keyup', 'keypress'].forEach(function (t) {
            win.addEventListener(t, function (e) { e.stopPropagation(); });
        });

        /* ---- kéo cửa sổ (chỉ máy tính; điện thoại là toàn màn hình) ---- */
        var mq = window.matchMedia('(max-width:720px)');
        var drag = null;
        var hd = win.querySelector('#vkx-hd');
        hd.addEventListener('pointerdown', function (e) {
            if (mq.matches || e.target.closest('button')) return;
            var r = win.getBoundingClientRect();
            drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
            hd.setPointerCapture(e.pointerId);
        });
        hd.addEventListener('pointermove', function (e) {
            if (!drag) return;
            var x = Math.min(Math.max(0, e.clientX - drag.dx), window.innerWidth - 80);
            var y = Math.min(Math.max(0, e.clientY - drag.dy), window.innerHeight - 60);
            win.style.left = x + 'px';
            win.style.top = y + 'px';
            win.style.right = 'auto';
        });
        function endDrag() { drag = null; }
        hd.addEventListener('pointerup', endDrag);
        hd.addEventListener('pointercancel', endDrag);
        window.addEventListener('resize', function () {
            if (mq.matches) { win.style.left = win.style.top = win.style.right = ''; }
        });

        /* ---- trạng thái ban đầu ---- */
        var sec = ls('vkx_sec');
        api.setSection(sec === 'nl' ? 'nl' : 'mod');
        if (ls('vkx_open') === '0') { win.classList.remove('open'); fab.style.display = 'block'; }
        else { win.classList.add('open'); fab.style.display = 'none'; }
        return api;
    })();

    /* ═══════════════ MODULE 1: TU CHỈNH (sửa dữ liệu qua game.store) ═══════════════ */
    var Mod = (function (UI) {
    'use strict';
    var notify = UI.notify;
    var inited = false;

    /* Hàm tiện ích gộp Object & Mảng (Tương thích 100% mọi trình duyệt & công cụ) */
    function copyObj(src) {
        var out = {};
        if (src && typeof src === 'object') {
            for (var k in src) {
                if (Object.prototype.hasOwnProperty.call(src, k)) {
                    out[k] = src[k];
                }
            }
        }
        return out;
    }

    function mergeObj(a, b) {
        var out = copyObj(a);
        if (b && typeof b === 'object') {
            for (var k in b) {
                if (Object.prototype.hasOwnProperty.call(b, k)) {
                    out[k] = b[k];
                }
            }
        }
        return out;
    }

    function uniqueStrings(arr1, arr2) {
        var seen = {};
        var out = [];
        var list = (arr1 || []).concat(arr2 || []);
        for (var i = 0; i < list.length; i++) {
            var item = list[i];
            if (item !== undefined && item !== null && item !== '' && !seen[item]) {
                seen[item] = true;
                out.push(item);
            }
        }
        return out;
    }

    function escH(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    }

    var QUALITY_COLORS = {
        1: '#a1a1aa',
        2: '#4d8b31',
        3: '#3b71ca',
        4: '#38bdf8',
        5: '#f59e0b',
        6: '#d946ef',
        7: '#f43f5e',
        8: 'rainbow',
        9: '#a855f7'
    };

    /* KHO 1502 VẬT PHẨM, 9 THỂ CHẤT, 87 KỸ PHÁP, 315 ĐAN PHƯƠNG, 20 LÃO ĐÒ & 34 THÀNH TỰU (DỮ LIỆU GAME 0.0.2) */
    var PRESET_ITEMS = {"item.ngu_cam_hi": {"name": "Ngũ Cầm Hí", "quality": 1, "cat": "Công Pháp", "desc": "Phẩm 1 · Sinh 0.5 linh lực mỗi lượt · Thân pháp +0.75 · Chiếm 2 ô lưới"}, "item.quy_tuc_cong": {"name": "Quy Tức Công", "quality": 1, "cat": "Công Pháp", "desc": "Phẩm 1 · Sinh 0.5 linh lực mỗi lượt · Kháng tâm ma +1.5% · Chiếm 2 ô lưới"}, "item.thiet_bo_sam": {"name": "Thiết Bố Sam", "quality": 1, "cat": "Công Pháp", "desc": "Phẩm 1 · Sinh 0.5 linh lực mỗi lượt · Hộ thể +0.7% · Chiếm 2 ô lưới"}, "item.phieu_phong_bo": {"name": "Phiêu Phong Bộ", "quality": 1, "cat": "Công Pháp", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.tho_nap_phap": {"name": "Thổ Nạp Pháp", "quality": 1, "cat": "Công Pháp", "desc": "Phẩm 1 · Sinh 0.5 linh lực mỗi lượt · Khí huyết +1.5% · Chiếm 1 ô lưới"}, "item.canh_kim_quyet": {"name": "Canh Kim Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Thân pháp +1 · Chiếm 3 ô lưới"}, "item.bach_luyen_quyet": {"name": "Bách Luyện Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Thần thức +1 · Chiếm 3 ô lưới"}, "item.kim_chung_trao": {"name": "Kim Chung Tráo", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.kim_cuong_chuong": {"name": "Kim Cương Chưởng", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.thanh_moc_quyet": {"name": "Thanh Mộc Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +12% · Chiếm 3 ô lưới"}, "item.trien_ti_thu": {"name": "Triền Ti Thủ", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.duong_thao_quyet": {"name": "Dưỡng Thảo Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tỉ lệ đột phá +1% · Tốc độ tu luyện +12% · Khí huyết +2% · Chiế"}, "item.huyen_thuy_quyet": {"name": "Huyền Thủy Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Chiếm 2 ô lưới"}, "item.bich_thuy_hoi_xuan": {"name": "Bích Thủy Hồi Xuân Thuật", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.liet_hoa_quyet": {"name": "Liệt Hỏa Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +13% · Khí huyết +3% · Chiếm 3 ô lưới"}, "item.on_lo_quyet": {"name": "Ôn Lô Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Khí huyết +3% · Chiếm 3 ô lưới"}, "item.liet_diem_chuong": {"name": "Liệt Diễm Chưởng", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.hoa_van_kiem_phap": {"name": "Hỏa Vân Kiếm Pháp", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.bon_thach_quyen": {"name": "Bôn Thạch Quyền", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.hau_tho_quyet": {"name": "Hậu Thổ Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Khí huyết +1% · Hộ thể +1% · Chiếm 3 ô lưới"}, "item.khai_bi_quyen": {"name": "Khai Bi Quyền", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.thach_cot_quyet": {"name": "Thạch Cốt Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Khí huyết +1% · Hộ thể +1% · Chiếm 3 ô lưới"}, "item.trong_nhac_kiem_phap": {"name": "Trọng Nhạc Kiếm Pháp", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.duong_thi_quyet": {"name": "Dưỡng Thi Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1.15 linh lực mỗi lượt · Tốc độ tu luyện +12% · Khí huyết +2% · Hộ thể +1% · Thân phá"}, "item.huyen_bang_chi": {"name": "Huyền Băng Chỉ", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.am_han_quyet": {"name": "Âm Hàn Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +13% · Chiếm 2 ô lưới"}, "item.chan_loi_quyet": {"name": "Chấn Lôi Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +14% · Chiếm 3 ô lưới"}, "item.ngu_phong_quyet": {"name": "Ngự Phong Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Thân pháp +1 · Chiếm 3 ô lưới"}, "item.dan_khi_quyet": {"name": "Dẫn Khí Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tỉ lệ đột phá +2% · Tốc độ tu luyện +12% · Chiếm 2 ô lưới"}, "item.thanh_tinh_tam_kinh": {"name": "Thanh Tịnh Tâm Kinh", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Kháng tâm ma +1% · Chiếm 3 ô lưới"}, "item.huyet_anh_chi": {"name": "Huyết Ảnh Chỉ", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.thi_huyet_quyet": {"name": "Thị Huyết Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1.15 linh lực mỗi lượt · Tốc độ tu luyện +14% · Kháng tâm ma +-10% · Chiếm 3 ô lưới"}, "item.phuc_ho_quyen": {"name": "Phục Hổ Quyền", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.kim_cang_quyet": {"name": "Kim Cang Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +20% · Hộ thể +1.5% · Thân pháp +1 · Chiếm 4"}, "item.phong_huyet_thu": {"name": "Phong Huyệt Thủ", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.thanh_van_kiem_quyet": {"name": "Thanh Vân Kiếm Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.minh_kinh_chi_thuy_quyet": {"name": "Minh Kính Chỉ Thủy Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Kháng tâm ma +3% · Thần thức +1 · Chi"}, "item.truong_xuan_cong": {"name": "Trường Xuân Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +24% · Khí huyết +5% · Chiếm 4 ô lưới"}, "item.dang_la_thu": {"name": "Đằng La Thủ", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.moc_hoa_thong_linh_quyet": {"name": "Mộc Hỏa Thông Linh Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +24% · Chiếm 4 ô lưới"}, "item.bich_lac_kinh": {"name": "Bích Lạc Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +22% · Thần thức +1 · Ch"}, "item.chi_thuy_tam_kinh": {"name": "Chỉ Thủy Tâm Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Kháng tâm ma +1% · Thần thức +2 · Chi"}, "item.ngung_thuy_phu_quyet": {"name": "Ngưng Thủy Phù Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.am_sat_quyet": {"name": "Âm Sát Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.95 linh lực mỗi lượt · Tốc độ tu luyện +24% · Kháng tâm ma +-6% · Thần thức +1 · Ch"}, "item.xuan_vu_nhuan_mach_quyet": {"name": "Xuân Vũ Nhuận Mạch Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Khí huyết +5% · Chiếm 4 ô lưới"}, "item.thi_doc_am_chuong": {"name": "Thi Độc Âm Chưởng", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.xich_duong_cong": {"name": "Xích Dương Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +20% · Khí huyết +5% · Chiếm 4 ô lưới"}, "item.huong_hoa_tam_kinh": {"name": "Hương Hỏa Tâm Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Kháng tâm ma +3% · Đạo tâm +1 · Chiếm"}, "item.xich_nham_doan_the_quyet": {"name": "Xích Nham Đoán Thể Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Khí huyết +3% · Hộ thể +1% · Chiếm 4 "}, "item.huyet_diem_ma_trao": {"name": "Huyết Diễm Ma Trảo", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.huyet_ma_nghich_mach": {"name": "Huyết Ma Nghịch Mạch Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 2.01 linh lực mỗi lượt · Tốc độ tu luyện +24% · Chiếm 4 ô lưới"}, "item.tho_linh_kinh": {"name": "Thổ Linh Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Khí huyết +3% · Hộ thể +1% · Chiếm 4 ô lưới"}, "item.ban_thach_ho_the": {"name": "Bàn Thạch Hộ Thể Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.dia_tang_tam_kinh": {"name": "Địa Tạng Tâm Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Hộ thể +1% · Kháng tâm ma +3% · Chiếm"}, "item.cuu_cung_tran_quyet": {"name": "Cửu Cung Trận Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.thach_trung_tang_kim_quyet": {"name": "Thạch Trung Tàng Kim Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Hộ thể +1% · Căn cốt +1 · Chiếm 4 ô l"}, "item.han_bang_chuong": {"name": "Hàn Băng Chưởng", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.lac_tuyet_kiem_quyet": {"name": "Lạc Tuyết Kiếm Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.cau_hon_toa": {"name": "Câu Hồn Tỏa", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.dan_loi_quyet": {"name": "Dẫn Lôi Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +20% · Thân pháp +2 · Chiếm 4 ô lưới"}, "item.loi_hoa_pha_ta_chuong": {"name": "Lôi Hỏa Phá Tà Chưởng", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.lang_phong_quyet": {"name": "Lăng Phong Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +20% · Thân pháp +2 · Chiếm 4 ô lưới"}, "item.thai_at_quy_nguyen": {"name": "Thái Ất Quy Nguyên Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +21% · Đạo tâm +1 · Chiế"}, "item.cam_long_thu": {"name": "Cầm Long Thủ", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.toa_vong_tam_kinh": {"name": "Tọa Vong Tâm Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Kháng tâm ma +1% · Ngộ tính +1 · Đạo "}, "item.su_tu_hong": {"name": "Sư Tử Hống", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.dong_bi_thiet_cot": {"name": "Đồng Bì Thiết Cốt", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.hoang_chung_nhiep_phach": {"name": "Hoàng Chung Nhiếp Phách", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.kim_cot_ngoc_tuy": {"name": "Kim Cốt Ngọc Tủy", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Khí huyết +4% · Căn cốt +2 · Chiếm 5 ô lưới"}, "item.thu_thuy_kiem_quyet": {"name": "Thu Thủy Kiếm Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.suong_nhan_ngung_than_kinh": {"name": "Sương Nhận Ngưng Thần Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Thần thức +2 · Thân pháp +2 · Chiếm 5"}, "item.kho_moc_phung_xuan_quyet": {"name": "Khô Mộc Phùng Xuân Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.van_moc_truong_sinh_quyet": {"name": "Vạn Mộc Trường Sinh Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +37% · Kháng tâm ma +7% · Chiếm 5 ô lưới"}, "item.van_duoc_tam_kinh": {"name": "Vạn Dược Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +35% · Khí huyết +7% · Chiếm 4 ô lưới"}, "item.toa_long_thu": {"name": "Tỏa Long Thủ", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.quan_trieu_kinh": {"name": "Quan Triều Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +30% · Ngộ tính +3 · Thần thức +1 · Chiếm 5 "}, "item.thuy_moc_truong_thanh_kinh": {"name": "Thủy Mộc Trường Thanh Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +35% · Khí huyết +7% · Chiếm 5 ô lưới"}, "item.thuy_hoa_tuong_te_kinh": {"name": "Thủy Hỏa Tương Tế Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +37% · Chiếm 5 ô lưới"}, "item.cuu_chuyen_huyen_hoa_cong": {"name": "Cửu Chuyển Huyền Hỏa Công", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tỉ lệ đột phá +5% · Tốc độ tu luyện +35% · Khí huyết +2% · C"}, "item.hoa_van_chuong": {"name": "Hỏa Vân Chưởng", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.xich_tuoc_phu_luc": {"name": "Xích Tước Phù Lục", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.liet_hoa_doan_cot": {"name": "Liệt Hỏa Đoán Cốt", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +30% · Khí huyết +4% · Căn cốt +2 · Chiếm 5 "}, "item.hang_ma_chuong": {"name": "Hàng Ma Chưởng", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.dia_hoa_on_lo_kinh": {"name": "Địa Hỏa Ôn Lô Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Khí huyết +4% · Thần thức +2 · Chiếm "}, "item.liet_dia_quyen": {"name": "Liệt Địa Quyền", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.hac_sat_thi_giap": {"name": "Hắc Sát Thi Giáp", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.phuc_thu_an_quyet": {"name": "Phục Thú Ấn Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.trong_son_quyet": {"name": "Trọng Sơn Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Khí huyết +4% · Hộ thể +2% · Chiếm 5 ô lưới"}, "item.phi_sa_gian_kim_kinh": {"name": "Phi Sa Giản Kim Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +35% · Ngộ tính +2 · Chi"}, "item.phan_nhac_kiem_quyet": {"name": "Phân Nhạc Kiếm Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.dia_mach_tu_linh_kinh": {"name": "Địa Mạch Tụ Linh Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tỉ lệ đột phá +5% · Tốc độ tu luyện +35% · Chiếm 5 ô lưới"}, "item.thiet_giap_thi_cong": {"name": "Thiết Giáp Thi Công", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tốc độ tu luyện +30% · Khí huyết +8% · Hộ thể +4% · Thân phá"}, "item.huyen_bang_tam_kinh": {"name": "Huyền Băng Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +35% · Kháng tâm ma +7% · Chiếm 4 ô lưới"}, "item.thanh_loi_quyet": {"name": "Thanh Lôi Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +33% · Thân pháp +2 · Ch"}, "item.loi_am_phan_tam_kinh": {"name": "Lôi Âm Phần Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tỉ lệ đột phá +2% · Tốc độ tu luyện +33% · Kháng tâm ma +6% "}, "item.hoi_phong_chuong": {"name": "Hồi Phong Chưởng", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.huyet_trao_cong": {"name": "Huyết Trảo Công", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.tai_than_tu_van_kinh": {"name": "Tài Thần Tụ Vận Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +30% · Khí vận +4 · Chiếm 5 ô lưới"}, "item.doat_nguyen_ma_kinh": {"name": "Đoạt Nguyên Ma Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tốc độ tu luyện +38% · Kháng tâm ma +-15% · Đạo tâm +-3 · Ch"}, "item.hoa_huyet_dai_phap": {"name": "Hóa Huyết Đại Pháp", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Khí huyết +-8% · Chiếm 5 ô lưới"}, "item.thai_bach_kiem_tam": {"name": "Thái Bạch Kiếm Tâm", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Đạo tâm +2 · Thân pháp +3 · Chiếm 5 ô lư"}, "item.bat_nha_tam_kinh": {"name": "Bát Nhã Tâm Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Kháng tâm ma +5% · Đạo tâm +2 · Chiếm 5 "}, "item.kim_than_phap_tuong": {"name": "Kim Thân Pháp Tướng", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.tu_la_huyet_kinh": {"name": "Tu La Huyết Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.6 linh lực mỗi lượt · Tốc độ tu luyện +55% · Khí huyết +10% · Chiếm 6 ô lưới"}, "item.kim_cuong_bat_hoai_than": {"name": "Kim Cương Bất Hoại Thân", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Tốc độ tu luyện +40% · Hộ thể +8% · Kháng tâm ma +20% · Chiếm"}, "item.thanh_van_van_kiem_quyet": {"name": "Thanh Vân Vạn Kiếm Quyết", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 6 ô lưới · Trận phái: Kiếm"}, "item.thanh_nang_duoc_kinh": {"name": "Thanh Nang Dược Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +50% · Khí huyết +3% · Thần thức +4 · Chiếm 5 ô"}, "item.tam_duong_kinh": {"name": "Tam Dương Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Tốc độ tu luyện +55% · Khí huyết +10% · Chiếm 6 ô lưới"}, "item.vinh_trieu_chuong": {"name": "Vĩnh Triều Chưởng", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.thai_thuong_huyen_thuy_kinh": {"name": "Thái Thượng Huyền Thủy Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tỉ lệ đột phá +8% · Tốc độ tu luyện +55% · Chiếm 6 ô lưới"}, "item.huyet_than_tai_tao": {"name": "Huyết Thần Tái Tạo", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.lang_ba_ngu_phong_kinh": {"name": "Lăng Ba Ngự Phong Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +50% · Hộ thể +1% · Thân pháp +4 · Chiếm 6 ô lư"}, "item.quy_hai_kinh": {"name": "Quy Hải Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tỉ lệ đột phá +7% · Tốc độ tu luyện +55% · Thần thức +3 · Chiếm"}, "item.liet_duong_kiem_dien": {"name": "Liệt Dương Kiếm Điển", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.doan_hoa_chan_kinh": {"name": "Đoán Hỏa Chân Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +50% · Thần thức +5 · Chiếm 6 ô lưới"}, "item.hoa_tho_dong_nguyen_kinh": {"name": "Hỏa Thổ Đồng Nguyên Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +55% · Khí huyết +10% · Chiếm 6 ô lưới"}, "item.hoa_phuong_niet_ban_kinh": {"name": "Hỏa Phượng Niết Bàn Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tỉ lệ đột phá +3% · Tốc độ tu luyện +45% · Khí huyết +8% · Chiế"}, "item.huyet_ha_ma_kinh": {"name": "Huyết Hà Ma Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Tốc độ tu luyện +55% · Khí huyết +10% · Kháng tâm ma +-12% · "}, "item.dan_ha_bat_diet_kinh": {"name": "Đan Hà Bất Diệt Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Tốc độ tu luyện +60% · Khí huyết +20% · Chiếm 6 ô lưới · Trận"}, "item.bat_dong_minh_vuong_kinh": {"name": "Bất Động Minh Vương Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.ngu_nhac_luyen_than_kinh": {"name": "Ngũ Nhạc Luyện Thân Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Khí huyết +6% · Hộ thể +2% · Chiếm 6 ô l"}, "item.tran_nhac_quyen": {"name": "Trấn Nhạc Quyền", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.dai_bi_chu": {"name": "Đại Bi Chú", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.tran_nhac_dinh_hon_kinh": {"name": "Trấn Nhạc Định Hồn Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Hộ thể +1% · Thần thức +4 · Chiếm 5 ô lư"}, "item.tam_nguyen_quy_nhat_cong": {"name": "Tam Nguyên Quy Nhất Công", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Tỉ lệ đột phá +6% · Tốc độ tu luyện +55% · Hộ thể +3% · Chiếm"}, "item.huyen_vu_tran_hai_kinh": {"name": "Huyền Vũ Trấn Hải Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.5 linh lực mỗi lượt · Khí huyết +30% · Hộ thể +10% · Chiếm 6 ô lưới · Trận phái: Th"}, "item.chuong_tam_loi": {"name": "Chưởng Tâm Lôi", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.thien_la_loi_tran": {"name": "Thiên La Lôi Trận", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.do_kiep_loi_kinh": {"name": "Độ Kiếp Lôi Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tỉ lệ đột phá +6% · Tốc độ tu luyện +45% · Khí huyết +4% · Chiế"}, "item.luu_van_quyet": {"name": "Lưu Vân Quyết", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +50% · Thân pháp +6 · Chiếm 5 ô lưới"}, "item.van_thu_trieu_phong": {"name": "Vạn Thú Triều Phong", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.long_tuong_ba_the": {"name": "Long Tượng Bá Thể", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.hon_nguyen_luyen_the_kinh": {"name": "Hỗn Nguyên Luyện Thể Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +44% · Khí huyết +4% · Hộ thể +2% · Căn cốt +2 "}, "item.thai_hu_duong_than_kinh": {"name": "Thái Hư Dưỡng Thần Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Kháng tâm ma +4% · Thần thức +4 · Chiếm "}, "item.nhiep_hon_dai_phap": {"name": "Nhiếp Hồn Đại Pháp", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.huyet_sat_phan_thien_cong": {"name": "Huyết Sát Phần Thiên Công", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 5 linh lực mỗi lượt · Tốc độ tu luyện +50% · Thân pháp +5 · Chiếm 6 ô lưới · Trận phá"}, "item.kim_cuong_luyen_than": {"name": "Kim Cương Luyện Thân", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +66% · Khí huyết +6% · Hộ thể +3% · Căn cốt +"}, "item.thai_thanh_tien_kinh": {"name": "Thái Thanh Tiên Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +10% · Tốc độ tu luyện +75% · Thân pháp +2 · Ch"}, "item.thien_thu_phat_chuong": {"name": "Thiên Thủ Phật Chưởng", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.tam_kiem_quyet": {"name": "Tâm Kiếm Quyết", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.thanh_de_truong_xuan_kinh": {"name": "Thanh Đế Trường Xuân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +75% · Khí huyết +15% · Chiếm 6 ô lưới"}, "item.sinh_sinh_bat_tuc": {"name": "Sinh Sinh Bất Tức", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.van_thi_doc_vu": {"name": "Vạn Thi Độc Vụ", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.huyen_quy_doan_the": {"name": "Huyền Quy Đoán Thể", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +70% · Khí huyết +8% · Hộ thể +2% · Căn cốt +"}, "item.nhuoc_thuy_huyen_kinh": {"name": "Nhược Thủy Huyền Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +4% · Tốc độ tu luyện +70% · Kháng tâm ma +6% ·"}, "item.ly_hoa_chan_luc": {"name": "Ly Hỏa Chân Lục", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +70% · Khí huyết +4% · Hộ thể +3% · Thần thức"}, "item.cuu_duong_chan_kinh": {"name": "Cửu Dương Chân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +75% · Khí huyết +14% · Chiếm 7 ô lưới"}, "item.huyen_hoang_tao_hoa_kinh": {"name": "Huyền Hoàng Tạo Hóa Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +7% · Tốc độ tu luyện +70% · Hộ thể +4% · Chiếm"}, "item.huyen_nham_chan_kinh": {"name": "Huyền Nham Chân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +66% · Khí huyết +10% · Đạo tâm +2 · Chiếm 6 "}, "item.thai_son_ap_dinh": {"name": "Thái Sơn Áp Đỉnh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.huyen_hoang_chuong": {"name": "Huyền Hoàng Chưởng", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.huyen_minh_chan_kinh": {"name": "Huyền Minh Chân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +6% · Tốc độ tu luyện +65% · Kháng tâm ma +8% ·"}, "item.cuu_u_han_ma_kinh": {"name": "Cửu U Hàn Ma Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.8 linh lực mỗi lượt · Tốc độ tu luyện +75% · Hộ thể +3% · Kháng tâm ma +-10% · Chiế"}, "item.thien_cuong_loi_quyet": {"name": "Thiên Cương Lôi Quyết", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +6% · Tốc độ tu luyện +70% · Khí huyết +4% · Th"}, "item.cuu_tieu_ngu_loi_quyet": {"name": "Cửu Tiêu Ngự Lôi Quyết", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.thanh_minh_phong_kinh": {"name": "Thanh Minh Phong Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tỉ lệ đột phá +4% · Tốc độ tu luyện +70% · Khí vận +1 · Thân "}, "item.toai_nhac_quyen": {"name": "Toái Nhạc Quyền", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.vo_tuong_chan_kinh": {"name": "Vô Tướng Chân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +70% · Kháng tâm ma +8% · Ngộ tính +2 · Đạo t"}, "item.van_hon_chu": {"name": "Vạn Hồn Chú", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.bat_diet_kim_than": {"name": "Bất Diệt Kim Thân", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.canh_kim_chan_kinh": {"name": "Canh Kim Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +100% · Hộ thể +9% · Chiếm 8 ô lưới"}, "item.huyet_ma_thien_dao": {"name": "Huyết Ma Thiên Đao", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.kien_moc_thien_kinh": {"name": "Kiến Mộc Thiên Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tỉ lệ đột phá +6% · Tốc độ tu luyện +90% · Khí huyết +10% · N"}, "item.huyen_vu_chan_kinh": {"name": "Huyền Vũ Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Khí huyết +10% · Hộ thể +3% · Căn cốt "}, "item.truong_sinh_chan_kinh": {"name": "Trường Sinh Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Khí huyết +20% · Chiếm 8 ô lưới"}, "item.chuc_dung_hoa_dien": {"name": "Chúc Dung Hỏa Điển", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Khí huyết +12% · Hộ thể +2% · Căn cốt "}, "item.dai_nhat_phat_an": {"name": "Đại Nhật Phật Ấn", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.phan_thien_chan_hoa": {"name": "Phần Thiên Chân Hỏa", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.khon_nguyen_than_kinh": {"name": "Khôn Nguyên Thần Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tỉ lệ đột phá +4% · Tốc độ tu luyện +90% · Hộ thể +6% · Đạo t"}, "item.thai_am_han_kinh": {"name": "Thái Âm Hàn Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Hộ thể +2% · Kháng tâm ma +12% · Thần "}, "item.tu_tieu_loi_dien": {"name": "Tử Tiêu Lôi Điển", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tỉ lệ đột phá +10% · Tốc độ tu luyện +90% · Khí huyết +6% · T"}, "item.thien_loi_chinh_phap": {"name": "Thiên Lôi Chính Pháp", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.con_bang_chan_quyet": {"name": "Côn Bằng Chân Quyết", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Kháng tâm ma +6% · Khí vận +2 · Thân p"}, "item.cuu_thien_cuong_phong": {"name": "Cửu Thiên Cương Phong", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.thai_co_luyen_than": {"name": "Thái Cổ Luyện Thân", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +90% · Khí huyết +12% · Căn cốt +4 · Chiếm 8 "}, "item.khai_thien_quyen": {"name": "Khai Thiên Quyền", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.ngu_to_hop_dao_quyet": {"name": "Ngũ Tổ Hợp Đạo Quyết", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +100% · Kháng tâm ma +20% · Chiếm 8 ô lưới"}, "item.nhu_lai_tang_kinh": {"name": "Như Lai Tạng Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +100% · Kháng tâm ma +15% · Đạo tâm +3 · Chiế"}, "item.thien_ma_chan_kinh": {"name": "Thiên Ma Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.8 linh lực mỗi lượt · Tốc độ tu luyện +100% · Kháng tâm ma +-15% · Thần thức +4 · C"}, "item.than_nong_bach_thao_kinh": {"name": "Thần Nông Bách Thảo Kinh", "quality": 8, "cat": "Công Pháp", "desc": "Phẩm 8 · Linh lực 5 · Tốc độ tu luyện +40% · Khí huyết +15% · Nội tại: Hái thêm dược liệu: 1 · Sinh"}, "item.yeu_hoang_huyet_kinh": {"name": "Yêu Hoàng Huyết Kinh", "quality": 8, "cat": "Công Pháp", "desc": "Phẩm 8 · Linh lực 5.5 · Tốc độ tu luyện +40% · Khí huyết +15% · Hộ thể +4% · Sinh 5.5 linh lực mỗi "}, "item.luan_hoi_chan_kinh": {"name": "Luân Hồi Chân Kinh", "quality": 8, "cat": "Công Pháp", "desc": "Phẩm 8 · Linh lực 4.5 · Tốc độ tu luyện +50% · Ngộ tính +3 · Sinh 4.5 linh lực mỗi lượt · Chiếm 5 ô"}, "item.phong_thien_an": {"name": "Phong Thiên Ấn", "quality": 8, "cat": "Công Pháp", "desc": "Phẩm 8 · Chiêu: Ngũ Tổ Phong Thiên (Khống chế; uy lực 1.1; phí linh lực 12; hồi 3 lượt) · Chiếm 5 ô"}, "item.thiet_kiem": {"name": "Thiết Kiếm", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.khai_son_dao": {"name": "Khai Sơn Đao", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.thiet_diep_giap": {"name": "Thiết Diệp Giáp", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Khí huyết +2% · Hộ thể +1% · Chiếm 1 ô lưới"}, "item.dang_bai": {"name": "Đằng Bài", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.hoa_duoc_dong": {"name": "Hỏa Dược Đồng", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.thau_cot_cham": {"name": "Thấu Cốt Châm", "quality": 1, "cat": "Pháp Khí", "desc": "Phẩm 1 · Chiếm 1 ô lưới"}, "item.am_cot_kiem": {"name": "Âm Cốt Kiếm", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.ho_tam_kinh": {"name": "Hộ Tâm Kính", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Hộ thể +3% · Chiếm 1 ô lưới"}, "item.thanh_phong_kiem": {"name": "Thanh Phong Kiếm", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.thiet_tich_truong": {"name": "Thiết Tích Trượng", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.lang_nha_chuy": {"name": "Lang Nha Chủy", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.moc_dang_tac": {"name": "Mộc Đằng Tác", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.chu_ty_vong": {"name": "Chu Ty Võng", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.huyen_thuy_chau": {"name": "Huyền Thủy Châu", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.quy_giap_thuan": {"name": "Quy Giáp Thuẫn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.thanh_tam_ngoc": {"name": "Thanh Tâm Ngọc", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Kháng tâm ma +5% · Thần thức +1 · Chiếm 1 ô lưới"}, "item.xich_viem_phu": {"name": "Xích Viêm Ấn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.hau_tho_thuan": {"name": "Hậu Thổ Thuẫn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.yeu_bi_giap": {"name": "Yêu Bì Giáp", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Khí huyết +3% · Hộ thể +2% · Chiếm 1 ô lưới"}, "item.han_bang_phu": {"name": "Hàn Băng Ấn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.han_thiet_dao": {"name": "Hàn Thiết Đao", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.bon_loi_chuy": {"name": "Bôn Lôi Chùy", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.ngu_loi_phu": {"name": "Ngũ Lôi Ấn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.truy_phong_tieu": {"name": "Truy Phong Tiêu", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.cot_thu": {"name": "Cốt Thứ", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 1 ô lưới"}, "item.tu_linh_boi": {"name": "Tụ Linh Bội", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Sinh 0.7 linh lực mỗi lượt · Tốc độ tu luyện +5% · Chiếm 1 ô lưới"}, "item.huyet_lang_chuy": {"name": "Huyết Lang Chủy", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.huyen_thiet_ho_uyen": {"name": "Huyền Thiết Hộ Uyển", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.thanh_suong_kiem": {"name": "Thanh Sương Kiếm", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.ho_cot_dao": {"name": "Hổ Cốt Đao", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thanh_lien_phien": {"name": "Thanh Liên Phiến", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.bich_lan_doc_cham": {"name": "Bích Lân Độc Châm", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.thien_chu_vong": {"name": "Thiên Chu Võng", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thanh_moc_tu_linh_chau": {"name": "Thanh Mộc Tụ Linh Châu", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.26 linh lực mỗi lượt · Tốc độ tu luyện +8% · Chiếm 2 ô lưới"}, "item.cau_hon_tac": {"name": "Câu Hồn Tác", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.liet_hoa_dao": {"name": "Liệt Hỏa Đao", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.ho_vi_phat": {"name": "Hồ Vĩ Phất", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.huyet_phach_boi": {"name": "Huyết Phách Bội", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Khí huyết +10% · Căn cốt +2 · Chiếm 2 ô lưới"}, "item.huyen_quy_thuan": {"name": "Huyền Quy Thuẫn", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.dia_sat_dinh": {"name": "Địa Sát Đinh", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.giao_can_cung": {"name": "Giao Cân Cung", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.tuyet_bang_kiem": {"name": "Tuyết Bằng Kiếm", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.loi_am_an": {"name": "Lôi Âm Ấn", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.bach_hac_vu_y": {"name": "Bạch Hạc Vũ Y", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Hộ thể +4% · Thân pháp +3 · Chiếm 2 ô lưới"}, "item.phong_hoa_phien": {"name": "Phong Hỏa Phiến", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.phan_am_moc_ngu": {"name": "Phạn Âm Mộc Ngư", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.huyen_thiet_quyen_sao": {"name": "Huyền Thiết Quyền Sáo", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.kim_cang_phap_luan": {"name": "Kim Cang Pháp Luân", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.tu_kim_bat_vu": {"name": "Tử Kim Bát Vu", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.tu_kim_phi_kiem": {"name": "Tử Kim Phi Kiếm", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.huyet_anh_dao": {"name": "Huyết Ảnh Đao", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.lien_co_no": {"name": "Liên Cơ Nỗ", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.thuong_lan_kiem": {"name": "Thương Lan Kiếm", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.pha_giap_toan": {"name": "Phá Giáp Toản", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.cuu_tiet_truc_tien": {"name": "Cửu Tiết Trúc Tiên", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.hu_cot_ma_trao": {"name": "Hủ Cốt Ma Trảo", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.thanh_moc_thuan": {"name": "Thanh Mộc Thuẫn", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.phuoc_tien_tac": {"name": "Phược Tiên Tác", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.bich_ba_linh_tan": {"name": "Bích Ba Linh Tán", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.giao_lan_giap": {"name": "Giao Lân Giáp", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Khí huyết +6% · Hộ thể +6% · Chiếm 3 ô lưới"}, "item.ngoc_lo_binh": {"name": "Ngọc Lộ Bình", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.bac_minh_han_thuong": {"name": "Bắc Minh Hàn Thương", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.giao_le_chau_lien": {"name": "Giao Lệ Châu Liên", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 1.73 linh lực mỗi lượt · Kháng tâm ma +8% · Chiếm 3 ô lưới"}, "item.ly_hoa_hoan_dao": {"name": "Ly Hỏa Hoàn Đao", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.huyet_hon_linh": {"name": "Huyết Hồn Linh", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 2 ô lưới"}, "item.huyet_sat_phien": {"name": "Huyết Sát Phiên", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.xich_diem_ho_lo": {"name": "Xích Diễm Hồ Lô", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.khai_son_chuy": {"name": "Khai Sơn Chùy", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.hau_tho_kim_cang_an": {"name": "Hậu Thổ Kim Cang Ấn", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.dia_mach_linh_chau": {"name": "Địa Mạch Linh Châu", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 1.96 linh lực mỗi lượt · Khí huyết +7% · Chiếm 3 ô lưới"}, "item.han_suong_toa": {"name": "Hàn Sương Tỏa", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.cuu_tieu_bang_kiem": {"name": "Cửu Tiêu Bằng Kiếm", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.tu_dien_thoa": {"name": "Tử Điện Thoa", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.nhiep_hon_linh": {"name": "Nhiếp Hồn Linh", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 3 ô lưới"}, "item.bat_bao_kim_chung": {"name": "Bát Bảo Kim Chung", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.o_kim_chien_giap": {"name": "Ô Kim Chiến Giáp", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Khí huyết +10% · Hộ thể +5% · Căn cốt +2 · Chiếm 4 ô lưới"}, "item.la_han_kim_chau": {"name": "La Hán Kim Châu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.phe_huyet_ma_dao": {"name": "Phệ Huyết Ma Đao", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.kim_lan_ca_sa": {"name": "Kim Lan Cà Sa", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Khí huyết +6% · Hộ thể +8% · Kháng tâm ma +5% · Chiếm 4 ô lưới"}, "item.thua_anh_kiem": {"name": "Thừa Ảnh Kiếm", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.thien_co_hap": {"name": "Thiên Cơ Hạp", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.man_hoang_cot_mau": {"name": "Man Hoang Cốt Mâu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.kim_giao_tien": {"name": "Kim Giao Tiễn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.hoi_am_thuan": {"name": "Hồi Âm Thuẫn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.thong_ty_kim_con": {"name": "Thông Tý Kim Côn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.ho_tam_noi_giap": {"name": "Hộ Tâm Nội Giáp", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Khí huyết +10% · Hộ thể +8% · Chiếm 4 ô lưới"}, "item.phu_tang_than_moc": {"name": "Phù Tang Thần Mộc", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.van_doc_phien": {"name": "Vạn Độc Phiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.bo_de_niem_chau": {"name": "Bồ Đề Niệm Châu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Sinh 2.52 linh lực mỗi lượt · Kháng tâm ma +8% · Đạo tâm +2 · Chiếm 3 ô lưới"}, "item.dao_hai_chuy": {"name": "Đảo Hải Chùy", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.thien_dien_phap_y": {"name": "Thiên Diện Pháp Y", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Hộ thể +8% · Thân pháp +6 · Chiếm 4 ô lưới"}, "item.huyen_vu_thuan": {"name": "Huyền Vũ Thuẫn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.liet_duong_than_kich": {"name": "Liệt Dương Thần Kích", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.ngung_huyet_chau": {"name": "Ngưng Huyết Châu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.xich_huy_tien": {"name": "Xích Hủy Tiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.khu_thi_linh": {"name": "Khu Thi Linh", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.ban_son_an": {"name": "Bàn Sơn Ấn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.tuc_nhuong": {"name": "Tức Nhưỡng", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.bi_hi_tran_bi": {"name": "Bí Hí Trấn Bi", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.bang_phach_than_cham": {"name": "Băng Phách Thần Châm", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.huyen_bang_bao_kinh": {"name": "Huyền Băng Bảo Kính", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.cuu_u_ma_chau": {"name": "Cửu U Ma Châu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Sinh 2.52 linh lực mỗi lượt · Hộ thể +5% · Thần thức +2 · Chiếm 3 ô lưới"}, "item.thanh_tieu_loi_truong": {"name": "Thanh Tiêu Lôi Trượng", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.loi_dinh_lenh": {"name": "Lôi Đình Lệnh", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.phong_luan_phi_hoan": {"name": "Phong Luân Phi Hoàn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.phi_lan_tieu": {"name": "Phi Lân Tiêu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.van_yeu_phien": {"name": "Vạn Yêu Phiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.liet_ho_dao": {"name": "Liệt Hổ Đao", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.kinh_hong_tien_kiem": {"name": "Kinh Hồng Tiên Kiếm", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.hang_ma_kim_xu": {"name": "Hàng Ma Kim Xử", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.phi_cuong_trao": {"name": "Phi Cương Trảo", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.kien_moc_chi": {"name": "Kiến Mộc Chi", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.dai_bi_thien_truong": {"name": "Đại Bi Thiền Trượng", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.khon_tien_thang": {"name": "Khốn Tiên Thằng", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.cuu_pham_lien_dai": {"name": "Cửu Phẩm Liên Đài", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Sinh 3.64 linh lực mỗi lượt · Tốc độ tu luyện +15% · Kháng tâm ma +8% · Chiếm 5 ô lưới"}, "item.huyen_vu_chien_giap": {"name": "Huyền Vũ Chiến Giáp", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Khí huyết +14% · Hộ thể +7% · Căn cốt +3 · Chiếm 5 ô lưới"}, "item.phan_thuy_thich": {"name": "Phân Thủy Băng Thích", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.dinh_hai_chau": {"name": "Định Hải Châu", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.huyet_ha_phien": {"name": "Huyết Hà Phiên", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.luu_ly_tien_dang": {"name": "Lưu Ly Tiên Đăng", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.cuu_long_hoa_trao": {"name": "Cửu Long Hỏa Tráo", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.ly_hoa_tien_kiem": {"name": "Ly Hỏa Tiên Kiếm", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.toan_nghe_lu": {"name": "Toan Nghê Lư", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Tốc độ tu luyện +20% · Kháng tâm ma +20% · Đạo tâm +3 · Chiếm 3 ô lưới"}, "item.lieu_nguyen_phien": {"name": "Liệu Nguyên Phiến", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.linh_lung_tran_nhac_thap": {"name": "Linh Lung Trấn Nhạc Tháp", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.huyet_hai_ma_dinh": {"name": "Huyết Hải Ma Đỉnh", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.tu_thu_tien_y": {"name": "Tử Thụ Tiên Y", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Khí huyết +12% · Hộ thể +12% · Chiếm 4 ô lưới"}, "item.thai_am_bang_luan": {"name": "Thái Âm Băng Luân", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.oanh_thien_loi_chuy": {"name": "Oanh Thiên Lôi Chùy", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 4 ô lưới"}, "item.quy_loi_co": {"name": "Quỳ Lôi Cổ", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.liet_ung_cung": {"name": "Liệt Ưng Cung", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.ba_tieu_phien": {"name": "Ba Tiêu Phiến", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.phi_liem_phong_y": {"name": "Phi Liêm Phong Y", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Hộ thể +8% · Thân pháp +8 · Chiếm 4 ô lưới"}, "item.nhiep_hon_ma_kinh": {"name": "Nhiếp Hồn Ma Kính", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Sinh 3.64 linh lực mỗi lượt · Thần thức +4 · Thân pháp +2 · Chiếm 4 ô lưới"}, "item.yeu_hoang_phien": {"name": "Yêu Hoàng Phiên", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.lang_nguyet_cau": {"name": "Lang Nguyệt Câu", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.bach_ho_dao": {"name": "Bạch Hổ Đao", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.tru_tien_kiem": {"name": "Tru Tiên Kiếm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.dai_phan_thien_chung": {"name": "Đại Phạn Thiên Chung", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.cung_ky_dao": {"name": "Cùng Kỳ Đao", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.thanh_loan_tram": {"name": "Thanh Loan Trâm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 4 ô lưới"}, "item.tu_sa_doc_cham": {"name": "Tử Sa Độc Châm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.hat_vi_tien": {"name": "Hạt Vĩ Tiên", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.tinh_dau_thuan": {"name": "Tinh Đẩu Thuẫn", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.ly_long_giap": {"name": "Ly Long Giáp", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.hoa_long_truong": {"name": "Hóa Long Trượng", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.long_huyet_thuong": {"name": "Long Huyết Thương", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.tran_hai_than_chuy": {"name": "Trấn Hải Thần Chùy", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.ngoc_tinh_binh": {"name": "Ngọc Tịnh Bình", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.hoa_loan_vu_y": {"name": "Hỏa Loan Vũ Y", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Khí huyết +20% · Hộ thể +12% · Chiếm 4 ô lưới"}, "item.hoa_lan_truong": {"name": "Hỏa Lân Trượng", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.cuu_vi_huyen_dang": {"name": "Cửu Vĩ Huyễn Đăng", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.kim_thue_bao_y": {"name": "Kim Thuế Bảo Y", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Khí huyết +12% · Hộ thể +18% · Chiếm 4 ô lưới"}, "item.van_tuong_dien": {"name": "Vạn Tướng Diện", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Kháng tâm ma +10% · Thần thức +5 · Thân pháp +14 · Chiếm 3 ô lưới"}, "item.hon_thien_lang": {"name": "Hỗn Thiên Lăng", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.hung_tam_kinh": {"name": "Hùng Tâm Kính", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Khí huyết +25% · Hộ thể +10% · Chiếm 4 ô lưới"}, "item.vien_tam_moc_ngu": {"name": "Viên Tâm Mộc Ngư", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Kháng tâm ma +24% · Thần thức +4 · Đạo tâm +8 · Chiếm 3 ô lưới"}, "item.hau_tho_than_bi": {"name": "Hậu Thổ Thần Bi", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.thien_bang_cung": {"name": "Thiên Bằng Cung", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.tu_tieu_than_kiem": {"name": "Tử Tiêu Thần Kiếm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.van_hon_phien": {"name": "Vạn Hồn Phiên", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.van_quy_phien": {"name": "Vạn Quỷ Phiên", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.kim_than_xa_loi": {"name": "Kim Thân Xá Lợi", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Sinh 4.9 linh lực mỗi lượt · Kháng tâm ma +12% · Đạo tâm +3 · Chiếm 5 ô lưới"}, "item.cuu_anh_ho": {"name": "Cửu Anh Hồ", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.hon_nguyen_chau": {"name": "Hỗn Nguyên Châu", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Sinh 4.9 linh lực mỗi lượt · Tốc độ tu luyện +30% · Kháng tâm ma +10% · Chiếm 5 ô lưới"}, "item.thao_thiet_an": {"name": "Thao Thiết Ấn", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.toai_thien_kiem": {"name": "Toái Thiên Kiếm", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Toái Thiên (Công kích; uy lực 1.4; phí linh lực 14; hồi 2 lượt) · Chiếm 4 ô lưới"}, "item.doan_thien_chien_ky": {"name": "Đoạn Thiên Chiến Kỳ", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Đoạn Thiên Lệnh (Công kích; uy lực 0.9; phí linh lực 15; hồi 3 lượt; phạm vi: Quần)"}, "item.bat_chiet_kiem": {"name": "Bất Chiết Kiếm", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Bất Chiết Trảm (Công kích; uy lực 1.3; phí linh lực 10; hồi 2 lượt) · Chiếm 4 ô lướ"}, "item.do_hon_linh": {"name": "Độ Hồn Linh", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Độ Hồn Nhiếp Phách (Khống chế; uy lực 0.9; phí linh lực 12; hồi 4 lượt) · Nội tại: "}, "item.cam_lo_tinh_binh": {"name": "Cam Lộ Tịnh Bình", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Cam Lộ Sái Tịnh (Hồi phục; uy lực 0.75; phí linh lực 8; hồi 3 lượt) · Nội tại: Tốc "}, "item.nghich_lan_thuan": {"name": "Nghịch Lân Thuẫn", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Nghịch Lân Hộ Thể (Phòng thủ; uy lực 1.25; phí linh lực 12; hồi 3 lượt; Cường hóa q"}, "item.thai_co_long_lan": {"name": "Thái Cổ Long Lân", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Khí huyết +25% · Hộ thể +8% · Chiếm 2 ô lưới · Mang được qua kiếp sau"}, "item.van_kiep_hon_dang": {"name": "Vạn Kiếp Hồn Đăng", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Chiêu: Hồn Đăng Chiếu Mệnh (Hồi phục; uy lực 0.9; phí linh lực 8; hồi 3 lượt; Hồi xuân (2 "}, "item.tu_linh_chau": {"name": "Tụ Linh Châu", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Linh lực 4.5 · Tốc độ tu luyện +30% · Nội tại: Linh khí khi bế quan: 1 · Sinh 4.5 linh lực"}, "item.tam_sinh_thach": {"name": "Tam Sinh Thạch", "quality": 8, "cat": "Pháp Khí", "desc": "Phẩm 8 · Tỉ lệ đột phá +5% · Kháng tâm ma +15% · Ngộ tính +3 · Chiếm 1 ô lưới · Mang được qua kiếp "}, "item.duong_khi_dan": {"name": "Dưỡng Khí Đan", "quality": 1, "cat": "Đan Dược", "desc": "Phẩm 1 · Tăng tốc tu luyện +25% trong 1 năm (cảnh giới Phàm Nhân)"}, "item.kim_sang_duoc": {"name": "Kim Sang Dược", "quality": 1, "cat": "Đan Dược", "desc": "Phẩm 1 · Hồi HP trong trận 12%"}, "item.thanh_vu_tra": {"name": "Thanh Vụ Linh Trà", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Tâm ma -2"}, "item.bach_hoa_tuu": {"name": "Bách Hoa Linh Tửu", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi linh lực trong trận 2"}, "item.tich_doc_dan": {"name": "Tịch Độc Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi phục thương thế (1) · Hồi HP trong trận 30%"}, "item.thanh_vu_dan": {"name": "Thanh Vụ Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Tâm ma -3 · Tăng tu vi"}, "item.tuy_ha_dan": {"name": "Túy Hà Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi HP trong trận 10% · Hồi linh lực trong trận 3"}, "item.khai_nguyen_dan": {"name": "Khai Nguyên Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Tăng tốc tu luyện +50% trong 5 năm (cảnh giới Phàm Nhân)"}, "item.trang_dam_dan": {"name": "Tráng Đảm Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi HP trong trận 15% · Bộc phát trong trận (1)"}, "item.hoi_xuan_dan": {"name": "Hồi Xuân Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi phục thương thế (1) · Hồi HP trong trận 25%"}, "item.thiet_huyet_tan": {"name": "Thiết Huyết Tán", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi phục thương thế (1)"}, "item.van_bao_tieu_hoan": {"name": "Vạn Bảo Tiểu Hoàn", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi linh lực trong trận 2"}, "item.bo_khi_dan": {"name": "Bổ Khí Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi linh lực trong trận 2"}, "item.xa_dam_hoan": {"name": "Xà Đảm Hoàn", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Tâm ma -2"}, "item.huyen_giap_cao": {"name": "Huyền Giáp Cao", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Hồi phục thương thế (1) · Hồi HP trong trận 30%"}, "item.tu_khi_dan": {"name": "Tụ Khí Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Tăng tốc tu luyện +30% trong 1 năm (cảnh giới Luyện Khí)"}, "item.boi_nguyen_dan": {"name": "Bồi Nguyên Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Tăng tốc tu luyện +30% trong 10 năm (cảnh giới Trúc Cơ)"}, "item.pha_chuong_dan": {"name": "Phá Chướng Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Phá bình cảnh: cảnh giới Trúc Cơ, 1 phần"}, "item.van_vu_co_tra": {"name": "Vân Vụ Cổ Trà", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Tâm ma -5 · Tu luyện 0.3 năm, hệ số 1.3"}, "item.bach_giai_dan": {"name": "Bách Giải Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Hồi phục thương thế (2) · Hồi HP trong trận 40%"}, "item.ngung_khi_dan": {"name": "Ngưng Khí Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Tăng tốc tu luyện +55% trong 5 năm (cảnh giới Luyện Khí)"}, "item.tram_nien_tran_nhuong": {"name": "Trăm Năm Trần Nhưỡng", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Tu luyện 0.5 năm, hệ số 1.5"}, "item.dinh_than_dan": {"name": "Định Thần Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Tâm ma -8 · Hồi linh lực trong trận 3"}, "item.bao_huyet_dan": {"name": "Bạo Huyết Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Bộc phát trong trận (2) · Gây thương thế (1)"}, "item.sinh_co_dan": {"name": "Sinh Cơ Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Hồi phục thương thế (2) · Hồi HP trong trận 40%"}, "item.thong_mach_dan": {"name": "Thông Mạch Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Mở khóa ô lưới: 1"}, "item.tay_tuy_dan": {"name": "Tẩy Tủy Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Căn cốt +5 · Đổi màu ô lưới: 1"}, "item.tu_linh_dan": {"name": "Tụ Linh Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Hồi linh lực trong trận 4"}, "item.thanh_tam_dan": {"name": "Thanh Tâm Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · +3% tỉ lệ tâm ma +15"}, "item.truc_co_dan": {"name": "Trúc Cơ Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Hỗ trợ đột phá lên Trúc Cơ +15% tỉ lệ"}, "item.bang_phach_dan": {"name": "Băng Phách Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Tăng tu vi · Tâm ma -3"}, "item.tinh_nguyen_dan": {"name": "Tinh Nguyên Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Tăng tốc tu luyện +60% trong 20 năm (cảnh giới Trúc Cơ)"}, "item.kim_lo_dan": {"name": "Kim Lộ Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Tăng tốc tu luyện +30% trong 20 năm (cảnh giới Kết Đan)"}, "item.toai_bich_dan": {"name": "Toái Bích Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Phá bình cảnh: cảnh giới Kết Đan, 1 phần"}, "item.co_co_dan": {"name": "Cố Cơ Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Dưỡng phẩm: luyện hóa nhận tu vi (cảnh giới Trúc Cơ, 3 năm), tiêu điểm lịch luyện"}, "item.tinh_phach_dan": {"name": "Tĩnh Phách Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Tâm ma -12"}, "item.loi_am_dan": {"name": "Lôi Âm Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Hồi linh lực trong trận 4 · Bộc phát trong trận (2)"}, "item.tuc_mach_cao": {"name": "Tục Mạch Cao", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Hồi ô lưới: 1"}, "item.ngung_nguyen_dan": {"name": "Ngưng Nguyên Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Hồi linh lực trong trận 6"}, "item.hoan_hon_dan": {"name": "Hoàn Hồn Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Hồi phục thương thế (3) · Hồi HP trong trận 55%"}, "item.duyen_tho_dan": {"name": "Duyên Thọ Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Thọ nguyên +50 năm"}, "item.ket_kim_dan": {"name": "Kết Kim Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Hỗ trợ đột phá lên Kết Đan +12% tỉ lệ"}, "item.uan_dan_lo": {"name": "Uẩn Đan Lộ", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Dưỡng phẩm: luyện hóa nhận tu vi (cảnh giới Kết Đan, 8 năm), tiêu điểm lịch luyện"}, "item.boi_anh_dan": {"name": "Bồi Anh Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Tăng tốc tu luyện +35% trong 100 năm (cảnh giới Nguyên Anh)"}, "item.truong_xuan_dan": {"name": "Trường Xuân Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Thọ nguyên +75 năm"}, "item.thong_huyen_dan": {"name": "Thông Huyền Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Phá bình cảnh: cảnh giới Nguyên Anh, 1 phần"}, "item.thong_than_dan": {"name": "Thông Thần Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Thần thức +8"}, "item.hoa_anh_dan": {"name": "Hóa Anh Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Hỗ trợ đột phá lên Nguyên Anh +6% tỉ lệ"}, "item.luyen_cot_dan": {"name": "Luyện Cốt Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Căn cốt +7 · Thân pháp +4"}, "item.long_ho_dan": {"name": "Long Hổ Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Tăng tốc tu luyện +60% trong 50 năm (cảnh giới Kết Đan)"}, "item.tran_hon_dan": {"name": "Trấn Hồn Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Hỗ trợ đột phá lên Nguyên Anh +5% tỉ lệ tâm ma +30"}, "item.thien_nguyen_qua": {"name": "Thiên Nguyên Quả", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · +1 phẩm căn cơ (?)"}, "item.cuu_chuyen_kim_dan": {"name": "Cửu Chuyển Kim Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Hồi phục thương thế (3) · Thọ nguyên +80 năm · Hồi HP trong trận 60%"}, "item.duong_anh_dan": {"name": "Dưỡng Anh Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Hỗ trợ đột phá lên Nguyên Anh +9% tỉ lệ tâm ma +10"}, "item.due_kim_dan": {"name": "Duệ Kim Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Hồi linh lực trong trận 6 · Bộc phát trong trận (3)"}, "item.hoi_thien_dan": {"name": "Hồi Thiên Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Hồi phục thương thế (3) · Hồi HP trong trận 65% · Hồi linh lực trong trận 6"}, "item.pha_hu_dan": {"name": "Phá Hư Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Phá bình cảnh: cảnh giới Hóa Thần, 1 phần"}, "item.uan_anh_lien": {"name": "Uẩn Anh Liên", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Dưỡng phẩm: luyện hóa nhận tu vi (cảnh giới Nguyên Anh, 20 năm), tiêu điểm lịch luyện"}, "item.duong_than_dan": {"name": "Dưỡng Thần Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Tăng tốc tu luyện +35% trong 200 năm (cảnh giới Hóa Thần)"}, "item.huyen_anh_dan": {"name": "Huyền Anh Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Tăng tốc tu luyện +65% trong 200 năm (cảnh giới Nguyên Anh)"}, "item.han_tuy_dan": {"name": "Hàn Tủy Đan", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Tăng tu vi · Tâm ma -5"}, "item.ngo_dao_tra": {"name": "Ngộ Đạo Trà", "quality": 6, "cat": "Đan Dược", "desc": "Phẩm 6 · Hỗ trợ đột phá lên Hóa Thần +4% tỉ lệ"}, "item.thai_hu_dan": {"name": "Thái Hư Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Tăng tốc tu luyện +70% trong 500 năm (cảnh giới Hóa Thần)"}, "item.tao_hoa_dan": {"name": "Tạo Hóa Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Hồi phục thương thế (3) · Căn cốt +3 · Hồi HP trong trận 70% · Hồi linh lực trong trận 8"}, "item.thuong_long_dan": {"name": "Thương Long Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Hồi HP trong trận 30% · Hồi linh lực trong trận 15"}, "item.linh_lung_dan": {"name": "Linh Lung Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Ngộ tính +8"}, "item.hoa_long_dan": {"name": "Hóa Long Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Căn cốt +10 · Thân pháp +5"}, "item.thien_nhat_dan": {"name": "Thiên Nhất Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Hỗ trợ đột phá lên Hóa Thần +6% tỉ lệ"}, "item.kim_o_dan": {"name": "Kim Ô Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Hồi HP trong trận 40% · Hồi linh lực trong trận 8 · Bộc phát trong trận (3)"}, "item.van_tho_dan": {"name": "Vạn Thọ Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Thọ nguyên +140 năm"}, "item.van_tam_dan": {"name": "Vấn Tâm Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · Hỗ trợ đột phá lên Hóa Thần +4% tỉ lệ tâm ma +40"}, "item.thien_loi_dan": {"name": "Thiên Lôi Đan", "quality": 7, "cat": "Đan Dược", "desc": "Phẩm 7 · +5% tỉ lệ +1 phẩm căn cơ (?)"}, "item.nghich_menh_dan": {"name": "Nghịch Mệnh Đan", "quality": 8, "cat": "Đan Dược", "desc": "Phẩm 8 · Thọ nguyên +300 năm · Tâm ma +5 · Bỏ qua kháng dược"}, "item.thien_dien_dan": {"name": "Thiên Diễn Đan", "quality": 8, "cat": "Đan Dược", "desc": "Phẩm 8 · Ngộ tính +6 · Thần thức +6 · Thọ nguyên +100 năm · Tâm ma +3 · Bỏ qua kháng dược"}, "item.hoa_dan_phu": {"name": "Hỏa Đạn Phù", "quality": 1, "cat": "Phù Lục", "desc": "Phẩm 1 · Tấn công trong trận: Uy: 1.5"}, "item.canh_kim_phu": {"name": "Canh Kim Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Tấn công trong trận: Uy: 3"}, "item.kim_cuong_phu": {"name": "Kim Cương Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Phòng ngự (thuẫn) 20%"}, "item.than_hanh_phu": {"name": "Thần Hành Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Tránh hiểm: 15"}, "item.truyen_am_phu": {"name": "Truyền Âm Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Truyền âm: 8"}, "item.tam_lo_phu": {"name": "Tầm Lộ Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Độ dưỡng : 2"}, "item.bua_tru_ta": {"name": "Bùa Trừ Tà", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Bộc phát trong trận (1)"}, "item.na_di_phu": {"name": "Na Di Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Dung truyen tong phu: kiểu: na_di; tầm: 100"}, "item.dinh_than_phu": {"name": "Định Thân Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Khống chế địch 1 lượt "}, "item.dan_loi_phu": {"name": "Dẫn Lôi Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Tấn công trong trận: Uy: 3.3"}, "item.phi_cham_phu": {"name": "Phi Châm Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Tấn công trong trận: Uy: 0.78; Phạm vi: Lan"}, "item.thanh_xa_phu": {"name": "Thanh Xà Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Tấn công trong trận: Uy: 0.88; Thuộc tính: Độc, Tỷ lệ: 50%, Lượt hiệu lực: 2"}, "item.thien_ti_phu": {"name": "Thiên Ti Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Khống chế địch 1 lượt "}, "item.huyen_quy_phu": {"name": "Huyền Quy Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Phòng ngự (thuẫn) 22%"}, "item.toa_hon_phu": {"name": "Tỏa Hồn Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Khống chế địch 1 lượt "}, "item.thanh_tuyen_phu": {"name": "Thanh Tuyền Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Tấn công trong trận: Uy: 1; Dạng: Hồi phục"}, "item.cuong_huyet_phu": {"name": "Cuồng Huyết Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Bộc phát trong trận (1)"}, "item.dia_don_phu": {"name": "Địa Độn Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Hỗ trợ bỏ chạy trong trận"}, "item.quy_tuc_phu": {"name": "Quy Tức Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Dung truyen tong phu: kiểu: quy_tuc; tầm: 400"}, "item.tam_bao_phu": {"name": "Tầm Bảo Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Độ dưỡng : 4"}, "item.thanh_phong_phu": {"name": "Thanh Phong Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Tấn công trong trận: Uy: 1.36"}, "item.toai_giap_phu": {"name": "Toái Giáp Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 0.88; Thuộc tính: Phá giáp, Tỷ lệ: 50%, Lượt hiệu lực: 2"}, "item.sinh_co_phu": {"name": "Sinh Cơ Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1; Dạng: Hồi phục; Thuộc tính: Hồi xuân, Tỷ lệ: 100%, Lượt hiệu l"}, "item.thuong_lang_phu": {"name": "Thương Lãng Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.02"}, "item.thuy_don_phu": {"name": "Thủy Độn Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Hỗ trợ bỏ chạy trong trận"}, "item.am_binh_phu": {"name": "Âm Binh Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.09"}, "item.kim_thiem_phu": {"name": "Kim Thiềm Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Khống chế địch 1 lượt "}, "item.liet_diem_phu": {"name": "Liệt Diễm Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.09"}, "item.nham_bich_phu": {"name": "Nham Bích Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.05; Dạng: Phòng thủ; Hộ thuẫn (lượt): 2"}, "item.huyen_bang_phu": {"name": "Huyền Băng Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 0.98"}, "item.tu_tieu_loi_phu": {"name": "Tử Tiêu Lôi Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.09"}, "item.lien_chau_loi_phu": {"name": "Liên Châu Lôi Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 0.78; Phạm vi: Lan"}, "item.toan_phong_phu": {"name": "Toàn Phong Phù", "quality": 4, "cat": "Phù Lục", "desc": "Phẩm 4 · Tấn công trong trận: Uy: 1.02"}, "item.thien_nhan_phu": {"name": "Thiên Nhận Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 0.88; Thuộc tính: Xuất huyết, Tỷ lệ: 50%, Lượt hiệu lực: 2"}, "item.pha_quan_phu": {"name": "Phá Quân Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 1.1"}, "item.thanh_lien_phu": {"name": "Thanh Liên Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 1; Dạng: Hồi phục; Thuộc tính: Hồi xuân, Tỷ lệ: 100%, Lượt hiệu l"}, "item.viem_vu_phu": {"name": "Viêm Vũ Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 0.78; Phạm vi: Lan"}, "item.bat_dong_phu": {"name": "Bất Động Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Phòng ngự (thuẫn) 22%"}, "item.khon_long_phu": {"name": "Khốn Long Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 1; Dạng: Khống chế"}, "item.thien_loi_phu": {"name": "Thiên Lôi Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 1.07"}, "item.loi_no_phu": {"name": "Lôi Nộ Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Bộc phát trong trận (2)"}, "item.cuu_tieu_phong_phu": {"name": "Cửu Tiêu Phong Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 1.05"}, "item.cuong_phong_phu": {"name": "Cuồng Phong Phù", "quality": 5, "cat": "Phù Lục", "desc": "Phẩm 5 · Tấn công trong trận: Uy: 0.62; Phạm vi: Quần"}, "item.toa_tien_phu": {"name": "Tỏa Tiên Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 1; Dạng: Khống chế; Khống chế (lượt): 2; Xác suất khống chế: 0.8"}, "item.kim_lan_doc_phu": {"name": "Kim Lân Độc Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 0.99"}, "item.hoan_sinh_phu": {"name": "Hoàn Sinh Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 1; Dạng: Hồi phục; Phạm vi: Đồng đội; Thuộc tính: Hồi xuân, Tỷ lệ"}, "item.huyen_vu_phu": {"name": "Huyền Vũ Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 1.05; Dạng: Phòng thủ; Hộ thuẫn (lượt): 2"}, "item.tam_muoi_hoa_phu": {"name": "Tam Muội Hỏa Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 0.88; Thuộc tính: Thiêu đốt, Tỷ lệ: 60%, Lượt hiệu lực: 2"}, "item.tran_quy_phu": {"name": "Trấn Quỷ Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 0.97"}, "item.luu_tinh_phu": {"name": "Lưu Tinh Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 0.78; Phạm vi: Lan"}, "item.tuyet_vuc_phu": {"name": "Tuyết Vực Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Tấn công trong trận: Uy: 0.62; Phạm vi: Quần"}, "item.thai_hu_don_phu": {"name": "Thái Hư Độn Phù", "quality": 6, "cat": "Phù Lục", "desc": "Phẩm 6 · Hỗ trợ bỏ chạy trong trận"}, "item.tram_than_phu": {"name": "Trảm Thần Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 1.08"}, "item.tao_hoa_phu": {"name": "Tạo Hóa Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 1.05; Dạng: Hồi phục; Thuộc tính: Hồi xuân, Tỷ lệ: 100%, Lượt hiệ"}, "item.thuy_lao_phu": {"name": "Thủy Lao Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 1; Dạng: Khống chế; Khống chế (lượt): 2; Xác suất khống chế: 0.8"}, "item.diem_hai_phu": {"name": "Diệm Hải Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 0.62; Phạm vi: Quần"}, "item.thien_cuong_phu": {"name": "Thiên Cương Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 1.05; Dạng: Phòng thủ; Phạm vi: Đồng đội; Hộ thuẫn (lượt): 2"}, "item.cuu_thien_loi_phu": {"name": "Cửu Thiên Lôi Phù", "quality": 7, "cat": "Phù Lục", "desc": "Phẩm 7 · Tấn công trong trận: Uy: 0.78; Phạm vi: Lan"}, "item.cuu_u_hoang_hoa": {"name": "Cửu U Hoàng Hỏa", "quality": 8, "cat": "Dị Hỏa", "desc": "Phẩm 8 · Dị hỏa cấp 24 · Mang được qua kiếp sau"}, "item.can_khon_gioi": {"name": "Càn Khôn Giới", "quality": 8, "cat": "Trữ Vật", "desc": "Phẩm 8 · Trữ vật: 60 · Mang được qua kiếp sau"}, "item.tu_bao_bon": {"name": "Tụ Bảo Bồn", "quality": 8, "cat": "Trữ Vật", "desc": "Phẩm 8 · Trữ vật: 20 · Nội tại: Giá mua: 0.9; Giá bán: 1.1; Nhìn ra hàng thật giả: 1"}, "item.hon_nguyen_dan_dinh": {"name": "Hỗn Nguyên Đan Đỉnh", "quality": 8, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 8 · Dụng cụ cho: Luyện đan · Nội tại: Luyện đan thêm 1 viên: 1"}, "item.thai_hu_chu": {"name": "Thái Hư Chu", "quality": 8, "cat": "Phương Tiện", "desc": "Phẩm 8 · Đi lại (số lần): 6 · Tầm hoạt động: 420 · Vượt biên: có · Bỏ chạy: 50% · Phục kích: 50% · "}, "item.thanh_van_kiem_phoi": {"name": "Thanh Vân Kiếm Phôi", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Phôi kiếm cổ dùng rèn pháp kiếm"}, "item.tung_yen_mac": {"name": "Tùng Yên Mặc", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Mực thỏi luyện từ khói thông trăm năm, văn nhân Đại Ung mài để viết sớ dâng Tổ miếu."}, "item.ngu_to_te_dinh": {"name": "Ngũ Tổ Tế Đỉnh", "quality": 6, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 6 · Cổ đỉnh tế lễ của Ngũ Tổ thượng cổ"}, "item.giao_tieu_sa": {"name": "Giao Tiêu Sa", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Lụa mỏng như khói, nhúng nước nhấc lên vẫn khô."}, "item.thiet_thuoc_bi": {"name": "Thiết Thuộc Bì", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Da yêu thú dày cứng như sắt"}, "item.liet_duong_dang_du": {"name": "Liệt Dương Đăng Du", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Dầu thắp đèn đỏ ở ngưỡng cửa vùng quan ải, cháy cả đêm không khói, gió không tắt."}, "item.bang_tam_ti": {"name": "Băng Tàm Ti", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Tơ của tằm ăn lá dâu mọc dưới tuyết, cầm lâu buốt tới tận xương."}, "item.bang_nguyen_co_tien": {"name": "Băng Nguyên Cổ Tiền", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Đồng tiền đúc từ thuở Trung Châu chưa chìm, người Bắc Minh đào được dưới băng cả rổ."}, "item.hoa_diep_dang": {"name": "Hỏa Diệp Đằng", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Dây leo lá lửa dùng luyện đan"}, "item.ky_nam_tram": {"name": "Kỳ Nam Trầm", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Lõi trầm kết trăm năm trong thân dó bị sét đánh, đen bóng, nặng chìm nước."}, "item.linh_ngu": {"name": "Linh Ngư", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Cá linh bơi trong suối linh khí"}, "item.tran_chau": {"name": "Trân Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Ngọc trai linh khí dưới đáy biển"}, "item.den_dong_co": {"name": "Đèn Đồng Cổ", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Cổ đăng bằng đồng xanh ẩn chứa bí lực"}, "item.tram_huong": {"name": "Trầm Hương Miếu", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Gỗ trầm hương linh mộc định tâm an thần"}, "item.lo_dan": {"name": "Lộ Dẫn", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Giấy thông hành của trạm dịch, có triện đỏ của quan phủ."}, "item.co_thu_tan_quyen": {"name": "Tàn Quyển Cổ Thư", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Mấy chục trang sách cũ mối gặm, chép lời bàn về khí mạch của một người đọc sách đời trước."}, "item.on_co_dan": {"name": "Ôn Cơ Đan", "quality": 2, "cat": "Đan Dược", "desc": "Phẩm 2 · Đan xanh nhạt, ấm như hòn đá phơi nắng."}, "item.bo_khuyet_dan": {"name": "Bổ Khuyết Đan", "quality": 3, "cat": "Đan Dược", "desc": "Phẩm 3 · Đan vàng đục, mặt có vân như đất ruộng khô gặp mưa."}, "item.hoan_nguyen_dan": {"name": "Hoàn Nguyên Đan", "quality": 4, "cat": "Đan Dược", "desc": "Phẩm 4 · Đan màu hổ phách, trong lõi có một đốm sáng chậm rãi xoay."}, "item.bo_thien_dan": {"name": "Bổ Thiên Đan", "quality": 5, "cat": "Đan Dược", "desc": "Phẩm 5 · Đan năm màu, cầm lâu thấy lòng bàn tay như có mạch đập."}, "item.huyen_vu_lenh": {"name": "Huyền Vũ Lệnh", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Thẻ đồng khắc rùa đen của Bắc Minh."}, "item.van_bao_thong_hanh": {"name": "Vạn Bảo Thông Hành", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Thẻ ngà đóng ấn Vạn Bảo Thương Hội."}, "item.huyet_linh_chi": {"name": "Huyết Linh Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Nấm linh chi đỏ thẫm đại bổ huyết khí"}, "item.thanh_tam_thao": {"name": "Thanh Tâm Thảo", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Cỏ thanh tâm nguyên liệu luyện đan cơ bản"}, "item.bang_phach_lien": {"name": "Băng Phách Liên", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Dây chuyền băng phách thanh tâm"}, "item.xich_tinh_qua": {"name": "Xích Tinh Quả", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Quả đỏ lấp lánh như sao lửa"}, "item.han_thiet": {"name": "Hàn Thiết", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Quặng sắt lạnh nơi băng nguyên"}, "item.son_sam": {"name": "Sơn Sâm", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Nhân sâm núi già bổ khí huyết"}, "item.thiet_khoang": {"name": "Thiết Khoáng", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Quặng sắt cơ bản để luyện khí"}, "item.tu_kim": {"name": "Tử Kim", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Kim loại tím quý hiếm dùng đúc kiếm"}, "item.van_nien_ban_dao": {"name": "Vạn Niên Bàn Đào", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Tiên quả Bàn Đào vạn năm tăng đại thọ nguyên"}, "item.cuu_thien_bat_tu_thao": {"name": "Cửu Thiên Bất Tử Thảo", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Tiên thảo cải tử hoàn sinh nơi cửu thiên"}, "item.sa_can_thao": {"name": "Sa Căn Thảo", "quality": 1, "cat": "Linh Dược", "desc": "Phẩm 1 · Rễ cỏ đào sâu ba thước dưới cát mới thấy, nhai chát như vỏ cây."}, "item.bach_cot_hoa": {"name": "Bạch Cốt Hoa", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Hoa mọc trên xương trắng nơi cổ chiến trường"}, "item.mach_hoa_thao": {"name": "Mạch Hoa Thảo", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Linh thảo mọc cạnh mạch địa hỏa"}, "item.ha_diep_suong": {"name": "Hà Diệp Sương", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Sương sớm đọng trên lá sen linh"}, "item.thuy_tien_can": {"name": "Thủy Tiên Căn", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Rễ cây thủy tiên ngàn năm chứa thủy linh khí"}, "item.hoa_mac_dang": {"name": "Hỏa Mạc Đằng", "quality": 2, "cat": "Linh Dược", "desc": "Phẩm 2 · Dây leo đỏ như gân trâu, bò lan trên đá nóng giữa trưa."}, "item.kim_mach_dao": {"name": "Kim Mạch Đạo", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Bảo đao chém đứt kinh mạch"}, "item.mang_huyet_hoa": {"name": "Mãng Huyết Hoa", "quality": 2, "cat": "Linh Dược", "desc": "Phẩm 2 · Hoa đỏ nở quanh hang đại xà, nhụy rỉ nhựa tanh như máu."}, "item.tung_tam_chi": {"name": "Tùng Tâm Chi", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Nấm mọc ở lõi gốc thông ngàn năm, chặt cây ra mới thấy."}, "item.co_moc_tam": {"name": "Cổ Mộc Tâm", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Trái tim cây cổ thụ ngàn năm"}, "item.kim_tue_mach": {"name": "Kim Tuệ Mạch", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mạch quặng vàng linh khí dồi dào"}, "item.loi_sa_hoa": {"name": "Lôi Sa Hoa", "quality": 4, "cat": "Dị Hỏa", "desc": "Phẩm 4 · Linh hỏa cát sấm nơi sa mạc"}, "item.tu_nham_hoa": {"name": "Tử Nham Hoa", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Hoa tím mọc trên vách đá hiểm trở"}, "item.tram_uyen_tao": {"name": "Trầm Uyên Tảo", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Rong linh dưới đáy vực sâu"}, "item.van_nien_tung_chi": {"name": "Vạn Niên Tùng Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Nhựa thông vạn năm kết tinh thành hổ phách"}, "item.cuu_khuc_hoang_tinh": {"name": "Cửu Khúc Hoàng Tinh", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Hoàng tinh chín khúc bồi bổ căn cốt"}, "item.giao_chau_lien": {"name": "Giao Châu Liên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chuỗi vòng kết từ minh châu dưới biển"}, "item.nhat_luan_hoa": {"name": "Nhật Luân Hoa", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Pháp bảo hình bánh xe mặt trời"}, "item.cuu_tue_linh_dao": {"name": "Cửu Tuệ Linh Đạo", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Lúa linh chín bông kết hạt ngọc"}, "item.mang_hon_chi": {"name": "Mãng Hồn Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Linh chi hấp thu tinh hồn cự mãng"}, "item.loi_kiep_truc": {"name": "Lôi Kiếp Trúc", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Thân trúc từng hứng chịu thiên lôi"}, "item.han_ngoc_sam": {"name": "Hàn Ngọc Sâm", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Nhân sâm ngọc lạnh dưỡng âm"}, "item.u_minh_lan": {"name": "U Minh Lan", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Hoa lan nở nơi u minh âm khí"}, "item.xich_long_qua": {"name": "Xích Long Quả", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Linh quả đỏ rực mang huyết khí hỏa long"}, "item.van_tai_tuyet_lien": {"name": "Vạn Tái Tuyết Liên", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Sen tuyết vạn năm nở trên đỉnh băng sơn"}, "item.long_tien_thao": {"name": "Long Tiên Thảo", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Linh thảo thấm nước bọt chân long"}, "item.thai_tue": {"name": "Thái Tuế", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Nhục linh chi vạn năm tăng đại thọ nguyên và khí huyết"}, "item.bich_trieu_linh_tao": {"name": "Bích Triều Linh Tảo", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Linh tảo biển sâu chứa thủy linh tinh thuần"}, "item.thien_loi_moc_tam": {"name": "Thiên Lôi Mộc Tâm", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Lõi gỗ cổ thụ ẩn chứa thiên lôi chi lực"}, "item.niet_ban_hoa": {"name": "Niết Bàn Hoa", "quality": 6, "cat": "Dị Hỏa", "desc": "Phẩm 6 · Dị hỏa tái sinh từ tro tàn niết bàn"}, "item.bang_tam_thanh_lien": {"name": "Băng Tâm Thánh Liên", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Sen xanh băng tâm thanh lọc tâm ma"}, "item.hoang_trung_ly": {"name": "Hoàng Trung Lý", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Tiên quả thượng cổ chín một lần mỗi vạn năm"}, "item.thien_ngoai_van_thiet": {"name": "Thiên Ngoại Vẫn Thiết", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Thần thiết rơi xuống từ ngoài chín tầng trời"}, "item.canh_kim_tinh": {"name": "Canh Kim Tinh", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Tinh hoa Canh Kim cực kỳ sắc bén"}, "item.ngu_sac_than_thach": {"name": "Ngũ Sắc Thần Thạch", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Đá thần năm màu Nữ Oa vá trời"}, "item.thien_nien_ha_thu_o": {"name": "Thiên Niên Hà Thủ Ô", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Củ hà thủ ô nghìn năm đã mọc thành hình người, có đủ tay chân."}, "item.huyet_bo_de": {"name": "Huyết Bồ Đề", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Trái Bồ Đề thấm máu thánh tăng, đại bổ căn cơ"}, "item.tu_van_linh_chi": {"name": "Tử Vân Linh Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Nấm linh chi mây tím ngàn năm"}, "item.long_tu_thao": {"name": "Long Tu Thảo", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Cỏ râu rồng quý hiếm nơi thâm sơn"}, "item.han_nguyet_que": {"name": "Hàn Nguyệt Quế", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Nhánh quế cung trăng ngưng tụ hàn khí"}, "item.cuu_diep_kiem_thao": {"name": "Cửu Diệp Kiếm Thảo", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Linh thảo chín lá sắc bén như kiếm ý"}, "item.that_khieu_linh_ngau": {"name": "Thất Khiếu Linh Ngẫu", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Củ sen linh bảy lỗ tái tạo nhục thân"}, "item.bang_tuy_chi": {"name": "Băng Tủy Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Nấm linh chi mọc trên băng tủy"}, "item.hoa_long_thao": {"name": "Hóa Long Thảo", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Linh thảo mang long khí dùng luyện Hóa Long Đan"}, "item.kim_o_qua": {"name": "Kim Ô Quả", "quality": 6, "cat": "Linh Dược", "desc": "Phẩm 6 · Linh quả ẩn chứa thái dương chân hỏa"}, "item.kien_moc_qua": {"name": "Kiến Mộc Quả", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Trái của thần thụ Kiến Mộc thông thiên"}, "item.thien_nhat_chan_thuy": {"name": "Thiên Nhất Chân Thủy", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Giọt chân thủy khởi nguyên của trời đất"}, "item.tuyet_long_sam": {"name": "Tuyết Long Sâm", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Bảo sâm hóa hình rồng tuyết vạn năm"}, "item.than_huyet_dang": {"name": "Thần Huyết Đằng", "quality": 7, "cat": "Linh Dược", "desc": "Phẩm 7 · Dây leo ẩn chứa thần huyết thượng cổ"}, "item.phu_but_pham": {"name": "Trúc Hào Bút", "quality": 1, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 1 · Cán trúc, ngòi lông dê, ông từ nào cũng có một cây."}, "item.phu_but_hoang": {"name": "Lang Hào Bút", "quality": 2, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 2 · Ngòi lông gáy sói yêu, cứng mà đàn hồi, giữ được linh lực trong nét."}, "item.phu_but_huyen": {"name": "Hạc Vũ Phù Bút", "quality": 3, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 3 · Ngòi kết từ lông cánh hạc tiên, cán ngọc xanh."}, "item.phu_but_dia": {"name": "Tử Ngọc Phù Bút", "quality": 4, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 4 · Cán tạc từ một khối tử ngọc, ngòi tẩm máu giao long."}, "item.phu_but_thien": {"name": "Bồ Đề Phù Bút", "quality": 6, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 6 · Thiên cấp phù bút họa phù ngưng tụ thiên địa linh uy"}, "item.phu_but_tien": {"name": "Lôi Mộc Phù Bút", "quality": 7, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 7 · Bút tiên vẽ phù thông thiên đạt địa"}, "item.chu_sa": {"name": "Chu Sa", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Mực chu sa dùng vẽ linh phù"}, "item.phu_chi": {"name": "Phù Chỉ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Giấy vàng chuyên dụng để chế phù"}, "item.yeu_huyet_mac": {"name": "Yêu Huyết Mặc", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mực pha chế từ tinh huyết đại yêu dùng vẽ phù cao cấp"}, "item.dp_quy_tuc_phu": {"name": "Quy Tức Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Quy Tức Phù"}, "item.dp_na_di_phu": {"name": "Na Di Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Na Di Phù"}, "item.dp_hoa_dan_phu": {"name": "Hỏa Đạn Phù Phương", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức chế phù: Hỏa Đạn Phù"}, "item.dp_bua_tru_ta": {"name": "Bùa Trừ Tà Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Bùa trừ tà"}, "item.dp_canh_kim_phu": {"name": "Canh Kim Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Canh Kim Phù"}, "item.dp_dan_loi_phu": {"name": "Dẫn Lôi Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Dẫn Lôi Phù"}, "item.dp_dinh_than_phu": {"name": "Định Thân Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Định Thân Phù"}, "item.dp_kim_cuong_phu": {"name": "Kim Cương Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Kim Cương Phù"}, "item.dp_than_hanh_phu": {"name": "Thần Hành Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Thần Hành Phù"}, "item.dp_truyen_am_phu": {"name": "Truyền Âm Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Truyền Âm Phù"}, "item.dp_tam_lo_phu": {"name": "Tầm Lộ Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Tầm Lộ Phù"}, "item.dp_thanh_phong_phu": {"name": "Thanh Phong Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Thanh Phong Phù"}, "item.dp_thien_ti_phu": {"name": "Thiên Ti Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Thiên Ti Phù"}, "item.dp_huyen_quy_phu": {"name": "Huyền Quy Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Huyền Quy Phù"}, "item.dp_dia_don_phu": {"name": "Địa Độn Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Địa Độn Phù"}, "item.dp_huyen_bang_phu": {"name": "Huyền Băng Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Huyền Băng Phù"}, "item.dp_tu_tieu_loi_phu": {"name": "Tử Tiêu Lôi Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Tử Tiêu Lôi Phù"}, "item.dp_kim_thiem_phu": {"name": "Kim Thiềm Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức vẽ Kim Thiềm Phù"}, "item.dp_cuu_tieu_phong_phu": {"name": "Cửu Tiêu Phong Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Cửu Tiêu Phong Phù"}, "item.dp_pha_quan_phu": {"name": "Phá Quân Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Phá Quân Phù"}, "item.dp_bat_dong_phu": {"name": "Bất Động Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế tác Bất Động Phù"}, "item.dp_kim_lan_doc_phu": {"name": "Kim Lân Độc Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức vẽ Kim Lân Độc Phù"}, "item.dp_canh_kim_phu_nha": {"name": "Canh Kim Phù Phương (Nanh Lợn)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Canh Kim Phù"}, "item.dp_dinh_than_phu_diep": {"name": "Định Thân Phù Phương (Điệp Phấn)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Định Thân Phù"}, "item.dp_na_di_phu_sa": {"name": "Na Di Phù Phương (Sa Linh)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Na Di Phù"}, "item.dp_dia_don_phu_vu": {"name": "Địa Độn Phù Phương (Vụ Tinh)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Địa Độn Phù"}, "item.dp_huyen_bang_phu_chau": {"name": "Huyền Băng Phù Phương (Băng Phách Châu)", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Huyền Băng Phù"}, "item.dp_thuong_lang_phu": {"name": "Thương Lãng Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Thương Lãng Phù"}, "item.dp_liet_diem_phu": {"name": "Liệt Diễm Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Liệt Diễm Phù"}, "item.dp_toan_phong_phu": {"name": "Toàn Phong Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Toàn Phong Phù"}, "item.dp_thien_loi_phu": {"name": "Thiên Lôi Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Thiên Lôi Phù"}, "item.dp_toa_hon_phu": {"name": "Tỏa Hồn Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Tỏa Hồn Phù"}, "item.dp_am_binh_phu": {"name": "Âm Binh Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Âm Binh Phù"}, "item.dp_tam_bao_phu": {"name": "Tầm Bảo Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Tầm Bảo Phù"}, "item.dp_tran_quy_phu": {"name": "Trấn Quỷ Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức vẽ Trấn Quỷ Phù"}, "item.dp_phi_cham_phu": {"name": "Phi Châm Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Phi Châm Phù"}, "item.dp_thanh_xa_phu": {"name": "Thanh Xà Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Thanh Xà Phù"}, "item.dp_thanh_tuyen_phu": {"name": "Thanh Tuyền Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Thanh Tuyền Phù"}, "item.dp_cuong_huyet_phu": {"name": "Cuồng Huyết Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Cuồng Huyết Phù"}, "item.dp_lien_chau_loi_phu": {"name": "Liên Châu Lôi Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Liên Châu Lôi Phù"}, "item.dp_toai_giap_phu": {"name": "Toái Giáp Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Toái Giáp Phù"}, "item.dp_nham_bich_phu": {"name": "Nham Bích Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Nham Bích Phù"}, "item.dp_sinh_co_phu": {"name": "Sinh Cơ Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Sinh Cơ Phù"}, "item.dp_thuy_don_phu": {"name": "Thủy Độn Phù Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức chế phù: Thủy Độn Phù"}, "item.dp_viem_vu_phu": {"name": "Viêm Vũ Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Viêm Vũ Phù"}, "item.dp_cuong_phong_phu": {"name": "Cuồng Phong Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Cuồng Phong Phù"}, "item.dp_thien_nhan_phu": {"name": "Thiên Nhận Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Thiên Nhận Phù"}, "item.dp_khon_long_phu": {"name": "Khốn Long Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Khốn Long Phù"}, "item.dp_thanh_lien_phu": {"name": "Thanh Liên Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Thanh Liên Phù"}, "item.dp_loi_no_phu": {"name": "Lôi Nộ Phù Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức chế phù: Lôi Nộ Phù"}, "item.dp_luu_tinh_phu": {"name": "Lưu Tinh Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Lưu Tinh Phù"}, "item.dp_tuyet_vuc_phu": {"name": "Tuyết Vực Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Tuyết Vực Phù"}, "item.dp_tam_muoi_hoa_phu": {"name": "Tam Muội Hỏa Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Tam Muội Hỏa Phù"}, "item.dp_toa_tien_phu": {"name": "Tỏa Tiên Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Tỏa Tiên Phù"}, "item.dp_huyen_vu_phu": {"name": "Huyền Vũ Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Huyền Vũ Phù"}, "item.dp_hoan_sinh_phu": {"name": "Hoàn Sinh Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Hoàn Sinh Phù"}, "item.dp_thai_hu_don_phu": {"name": "Thái Hư Độn Phù Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức chế phù: Thái Hư Độn Phù"}, "item.dp_tram_than_phu": {"name": "Trảm Thần Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Trảm Thần Phù"}, "item.dp_cuu_thien_loi_phu": {"name": "Cửu Thiên Lôi Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Cửu Thiên Lôi Phù"}, "item.dp_diem_hai_phu": {"name": "Diệm Hải Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Diệm Hải Phù"}, "item.dp_thuy_lao_phu": {"name": "Thủy Lao Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Thủy Lao Phù"}, "item.dp_thien_cuong_phu": {"name": "Thiên Cương Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Thiên Cương Phù"}, "item.dp_tao_hoa_phu": {"name": "Tạo Hóa Phù Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức chế phù: Tạo Hóa Phù"}, "item.dia_tam_hoa": {"name": "Địa Tâm Hỏa", "quality": 3, "cat": "Dị Hỏa", "desc": "Phẩm 3 · Lửa đỏ sẫm múc từ khe nứt sâu dưới lòng đất, nhốt trong bình đá."}, "item.cuu_u_minh_hoa": {"name": "Cửu U Minh Hỏa", "quality": 4, "cat": "Dị Hỏa", "desc": "Phẩm 4 · Ngọn lửa xanh lạnh như nước giếng, sinh nơi âm khí tụ trăm năm."}, "item.tam_muoi_chan_hoa": {"name": "Tam Muội Chân Hỏa", "quality": 5, "cat": "Dị Hỏa", "desc": "Phẩm 5 · Chân hỏa đạo gia tinh luyện vạn vật"}, "item.huyen_bang_diem": {"name": "Huyền Băng Diễm", "quality": 4, "cat": "Dị Hỏa", "desc": "Phẩm 4 · Lửa màu lam trắng, cháy mà đóng sương quanh miệng bình."}, "item.canh_kim_diem": {"name": "Canh Kim Diễm", "quality": 4, "cat": "Dị Hỏa", "desc": "Phẩm 4 · Ngọn lửa trắng bạc ánh như thép mới mài, mép lửa sắc như lưỡi kiếm."}, "item.hau_tho_hoa": {"name": "Hậu Thổ Hỏa", "quality": 4, "cat": "Dị Hỏa", "desc": "Phẩm 4 · Lửa vàng đất đặc quánh như dung nham, nặng tới mức bình ngọc phải ôm bằng hai tay."}, "item.tu_loi_hoa": {"name": "Tử Lôi Hỏa", "quality": 5, "cat": "Dị Hỏa", "desc": "Phẩm 5 · Ngọn lửa mang sức mạnh sấm sét tím"}, "item.cot_linh_lanh_hoa": {"name": "Cốt Linh Lãnh Hỏa", "quality": 5, "cat": "Dị Hỏa", "desc": "Phẩm 5 · Lửa lạnh thấu xương sinh ra từ cực địa"}, "item.cuong_phong_hoa": {"name": "Cương Phong Hỏa", "quality": 5, "cat": "Dị Hỏa", "desc": "Phẩm 5 · Lửa xanh nhạt xoáy tròn như cơn lốc nhỏ nhốt trong bình, vang tiếng gió rít không dứt."}, "item.thai_duong_chan_hoa": {"name": "Thái Dương Chân Hỏa", "quality": 6, "cat": "Dị Hỏa", "desc": "Phẩm 6 · Chân hỏa mặt trời chí dương chí cương"}, "item.niet_ban_phuong_hoa": {"name": "Niết Bàn Phượng Hỏa", "quality": 6, "cat": "Dị Hỏa", "desc": "Phẩm 6 · Ngọn lửa bất tử của Phượng Hoàng niết bàn"}, "item.cuu_thien_huyen_bang_hoa": {"name": "Cửu Thiên Huyền Băng Hỏa", "quality": 7, "cat": "Dị Hỏa", "desc": "Phẩm 7 · Dị hỏa chí hàn thiêu đốt cả nguyên thần"}, "item.moc_khoi_hach": {"name": "Mộc Khôi Hạch", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lõi của mộc nhân khôi lỗi"}, "item.dong_khoi_hach": {"name": "Đồng Khôi Hạch", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Lõi của khôi lỗi đồng"}, "item.thi_khoi_hach": {"name": "Thi Khôi Hạch", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Lõi kết tinh trong cơ thể thi khôi"}, "item.co_khoi_tan_giap": {"name": "Cổ Khôi Tàn Giáp", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mảnh giáp vỡ của chiến khôi thượng cổ"}, "item.co_khoi_hach": {"name": "Cổ Khôi Hạch", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Lõi năng lượng của khôi lỗi cổ đại"}, "item.khoi_loi_do": {"name": "Khôi Lỗi Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Huyền Thiết Hộ Uyển"}, "item.thien_co_khoi_pho": {"name": "Thiên Cơ Khôi Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Oanh Thiên Lôi Chùy"}, "item.thu_hoan": {"name": "Thú Hoàn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Vòng sắt khắc phù đeo vào cổ yêu thú, chủ niệm chú thì vòng siết lại."}, "item.ngu_thu_lenh": {"name": "Ngự Thú Lệnh", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Thẻ gỗ mun khắc đầu thú, thổi vào lỗ ở chuôi ra tiếng tai người không nghe được."}, "item.co_trung_mau": {"name": "Cổ Trùng Mẫu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Con cổ mẹ ngủ trong ống tre bịt sáp, nuôi bằng máu thì đẻ ra cổ con."}, "item.luyen_thi_phu": {"name": "Luyện Thi Phù", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Phù vàng viết bằng mực trộn máu, dán lên trán xác là xác đứng dậy theo lệnh."}, "item.khi_lo_pham": {"name": "Thạch Đỉnh", "quality": 1, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 1 · Đỉnh đá ong nhỏ, kèm cái bễ da trâu gấp được."}, "item.khi_lo_hoang": {"name": "Thiết Đỉnh", "quality": 2, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 2 · Đỉnh gang đúc liền khối, lòng đỉnh sâu như cái giếng."}, "item.khi_lo_huyen": {"name": "Xích Diễm Đỉnh", "quality": 5, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 5 · Huyền cấp khí lô nung chảy kim thiết bậc cao"}, "item.khi_lo_dia": {"name": "Địa Mạch Đỉnh", "quality": 4, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 4 · Đỉnh đồng đen to bằng chum, thân khắc cả một bức địa mạch đồ."}, "item.khi_lo_thien": {"name": "Cửu Diệu Đỉnh", "quality": 5, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 5 · Đỉnh cổ ba chân đào lên từ cát, quanh bụng khảm chín viên đá sao."}, "item.khi_lo_tien": {"name": "Thái Sơ Đỉnh", "quality": 7, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 7 · Tiên thiên khí lô rèn đúc thần khí chí bảo"}, "item.dp_thiet_kiem": {"name": "Thiết Kiếm Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Đồ phổ rèn đúc Thiết Kiếm"}, "item.dp_thanh_phong_kiem": {"name": "Thanh Phong Kiếm Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Thanh Phong Kiếm"}, "item.dp_han_thiet_dao": {"name": "Hàn Thiết Đao Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Hàn Thiết Đao"}, "item.dp_lang_nha_chuy": {"name": "Lang Nha Chủy Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Lang Nha Chủy"}, "item.dp_yeu_bi_giap": {"name": "Yêu Bì Giáp Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Yêu Bì Giáp"}, "item.dp_chu_ty_vong": {"name": "Chu Ty Võng Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Chu Ty Võng"}, "item.dp_huyen_quy_thuan": {"name": "Huyền Quy Thuẫn Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Huyền Quy Thuẫn"}, "item.dp_thanh_suong_kiem": {"name": "Thanh Sương Kiếm Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Thanh Sương Kiếm"}, "item.dp_ho_vi_phat": {"name": "Hồ Vĩ Phất Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Hồ Vĩ Phất"}, "item.dp_giao_can_cung": {"name": "Giao Cân Cung Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Giao Cân Cung"}, "item.dp_bach_hac_vu_y": {"name": "Bạch Hạc Vũ Y Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Bạch Hạc Vũ Y"}, "item.dp_tuyet_bang_kiem": {"name": "Tuyết Bằng Kiếm Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Tuyết Bằng Kiếm"}, "item.dp_ho_cot_dao": {"name": "Hổ Cốt Đao Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Hổ Cốt Đao"}, "item.dp_tu_kim_phi_kiem": {"name": "Tử Kim Phi Kiếm Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Tử Kim Phi Kiếm"}, "item.dp_giao_lan_giap": {"name": "Giao Lân Giáp Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Giao Lân Giáp"}, "item.dp_thuong_lan_kiem": {"name": "Thương Lan Kiếm Cổ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Thương Lan Kiếm"}, "item.dp_van_yeu_phien": {"name": "Vạn Yêu Phiên Cổ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Vạn Yêu Phiên"}, "item.dp_phuoc_tien_tac": {"name": "Phược Tiên Tác Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Phược Tiên Tác"}, "item.dp_pha_giap_toan": {"name": "Phá Giáp Toản Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Phá Giáp Toản"}, "item.dp_giao_le_chau_lien": {"name": "Giao Lệ Châu Liên Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Đồ phổ chế tác Giao Lệ Châu Liên"}, "item.dp_thong_ty_kim_con": {"name": "Thông Tý Kim Côn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thông Tý Kim Côn"}, "item.dp_huyen_vu_thuan": {"name": "Huyền Vũ Thuẫn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Huyền Vũ Thuẫn"}, "item.dp_liet_ho_dao": {"name": "Liệt Hổ Đao Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện bảo: Liệt Hổ Đao"}, "item.dp_hoa_long_truong": {"name": "Hóa Long Trượng Cổ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Hỏa Long Trượng"}, "item.dp_hat_vi_tien": {"name": "Hạt Vĩ Tiên Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Đồ phổ luyện chế Hạt Vĩ Tiên"}, "item.dp_thien_bang_cung": {"name": "Thiên Bằng Cung Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Thiên Băng Cung"}, "item.dp_cuu_vi_huyen_dang": {"name": "Cửu Vĩ Huyễn Đăng Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ chế tác Cửu Vĩ Huyền Đăng"}, "item.dp_dan_lo_dia": {"name": "Địa Hỏa Đan Lô Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Địa Hỏa đan lô"}, "item.dp_phu_but_dia": {"name": "Tử Ngọc Phù Bút Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Tử Ngọc Phù Bút"}, "item.dp_dan_lo_thien": {"name": "Cửu Long Đan Lô Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Cửu Long đan lô"}, "item.dp_phu_but_thien": {"name": "Bồ Đề Phù Bút Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Bồ Đề Phù Bút"}, "item.dp_dan_lo_tien": {"name": "Thái Thượng Đan Lô Cổ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện bảo: Thái Thượng đan lô"}, "item.dp_phu_but_tien": {"name": "Lôi Mộc Phù Bút Cổ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện bảo: Lôi Mộc Phù Bút"}, "item.dp_khi_lo_pham": {"name": "Thạch Đỉnh Đồ Phổ", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện bảo: Thạch đỉnh"}, "item.dp_khi_lo_hoang": {"name": "Thiết Đỉnh Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Thiết đỉnh"}, "item.dp_khi_lo_huyen": {"name": "Xích Diễm Đỉnh Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Xích Diễm đỉnh"}, "item.dp_khi_lo_dia": {"name": "Địa Mạch Đỉnh Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Địa Mạch đỉnh"}, "item.dp_khi_lo_thien": {"name": "Cửu Diệu Đỉnh Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Cửu Diệu đỉnh"}, "item.dp_khi_lo_tien": {"name": "Thái Sơ Đỉnh Cổ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện bảo: Thái Sơ đỉnh"}, "item.dp_dan_lo_dat": {"name": "Đan Lô Đất Nung Đồ Phổ", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện bảo: Đan lô đất nung"}, "item.dp_dan_lo_dong": {"name": "Đồng Đan Lô Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Đồng đan lô"}, "item.dp_dan_lo_huyen": {"name": "Tử Văn Đan Lô Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Tử Văn đan lô"}, "item.dp_phu_but_pham": {"name": "Trúc Hào Bút Đồ Phổ", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện bảo: Trúc Hào Bút"}, "item.dp_phu_but_hoang": {"name": "Lang Hào Bút Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Lang Hào Bút"}, "item.dp_phu_but_huyen": {"name": "Hạc Vũ Phù Bút Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Hạc Vũ Phù Bút"}, "item.dp_pha_giap_toan_giac": {"name": "Phá Giáp Toản Đồ Phổ (Kim Giác)", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Phá Giáp Toản"}, "item.dp_linh_lung_thap_nha": {"name": "Linh Lung Trấn Nhạc Tháp Đồ Phổ (Cự Tượng Nha)", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ chế tác bảo tháp Linh Lung"}, "item.dp_linh_lung_thap_quy": {"name": "Linh Lung Trấn Nhạc Tháp Đồ Phổ (Bối Sơn Quy Giáp)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Linh Lung Trấn Nhạc Tháp"}, "item.dp_than_hanh_ngoa_bao": {"name": "Thần Hành Ngoa Đồ Phổ (Da Báo)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Thần Hành Ngoa"}, "item.dp_phu_but_thien_bao": {"name": "Bồ Đề Phù Bút Đồ Phổ (Lôi Văn Báo Bì)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Bồ Đề Phù Bút"}, "item.dp_van_doc_phien": {"name": "Vạn Độc Phiên Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Vạn Độc Phiên"}, "item.dp_quy_giap_thuan_ngac": {"name": "Quy Giáp Thuẫn Đồ Phổ (Vảy Cá Sấu)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Quy Giáp Thuẫn"}, "item.dp_khi_lo_dia_du": {"name": "Địa Mạch Đỉnh Đồ Phổ (Kình Du)", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Địa Mạch đỉnh"}, "item.dp_huyen_vu_thuan_ngac": {"name": "Huyền Vũ Thuẫn Đồ Phổ (Huyền Ngạc Giáp)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Huyền Vũ Thuẫn"}, "item.dp_phu_but_hoang_tho": {"name": "Phù Bút Đồ Phổ (Lông Thỏ Ngọc)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Lang Hào Bút"}, "item.dp_bich_ba_linh_tan": {"name": "Bích Ba Linh Tán Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Bích Ba Linh Tán"}, "item.dp_luu_van_chu": {"name": "Lưu Vân Chu Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Lưu Vân Chu"}, "item.dp_tu_kim_phi_kiem_nha": {"name": "Tử Kim Phi Kiếm Đồ Phổ (Thực Thiết Nha)", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Tử Kim Phi Kiếm"}, "item.dp_moc_dang_tac": {"name": "Mộc Đằng Tác Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Mộc Đằng Tác"}, "item.dp_bich_lan_doc_cham": {"name": "Bích Lân Độc Châm Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Bích Lân Độc Châm"}, "item.dp_nhiep_hon_linh": {"name": "Nhiếp Hồn Linh Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Nhiếp Hồn Linh"}, "item.dp_thanh_moc_thuan": {"name": "Thanh Mộc Thuẫn Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Thanh Mộc Thuẫn"}, "item.dp_phu_tang_than_moc": {"name": "Phù Tang Thần Mộc Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Phù Tang Thần Mộc"}, "item.dp_hau_tho_thuan_tuy": {"name": "Hậu Thổ Thuẫn Đồ Phổ (Thạch Tủy)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Hậu Thổ Thuẫn"}, "item.dp_ban_son_an": {"name": "Bàn Sơn Ấn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Bàn Sơn Ấn"}, "item.dp_dan_lo_huyen_dong": {"name": "Tử Văn Đan Lô Đồ Phổ (Cổ Đồng Tinh)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Tử Văn đan lô"}, "item.dp_thua_anh_kiem": {"name": "Thừa Ảnh Kiếm Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thừa Ảnh Kiếm"}, "item.dp_hoi_am_thuan": {"name": "Hồi Âm Thuẫn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Hồi Âm Thuẫn"}, "item.dp_hau_tho_kim_cang_an": {"name": "Hậu Thổ Kim Cang Ấn Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Hậu Thổ Kim Cang Ấn"}, "item.dp_dia_sat_dinh": {"name": "Địa Sát Đinh Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Địa Sát Đinh"}, "item.dp_huyet_anh_dao": {"name": "Huyết Ảnh Đao Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Huyết Ảnh Đao"}, "item.dp_khu_thi_linh": {"name": "Khu Thi Linh Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Khu Thi Linh"}, "item.dp_thien_dien_phap_y": {"name": "Thiên Diện Pháp Y Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thiên Diện Pháp Y"}, "item.dp_ho_tam_noi_giap": {"name": "Hộ Tâm Nội Giáp Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Hộ Tâm Nội Giáp"}, "item.dp_ly_hoa_hoan_dao": {"name": "Ly Hỏa Hoàn Đao Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Ly Hỏa Hoàn Đao"}, "item.dp_phi_cuong_trao": {"name": "Phi Cương Trảo Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Đồ phổ luyện chế Phi Cương Trảo"}, "item.dp_huyet_ha_phien": {"name": "Huyết Hà Phiên Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Huyết Hà Phiên"}, "item.dp_van_quy_phien": {"name": "Vạn Quỷ Phiên Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Vạn Quỷ Phiên"}, "item.dp_xich_huy_tien": {"name": "Xích Hủy Tiên Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Xích Hủy Tiên"}, "item.dp_bi_hi_tran_bi": {"name": "Bí Hí Trấn Bi Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Bí Hí Trấn Bi"}, "item.dp_phi_lan_tieu": {"name": "Phi Lân Tiêu Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Phi Lân Tiêu"}, "item.dp_lieu_nguyen_phien": {"name": "Liệu Nguyên Phiến Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Liệu Nguyên Phiến"}, "item.dp_quy_loi_co": {"name": "Quỳ Lôi Cổ Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ chế tác Quỳ Lôi Cổ"}, "item.dp_toan_nghe_lu": {"name": "Toan Nghê Lư Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Toan Nghê Lư"}, "item.dp_phi_liem_phong_y": {"name": "Phi Liêm Phong Y Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Phi Liêm Phong Y"}, "item.dp_cuu_anh_ho": {"name": "Cửu Anh Hồ Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Cửu Anh Hồ"}, "item.dp_cung_ky_dao": {"name": "Cùng Kỳ Đao Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Cùng Kỳ Đao"}, "item.dp_thao_thiet_an": {"name": "Thao Thiết Ấn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thao Thiết Ấn"}, "item.dp_ly_long_giap": {"name": "Ly Long Giáp Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Ly Long Giáp"}, "item.dp_hoa_lan_truong": {"name": "Hỏa Lân Trượng Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Hỏa Lân Trượng"}, "item.dp_tinh_dau_thuan": {"name": "Tinh Đẩu Thuẫn Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Tinh Đẩu Thuẫn"}, "item.dp_hoa_loan_vu_y": {"name": "Hỏa Loan Vũ Y Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Hỏa Loan Vũ Y"}, "item.dp_thanh_loan_tram": {"name": "Thanh Loan Trâm Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thanh Loan Trâm"}, "item.dp_lang_nguyet_cau": {"name": "Lang Nguyệt Câu Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Lăng Nguyệt Câu"}, "item.dp_van_tuong_dien": {"name": "Vạn Tướng Diện Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Vạn Tướng Diện"}, "item.dp_long_huyet_thuong": {"name": "Long Huyết Thương Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Long Huyết Thương"}, "item.dp_phu_dieu_si": {"name": "Phù Diêu Sí Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Phù Diêu Sí"}, "item.dp_hung_tam_kinh": {"name": "Hùng Tâm Kính Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Hùng Tâm Kính"}, "item.dp_bach_ho_dao": {"name": "Bạch Hổ Đao Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Bạch Hổ Đao"}, "item.dp_tu_sa_doc_cham": {"name": "Tử Sa Độc Châm Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Tử Sa Độc Châm"}, "item.dp_vien_tam_moc_ngu": {"name": "Viên Tâm Mộc Ngư Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Viên Tâm Mộc Ngư"}, "item.dp_kim_thue_bao_y": {"name": "Kim Thuế Bảo Y Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Kim Thuế Bảo Y"}, "item.dp_liet_ung_cung": {"name": "Liệt Ưng Cung Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Liệt Ưng Cung"}, "item.dp_thon_kim_dai": {"name": "Thôn Kim Đại Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thôn Kim Đại"}, "item.dp_cuu_pham_lien_dai_thiem": {"name": "Cửu Phẩm Liên Đài Đồ Phổ (Thiềm Châu)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Cửu Phẩm Liên Đài"}, "item.dp_tu_thu_tien_y_chu": {"name": "Tử Thụ Tiên Y Đồ Phổ (Vạn Ti Chu Nang)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Tử Thụ Tiên Y"}, "item.dp_dinh_hai_chau_ca": {"name": "Định Hải Châu Đồ Phổ (Hải Ca Châu)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Định Hải Châu"}, "item.dp_hoi_xuan_dan": {"name": "Hồi Xuân Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Hồi Xuân Đan"}, "item.dp_bo_khi_dan": {"name": "Bổ Khí Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Bổ Khí Đan"}, "item.dp_sinh_co_dan": {"name": "Sinh Cơ Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Sinh Cơ Đan"}, "item.dp_tu_linh_dan": {"name": "Tụ Linh Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Tụ Linh Đan"}, "item.dp_bao_huyet_dan": {"name": "Bạo Huyết Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bạo Huyết Đan"}, "item.dp_truc_co_dan": {"name": "Trúc Cơ Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Trúc Cơ Đan"}, "item.dp_hoi_xuan_dan_thuy": {"name": "Hồi Xuân Đan Phương (Sương Sen)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Hồi Xuân Đan"}, "item.dp_bo_khi_dan_cot": {"name": "Bổ Khí Đan Phương (Cốt Hoa)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Bổ Khí Đan"}, "item.dp_bao_huyet_dan_mac": {"name": "Bạo Huyết Đan Phương (Mạc Đằng)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bạo Huyết Đan"}, "item.dp_kim_sang_duoc": {"name": "Kim Sang Dược Phương", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện đan: Kim Sang Dược"}, "item.dp_thong_mach_dan": {"name": "Thông Mạch Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Thông Mạch Đan"}, "item.dp_tay_tuy_dan": {"name": "Tẩy Tủy Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Tẩy Tủy Đan"}, "item.dp_thanh_tam_dan": {"name": "Thanh Tâm Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Thanh Tâm Đan"}, "item.dp_tuc_mach_cao": {"name": "Tục Mạch Cao Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Tục Mạch Cao"}, "item.dp_hoan_hon_dan": {"name": "Hoàn Hồn Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Hoàn Hồn Đan"}, "item.dp_ngung_nguyen_dan": {"name": "Ngưng Nguyên Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Ngưng Nguyên Đan"}, "item.dp_duyen_tho_dan": {"name": "Duyên Thọ Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Duyên Thọ Đan"}, "item.dp_ket_kim_dan": {"name": "Kết Kim Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Kết Kim Đan"}, "item.dp_duong_anh_dan": {"name": "Dưỡng Anh Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Dưỡng Anh Đan"}, "item.dp_cuu_chuyen_kim_dan": {"name": "Cửu Chuyển Kim Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Cửu Chuyển Kim Đan"}, "item.dp_pha_chuong_dan": {"name": "Phá Chướng Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Phá Chướng Đan"}, "item.dp_toai_bich_dan": {"name": "Toái Bích Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Toái Bích Đan"}, "item.dp_thong_huyen_dan": {"name": "Thông Huyền Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Thông Huyền Đan"}, "item.dp_pha_hu_dan": {"name": "Phá Hư Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện đan: Phá Hư Đan"}, "item.dp_on_co_dan": {"name": "Ôn Cơ Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Ôn Cơ Đan"}, "item.dp_bo_khuyet_dan": {"name": "Bổ Khuyết Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bổ Khuyết Đan"}, "item.dp_hoan_nguyen_dan": {"name": "Hoàn Nguyên Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Hoàn Nguyên Đan"}, "item.dp_bo_thien_dan": {"name": "Bổ Thiên Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Bổ Thiên Đan"}, "item.dan_lo_dat": {"name": "Đan Lô Đất Nung", "quality": 1, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 1 · Lò đất của thầy lang, nung lửa than."}, "item.dan_lo_dong": {"name": "Đồng Đan Lô", "quality": 2, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 2 · Lò đồng ba chân khắc vân mây, đan sư phường thị hay dùng."}, "item.dan_lo_huyen": {"name": "Tử Văn Đan Lô", "quality": 5, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 5 · Huyền cấp đan lô ổn định hỏa hầu"}, "item.dan_lo_dia": {"name": "Địa Hỏa Đan Lô", "quality": 4, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 4 · Lò đồng đen đúc liền tử kim, đáy khoét rãnh dẫn địa hỏa."}, "item.dan_lo_thien": {"name": "Cửu Long Đan Lô", "quality": 6, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 6 · Thiên cấp đan lô tăng cao tỷ lệ ra đan thượng phẩm"}, "item.dan_lo_tien": {"name": "Thái Thượng Đan Lô", "quality": 7, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 7 · Tiên thiên đan lô luyện chế thần đan cực phẩm"}, "item.dp_tich_doc_dan": {"name": "Tịch Độc Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Tịch Độc Đan"}, "item.dp_trang_dam_dan": {"name": "Tráng Đảm Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Tráng Đảm Đan"}, "item.dp_thanh_vu_dan": {"name": "Thanh Vụ Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Thanh Vụ Đan"}, "item.dp_tuy_ha_dan": {"name": "Túy Hà Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Túy Hà Đan"}, "item.dp_bach_giai_dan": {"name": "Bách Giải Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bách Giải Đan"}, "item.dp_dinh_than_dan": {"name": "Định Thần Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Định Thần Đan"}, "item.dp_bang_phach_dan": {"name": "Băng Phách Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Băng Phách Đan"}, "item.dp_duong_khi_dan": {"name": "Dưỡng Khí Đan Phương", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện đan: Dưỡng Khí Đan"}, "item.dp_khai_nguyen_dan": {"name": "Khai Nguyên Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Khai Nguyên Đan"}, "item.dp_tu_khi_dan": {"name": "Tụ Khí Đan Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Tụ Khí Đan"}, "item.dp_ngung_khi_dan": {"name": "Ngưng Khí Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Ngưng Khí Đan"}, "item.dp_boi_nguyen_dan": {"name": "Bồi Nguyên Đan Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bồi Nguyên Đan"}, "item.dp_tinh_nguyen_dan": {"name": "Tinh Nguyên Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Tinh Nguyên Đan"}, "item.dp_kim_lo_dan": {"name": "Kim Lộ Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Kim Lộ Đan"}, "item.dp_long_ho_dan": {"name": "Long Hổ Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Long Hổ Đan"}, "item.dp_boi_anh_dan": {"name": "Bồi Anh Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Bồi Anh Đan"}, "item.dp_huyen_anh_dan": {"name": "Huyền Anh Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện đan: Huyền Anh Đan"}, "item.dp_duong_than_dan": {"name": "Dưỡng Thần Đan Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Phương thuốc luyện chế Dưỡng Thần Đan"}, "item.dp_thai_hu_dan": {"name": "Thái Hư Đan Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức luyện đan: Thái Hư Đan"}, "item.dp_loi_am_dan": {"name": "Lôi Âm Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Lôi Âm Đan"}, "item.dp_tinh_phach_dan": {"name": "Tĩnh Phách Đan Phương", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện đan: Tĩnh Phách Đan"}, "item.dp_luyen_cot_dan": {"name": "Luyện Cốt Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Phương thuốc luyện chế Luyện Cốt Đan"}, "item.dp_truong_xuan_dan": {"name": "Trường Xuân Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Phương thuốc luyện chế Trường Xuân Đan"}, "item.dp_thong_than_dan": {"name": "Thông Thần Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Thông Thần Đan"}, "item.dp_tran_hon_dan": {"name": "Trấn Hồn Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Trấn Hồn Đan"}, "item.dp_hoa_anh_dan": {"name": "Hóa Anh Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Hóa Anh Đan"}, "item.dp_hoi_thien_dan": {"name": "Hồi Thiên Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Hồi Thiên Đan"}, "item.dp_han_tuy_dan": {"name": "Hàn Tủy Đan Phương", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Phương thuốc luyện chế Hàn Tủy Đan"}, "item.dp_due_kim_dan": {"name": "Duệ Kim Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Duệ Kim Đan"}, "item.dp_thuong_long_dan": {"name": "Thương Long Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Thương Long Đan"}, "item.dp_kim_o_dan": {"name": "Kim Ô Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Kim Ô Đan"}, "item.dp_van_tho_dan": {"name": "Vạn Thọ Đan Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Phương thuốc luyện chế Vạn Thọ Đan"}, "item.dp_tao_hoa_dan": {"name": "Tạo Hóa Đan Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Phương thuốc luyện chế Tạo Hóa Đan"}, "item.dp_hoa_long_dan": {"name": "Hóa Long Đan Phương", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức luyện đan: Hóa Long Đan"}, "item.dp_van_tam_dan": {"name": "Vấn Tâm Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Vấn Tâm Đan"}, "item.dp_thien_nhat_dan": {"name": "Thiên Nhất Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Thiên Nhất Đan"}, "item.dp_linh_lung_dan": {"name": "Linh Lung Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Linh Lung Đan"}, "item.dp_thien_loi_dan": {"name": "Thiên Lôi Đan Phương", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Phương thuốc luyện chế Thiên Lôi Đan"}, "item.dp_bach_giai_dan_giac": {"name": "Bách Giải Đan Phương (Tê Giác)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Bách Giải Đan"}, "item.dp_bo_khi_dan_mat": {"name": "Bổ Khí Đan Phương (Phong Mật)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Bổ Khí Đan"}, "item.dp_hoi_xuan_dan_dia": {"name": "Hồi Xuân Đan Phương (Đỉa Dịch)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Hồi Xuân Đan"}, "item.dp_thong_mach_dan_giap": {"name": "Thông Mạch Đan Phương (Vảy Tê Tê)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Thông Mạch Đan"}, "item.dp_khai_nguyen_dan_nhung": {"name": "Khai Nguyên Đan Phương (Lộc Nhung)", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện đan: Khai Nguyên Đan"}, "item.dp_dinh_than_dan_kinh": {"name": "Định Thần Đan Phương (Gương Cổ)", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện đan: Định Thần Đan"}, "item.dp_thong_than_dan_tuy": {"name": "Thông Thần Đan Phương (Ngọc Tủy)", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện đan: Thông Thần Đan"}, "item.truy_phong_ngoa": {"name": "Truy Phong Ngoa", "quality": 1, "cat": "Phương Tiện", "desc": "Phẩm 1 · Đôi giày vải đế gai, mũi giày thêu hai đạo phù gió."}, "item.than_hanh_ngoa": {"name": "Thần Hành Ngoa", "quality": 2, "cat": "Phương Tiện", "desc": "Phẩm 2 · Giày da hươu, lót đế khắc trận văn, phải rót linh lực vào mới chạy."}, "item.thanh_phong_diep": {"name": "Thanh Phong Diệp", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Lá cây thanh phong chứa phong linh khí"}, "item.luu_van_chu": {"name": "Lưu Vân Chu", "quality": 4, "cat": "Phương Tiện", "desc": "Phẩm 4 · Phi chu gỗ trầm dài hai trượng, mạn thuyền khắc mây trôi."}, "item.thanh_bang_si": {"name": "Thanh Bằng Sí", "quality": 4, "cat": "Phương Tiện", "desc": "Phẩm 4 · Cánh chim Thanh Bằng phi hành"}, "item.kim_bang_si": {"name": "Kim Bằng Sí", "quality": 5, "cat": "Phương Tiện", "desc": "Phẩm 5 · Cánh Kim Sí Đại Bằng tốc độ cực nhanh"}, "item.con_bang_si": {"name": "Côn Bằng Sí", "quality": 6, "cat": "Phương Tiện", "desc": "Phẩm 6 · Đôi cánh Côn Bằng vượt biển mây"}, "item.dp_thanh_bang_si": {"name": "Thanh Bằng Sí Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Thanh Bằng Sí"}, "item.dp_kim_bang_si": {"name": "Kim Bằng Sí Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Kim Bằng Sí"}, "item.dp_con_bang_si": {"name": "Côn Bằng Sí Cổ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Đồ phổ luyện chế Côn Bằng Sí"}, "item.phu_dieu_si": {"name": "Phù Diêu Sí", "quality": 7, "cat": "Phương Tiện", "desc": "Phẩm 7 · Cánh thần cưỡi gió chín vạn dặm"}, "item.nhan_cu": {"name": "Nhẫn Sắt Cũ", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Chiếc nhẫn gỉ sét, bên trong dường như có thứ gì đó đang ngủ."}, "item.manh_ngoi_trung_chau": {"name": "Mảnh Ngói Trung Châu", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Di vật cổ xưa từ Trung Châu bị chìm"}, "item.do_gia": {"name": "Đồ Giả", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Đồ giả mua lầm."}, "item.vat_la_phu_bui": {"name": "Vật Lạ Phủ Bụi", "quality": 1, "cat": "Khác", "desc": "Phẩm 1 · Một món bọc bụi dày cả tấc, gõ vào nghe đục, chủ sạp cũng không nhớ nhặt được ở đâu."}, "item.tru_vat_dai": {"name": "Trữ Vật Đại", "quality": 3, "cat": "Trữ Vật", "desc": "Phẩm 3 · Túi trữ vật cơ bản"}, "item.bach_bao_nang": {"name": "Bách Bảo Nang", "quality": 4, "cat": "Trữ Vật", "desc": "Phẩm 4 · Túi gấm trăm báu tiện dụng"}, "item.tru_vat_gioi": {"name": "Trữ Vật Giới", "quality": 4, "cat": "Trữ Vật", "desc": "Phẩm 4 · Nhẫn trữ vật phổ thông của tu sĩ"}, "item.tu_di_gioi": {"name": "Tu Di Giới", "quality": 5, "cat": "Trữ Vật", "desc": "Phẩm 5 · Nhẫn trữ vật giới tử tu di"}, "item.dong_thien_gioi": {"name": "Động Thiên Giới", "quality": 6, "cat": "Trữ Vật", "desc": "Phẩm 6 · Nhẫn trữ vật ẩn chứa một phương động thiên"}, "item.tieu_can_khon_dai": {"name": "Tiểu Càn Khôn Đại", "quality": 7, "cat": "Trữ Vật", "desc": "Phẩm 7 · Túi Càn Khôn thu nhỏ chứa muôn vàn bảo vật"}, "item.thon_kim_dai": {"name": "Thôn Kim Đại", "quality": 6, "cat": "Trữ Vật", "desc": "Phẩm 6 · Túi da khâu từ túi má chuột già, miệng túi buộc dây vàng, nuốt vàng bạc như không."}, "item.yeu_bi": {"name": "Yêu Bì", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Da yêu thú dùng chế giáp và phù"}, "item.yeu_dan_1": {"name": "Nhất Giai Yêu Đan", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Yêu đan yêu thú bậc 1 (Luyện Khí)"}, "item.yeu_dan_2": {"name": "Nhị Giai Yêu Đan", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Yêu đan yêu thú bậc 2 (Trúc Cơ)"}, "item.yeu_dan_3": {"name": "Tam Giai Yêu Đan", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Yêu đan yêu thú bậc 3 (Kết Đan)"}, "item.yeu_dan_4": {"name": "Tứ Giai Yêu Đan", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Yêu đan yêu thú bậc 4 (Nguyên Anh)"}, "item.yeu_dan_5": {"name": "Ngũ Giai Yêu Đan", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Yêu đan đại yêu thú bậc 5 (Hóa Thần)"}, "item.giao_long_lan": {"name": "Giao Long Lân", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Vảy Giao Long cứng cáp"}, "item.yeu_vuong_noi_dan": {"name": "Yêu Vương Nội Đan", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Nội đan kết tinh cả đời của Đại Yêu Vương"}, "item.khai_khieu_chau": {"name": "Khai Khiếu Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Hạt châu đục to bằng hạt đậu, nằm trong sọ yêu thú vừa qua một lần bình cảnh."}, "item.xuyen_bich_giac": {"name": "Xuyên Bích Giác", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Sừng tê xuyên thủng vách đá"}, "item.huyen_quan_tuy": {"name": "Huyền Quan Tủy", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Bảo tủy ngưng kết trong lòng đất sâu"}, "item.hu_linh_phach": {"name": "Hư Linh Phách", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Linh phách hư ảo của âm hồn cổ đại"}, "item.tru_nha": {"name": "Trư Nha", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Nanh lợn rừng cong như lưỡi liềm, gốc còn dính máu khô."}, "item.te_nguu_giac": {"name": "Tê Ngưu Giác", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Sừng Thiết Bối Tê Ngưu"}, "item.kim_giac": {"name": "Kim Giác", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Sừng vàng của yêu thú"}, "item.cu_tuong_nha": {"name": "Cự Tượng Nha", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Ngà của Hồng Hoang Cự Tượng"}, "item.bao_bi": {"name": "Báo Bì", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Da báo đen loang đốm khói, mặc vào đi đêm không nghe tiếng sột soạt."}, "item.loi_van_bao_bi": {"name": "Lôi Văn Báo Bì", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Da báo có vằn tím như tia chớp, chạm tay còn tê."}, "item.phong_mat": {"name": "Phong Mật", "quality": 3, "cat": "Linh Dược", "desc": "Phẩm 3 · Mật ong linh dưỡng khí hoàn thần"}, "item.diep_phan": {"name": "Điệp Phấn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Phấn cánh bướm yêu thú dùng luyện đan chế phù"}, "item.ngo_cong_doc_nang": {"name": "Ngô Công Độc Nang", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Túi độc của yêu rết ngàn chân"}, "item.huyet_dia_dich": {"name": "Huyết Đỉa Dịch", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Dịch nhớt trong bụng đỉa đầm, bôi lên vết thương thì máu ngừng chảy."}, "item.ngac_giap": {"name": "Ngạc Giáp", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Da giáp cá sấu đầm lầy"}, "item.kinh_du": {"name": "Kình Du", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Dầu ép từ mỡ Kình Ngư, một bát thắp đèn được ba tháng không tắt."}, "item.huyen_ngac_giap": {"name": "Huyền Ngạc Giáp", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mai lưng Hắc Thủy Huyền Ngạc, đen như mực, đao kiếm chém vào chỉ tóe lửa."}, "item.te_giap_phien": {"name": "Tê Giáp Phiến", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Pháp bảo phòng ngự làm từ giáp tê ngưu"}, "item.sa_trung_tam": {"name": "Sa Trùng Tâm", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Tim sâu cát sa mạc"}, "item.hoa_ke_vu": {"name": "Hỏa Kê Vũ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lông đuôi gà lửa đỏ rực, cắm vào bùi nhùi là bén lửa."}, "item.bien_buc_si": {"name": "Biên Bức Sí", "quality": 3, "cat": "Phương Tiện", "desc": "Phẩm 3 · Cánh dơi huyết tinh bay lượn đêm tối"}, "item.loc_nhung": {"name": "Lộc Nhung", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Nhung non trên sừng Ngân Giác Lộc, mềm như lụa, phủ lông bạc."}, "item.ngoc_tho_mao": {"name": "Ngọc Thố Mao", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lông thỏ ngọc trắng như tuyết, đêm trăng tự phát sáng mờ."}, "item.cam_ly_lan": {"name": "Cẩm Lý Lân", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Vảy cá chép gấm ánh năm màu, nghe nói con nào vượt được Long Môn thì vảy hóa vảy giao."}, "item.thanh_dieu_vu": {"name": "Thanh Điểu Vũ", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Lông vũ xanh biếc của chim đưa tin tiên nhân, thả trong gió thì tự bay về một hướng."}, "item.tam_bao_dieu_ti": {"name": "Tầm Bảo Điêu Tị", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mũi chồn tầm bảo phơi khô, đưa gần kim thạch còn khẽ giật."}, "item.thuc_thiet_nha": {"name": "Thực Thiết Nha", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Răng của thú gặm sắt, mòn bóng mà không mẻ."}, "item.huy_lan": {"name": "Hủy Lân", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Vảy rắn độc Hủy Xà"}, "item.bi_hi_giap": {"name": "Bí Hí Giáp", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mảnh mai của long tử đội bia, nửa đá nửa sừng, mặt trong còn hằn chữ khắc ngược."}, "item.trao_phong_lan": {"name": "Trào Phong Lân", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Vảy long tử ngồi mái điện, mỏng và cong như lá."}, "item.tat_phuong_vu": {"name": "Tất Phương Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông đỏ điểm vằn xanh của hạc lửa một chân."}, "item.quy_nguu_bi": {"name": "Quỳ Ngưu Bì", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Da trâu một chân, xanh thẫm như mây trước giông."}, "item.toan_nghe_tu": {"name": "Toan Nghê Tu", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Râu long tử ngồi lư hương, mảnh như sợi khói mà kéo không đứt."}, "item.phi_liem_vu": {"name": "Phi Liêm Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông cánh thần gió, trong như sương mỏng."}, "item.cuu_anh_dam": {"name": "Cửu Anh Đảm", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Mật của hung thú chín đầu, một nửa lạnh như băng, một nửa nóng như than."}, "item.cung_ky_si": {"name": "Cùng Kỳ Sí", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Cánh hổ hung thú, xương cánh đen như sắt nguội."}, "item.thao_thiet_van_cot": {"name": "Thao Thiết Văn Cốt", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Xương hàm hậu duệ Thao Thiết, vân khắc hệt hoa văn trên đỉnh đồng cổ."}, "item.ly_long_lan": {"name": "Ly Long Lân", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Vảy rồng không sừng, xanh lam ánh vàng ở mép."}, "item.hoa_lan_giac": {"name": "Hỏa Lân Giác", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Sừng một nhánh của Hỏa Lân, đầu sừng bọc thịt mềm, không bao giờ dùng để húc."}, "item.huyen_vu_van_giap": {"name": "Huyền Vũ Văn Giáp", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Mảnh mai Huyền Quy, vân trên mặt xếp thành hình sao bắc đẩu."}, "item.hoa_loan_vu": {"name": "Hỏa Loan Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông đuôi Hỏa Loan dài ba thước, đỏ như than hồng."}, "item.thanh_loan_vu": {"name": "Thanh Loan Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông Thanh Loan xanh như lá non đầu xuân."}, "item.bang_vu": {"name": "Bằng Vũ", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Lông vũ yêu cầm hệ Băng"}, "item.hung_dam": {"name": "Hùng Đảm", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Mật gấu yêu thú đại bổ khí lực"}, "item.ho_cot": {"name": "Hổ Cốt", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Xương hổ già, gõ lên còn ngân."}, "item.hat_doc_nang": {"name": "Hạt Độc Nang", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Túi độc trong đuôi bọ cạp, cắt ra rồi vẫn còn nhỏ giọt."}, "item.vien_tam_huyet": {"name": "Viên Tâm Huyết", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Huyết tim vượn đã nghe kinh trăm năm, trong mà ấm."}, "item.chu_ty": {"name": "Chu Ty", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Tơ nhện yêu thú dùng chế tác giáp và lưới"}, "item.xa_dam": {"name": "Xà Đảm", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mật rắn yêu thú giúp sáng mắt giải độc"}, "item.bang_trao": {"name": "Bằng Trảo", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Móng chim bằng non, cong như lưỡi liềm, lạnh buốt tay."}, "item.tuyet_bang_cot": {"name": "Tuyết Bằng Cốt", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Xương băng tuyết lạnh thấu tim"}, "item.hung_chuong": {"name": "Hùng Chưởng", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Bàn tay gấu yêu, chai dày như đá."}, "item.huyen_hung_huyet": {"name": "Huyền Hùng Huyết", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Máu tim gấu đen tu ngàn năm, sánh như mật, để lâu không đông."}, "item.ho_cop_nha": {"name": "Hổ Nha", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Răng nanh cọp yêu, dài bằng ngón tay."}, "item.ho_vuong_tu": {"name": "Hổ Vương Tu", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Sợi râu trắng của hổ vương, cứng như dây cung, chạm vào nghe sát khí rần lên cánh tay."}, "item.hat_giap": {"name": "Hạt Giáp", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Vỏ giáp cứng của yêu bọ cạp"}, "item.kim_hat_vi_cham": {"name": "Kim Hạt Vĩ Châm", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Ngòi đuôi bọ cạp vàng, sáng như đúc bằng kim."}, "item.vien_mao": {"name": "Viên Mao", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lông vượn xám dài, dai như sợi gai."}, "item.linh_vien_xa_loi": {"name": "Linh Viên Xá Lợi", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Viên ngọc trắng đọng trong xương vượn đã nghe kinh trăm năm, cầm lên tâm tự lặng."}, "item.xa_thue": {"name": "Xà Thuế", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Xác rắn lột còn nguyên hình, mỏng như giấy dầu."}, "item.linh_xa_chau": {"name": "Linh Xà Châu", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Viên châu xanh trong đầu rắn yêu được hương khói nuôi lâu năm, ngửi còn mùi trầm."}, "item.ung_vu": {"name": "Ưng Vũ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lông cánh chim ưng vách núi, cứng và thẳng."}, "item.ung_nhan": {"name": "Ưng Nhãn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mắt chim ưng yêu, vàng như hổ phách."}, "item.thu_tu": {"name": "Thử Tu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Râu chuột yêu đào phế tích, chạm đất là run khi dưới đó có vật cũ."}, "item.toan_dia_trao": {"name": "Toản Địa Trảo", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Móng vuốt chuột yêu, khoét đá như khoét đất bùn."}, "item.huyen_chu_ty": {"name": "Huyền Chu Ty", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tơ nhện huyền âm bền chắc"}, "item.phu_dieu_than_vu": {"name": "Phù Diêu Thần Vũ", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Lông cánh chủ của Bằng Vương, dài bằng thân người, không có gió vẫn tự lơ lửng."}, "item.thiet_the_hung_tam": {"name": "Thiết Thệ Hùng Tâm", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Quả tim của Hùng Vương đã cứng như sắt, mặt ngoài hằn vết thệ ấn Tuyết Bằng."}, "item.bach_ho_huyet_phach": {"name": "Bạch Hổ Huyết Phách", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Giọt Bạch Hổ huyết trong mạch hổ vương đọng thành tinh thể trắng, lạnh và sắc."}, "item.tu_sa_doc_tuy": {"name": "Tử Sa Độc Tủy", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Tủy tím trong ống độc của Hạt Vương, sánh như mật, ngọt mùi hoa."}, "item.thinh_phap_vien_tam": {"name": "Thính Pháp Viên Tâm", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Viên ngọc vàng nhạt đọng ở chỗ tim vượn vương sau ba trăm năm nghe kinh."}, "item.kim_than_xa_thue": {"name": "Kim Thân Xà Thuế", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Bộ xác lột của Xà Vương vàng óng như dát kim, còn vương mùi trầm của trăm ngôi miếu."}, "item.ung_ton_cuong_vu": {"name": "Ưng Tôn Cương Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông cánh ưng tôn cứng như thép, mép sắc cắt đứt sợi tóc thả lên."}, "item.thon_kim_thu_nang": {"name": "Thôn Kim Thử Nang", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Túi má của chuột già, căng ra chứa cả một hòm vàng mà vẫn nhẹ như không."}, "item.van_ti_chu_nang": {"name": "Vạn Ti Chu Nang", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Túi tơ của yêu nhện ngàn năm"}, "item.thien_chu_mau_ty": {"name": "Thiên Chu Mẫu Ty", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Tơ của Thiên Chu Mẫu cứng bền không thể chém đứt"}, "item.ung_vuong_kim_dong": {"name": "Ưng Vương Kim Đồng", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Mắt ưng vương khô lại thành hạt châu vàng, trong lòng vẫn còn một đốm sáng như con ngươi."}, "item.lang_vuong_cot": {"name": "Lang Vương Cốt", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Xương cốt của Yêu Lang Vương"}, "item.thien_ho_tam": {"name": "Thiên Hồ Tâm", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Trái tim hồ ly tu ngàn năm đông lại thành khối ngọc hồng, vẫn ấm như người sống."}, "item.giao_long_giac": {"name": "Giao Long Giác", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Sừng Giao Long chứa thủy lôi lực"}, "item.bang_vuong_linh_vu": {"name": "Bằng Vương Linh Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông vũ băng tinh của Băng Vương"}, "item.hat_vuong_doc_thich": {"name": "Hạt Vương Độc Thích", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Gai độc Hạt Vương xuyên giáp kịch độc"}, "item.huyen_quy_long_giap": {"name": "Huyền Quy Long Giáp", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mảnh mai rùa già mang chút huyết mạch Huyền Vũ, vân nứt như sóng biển."}, "item.bach_ho_sat_cot": {"name": "Bạch Hổ Sát Cốt", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Xương vai hổ tôn, trắng như ngà, sát khí ngấm vào tới tủy."}, "item.dai_thanh_kim_cot": {"name": "Đại Thánh Kim Cốt", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Pháp môn tôi luyện kim cốt đại thành bất hoại"}, "item.xa_quan_nghich_lan": {"name": "Xà Quân Nghịch Lân", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Chiếc vảy mọc ngược dưới cổ xà quân, chạm vào là nó liều mạng."}, "item.hoa_long_chau": {"name": "Hóa Long Châu", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Nội châu của giao già sắp hóa rồng mà chưa hóa được."}, "item.thai_nhac_hung_dom": {"name": "Thái Nhạc Hùng Đởm", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Mật gấu núi đã sống nghìn năm, nặng như đá, vỏ ánh nâu vàng."}, "item.con_bang_tan_vu": {"name": "Côn Bằng Tàn Vũ", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Lông cánh gãy từ trận Đoạn Thiên, Tàn Bằng Lão Tổ giữ bên mình mấy nghìn năm."}, "item.thien_lang_hon_tinh": {"name": "Thiên Lang Hồn Tinh", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Hồn tinh kết tụ của Thiên Lang Tinh Thú"}, "item.kim_thiem_bao_chau": {"name": "Kim Thiềm Bảo Châu", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Bảo châu Kim Thiềm tụ tài hộ mạch"}, "item.giao_nhan_le": {"name": "Giao Nhân Lệ", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Nước mắt giao nhân hóa thành trân châu"}, "item.thuc_kim_thu_xi": {"name": "Thực Kim Thử Xỉ", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Răng cửa con chuột yêu gặm vàng đá mà sống, vàng óng như đồng thau."}, "item.tien_hac_tho_cot": {"name": "Tiên Hạc Thọ Cốt", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Xương linh hạc ngàn năm mang khí tức trường thọ"}, "item.liet_ho_kim_trao": {"name": "Liệt Hổ Kim Trảo", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Trảo vàng xé xác như mãnh hổ"}, "item.kim_boi_hung_bi": {"name": "Kim Bối Hùng Bì", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Da gấu lưng vàng phòng ngự cực cao"}, "item.thong_ty_vien_cot": {"name": "Thông Tý Viên Cốt", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Xương tay vượn thông tý, dài gần bằng người, hai đầu thông nhau như một ống."}, "item.kim_lan_mang_dom": {"name": "Kim Lân Mãng Đởm", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mật mãng xà vảy vàng, xanh thẫm như ngọc bích ngâm rượu."}, "item.huyet_nguyet_lang_nha": {"name": "Huyết Nguyệt Lang Nha", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Nanh sói đầu đàn lớn lên dưới trăng máu, đỏ thẫm từ chân tới mũi."}, "item.cuu_tiet_hat_vi": {"name": "Cửu Tiết Hạt Vĩ", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Đuôi bọ cạp chín đốt kịch độc"}, "item.bang_vuong_han_tuy": {"name": "Bằng Vương Hàn Tủy", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Hàn tủy kết tinh của Băng Vương cực bắc"}, "item.cuu_vi_ho_hon": {"name": "Cửu Vĩ Hồ Hồn", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Tinh hồn của Cửu Vĩ Thiên Hồ"}, "item.oan_hon_ty": {"name": "Oán Hồn Ty", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Sợi tơ kết từ oán khí"}, "item.thi_du": {"name": "Thi Du", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Dầu vàng đục ứa ra từ xác đi đêm, mùi hôi bám tay ba ngày không hết."}, "item.am_thuy_chau": {"name": "Âm Thủy Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Hạt nước đọng lại nơi hồn chết đuối tan đi, tròn như ngọc mà không bao giờ khô."}, "item.bach_cot_phan": {"name": "Bạch Cốt Phấn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Bột xương trắng dùng vẽ tà phù"}, "item.cuong_thi_nha": {"name": "Cương Thi Nha", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Răng nanh cương thi chứa thi độc"}, "item.thi_hach": {"name": "Thi Hạch", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Cục thi khí đông cứng trong lồng ngực cương thi, to bằng quả trứng, gõ kêu như đá."}, "item.am_binh_lenh": {"name": "Âm Binh Lệnh", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Lệnh bài điều khiển âm binh quỷ tốt"}, "item.thi_mao": {"name": "Thi Mao", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lông mao cương thi luyện tà khí"}, "item.hoa_bi": {"name": "Họa Bì", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tấm da người vẽ mặt mỹ nhân, mỏng như giấy dó, khoác lên là thành người khác."}, "item.phi_cuong_tuy": {"name": "Phi Cương Tủy", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Tủy xương Phi Cương, đen đặc như nhựa, để trong hũ vẫn tự bò lên miệng hũ."}, "item.huyet_anh_tinh": {"name": "Huyết Ảnh Tinh", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tinh thể kết từ oán huyết nguyên anh"}, "item.cuu_u_am_hoa": {"name": "Cửu U Âm Hỏa", "quality": 5, "cat": "Dị Hỏa", "desc": "Phẩm 5 · Âm hỏa từ chín tầng địa ngục"}, "item.quy_vuong_an": {"name": "Quỷ Vương Ấn", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Ấn đen của Quỷ Vương, nặng như cả quả núi, mặt ấn khắc kín tên người chết."}, "item.lang_nha": {"name": "Lang Nha", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Răng nanh sói yêu sắc nhọn"}, "item.ho_vi": {"name": "Hồ Vĩ", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Đuôi hồ ly chứa yêu lực"}, "item.giao_han_can": {"name": "Giao Hàn Cân", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Gân giao long băng hàn cực kỳ dẻo dai"}, "item.quy_giap": {"name": "Quy Giáp", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mảnh mai rùa yêu, vân nứt như chữ cổ."}, "item.ngu_chau": {"name": "Ngư Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Hạt châu trong bụng cá linh"}, "item.thiem_to": {"name": "Thiềm Tô", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Nhựa cóc độc quý dùng trong luyện đan"}, "item.hac_vu": {"name": "Hạc Vũ", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Lông vũ linh hạc dùng luyện phi hành pháp khí"}, "item.nguyet_lang_mao": {"name": "Nguyệt Lang Mao", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lông bạc trên gáy sói yêu đã tu qua mấy chục mùa trăng, đêm tối còn hắt ánh lân lân."}, "item.thien_lang_nhan": {"name": "Thiên Lang Nhãn", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Con mắt của yêu thú Thiên Lang"}, "item.ho_bi": {"name": "Hồ Bì", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Da cáo yêu còn nguyên lông, mềm như lụa."}, "item.mi_ho_chau": {"name": "Mị Hồ Châu", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Viên châu hồng ngậm trong miệng cáo yêu hóa hình, thơm như phấn son."}, "item.giao_bi": {"name": "Giao Bì", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Da giao non trơn lạnh, vảy còn mỏng."}, "item.quy_ban": {"name": "Quy Bản", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Yếm rùa yêu, vân nứt như chữ cổ."}, "item.hac_cot": {"name": "Hạc Cốt", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Xương linh hạc nhẹ và cứng"}, "item.hac_dinh_hong": {"name": "Hạc Đỉnh Hồng", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Mào đỏ trên đầu hạc tiên trăm tuổi, đã khô vẫn đỏ như son."}, "item.kim_thiem_thiet": {"name": "Kim Thiềm Thiệt", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lưỡi cóc vàng trong đầm, dính và dài hơn thân."}, "item.giao_tieu": {"name": "Giao Tiêu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lụa người cá dệt dưới nước, mỏng như khói, xuống nước không ướt."}, "item.thien_lang_nguyet_phach": {"name": "Thiên Lang Nguyệt Phách", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Nguyệt phách tinh hoa của Thiên Lang"}, "item.van_tuong_ho_dien": {"name": "Vạn Tướng Hồ Diện", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Tấm mặt người mỏng như lụa mà Hồ Vương đeo cả trăm năm, sờ vào còn ấm."}, "item.long_huyet_giao_cot": {"name": "Long Huyết Giao Cốt", "quality": 7, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 7 · Đốt sống của giao vương đã ngấm long huyết, đỏ thẫm như ngâm máu."}, "item.boi_son_quy_giap": {"name": "Bối Sơn Quy Giáp", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Mảnh mai rùa cõng núi, dày bằng bàn tay, rêu đá còn bám ở mặt ngoài."}, "item.thon_nguyet_thiem_chau": {"name": "Thôn Nguyệt Thiềm Châu", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Viên châu vàng cóc già ngậm dưới lưỡi, bên trong có bóng trăng tròn."}, "item.hai_ca_chau": {"name": "Hải Ca Châu", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Ngọc trai xanh nhạt ngư cơ đeo ở cổ, áp tai vào nghe tiếng hát xa xăm."}, "item.thanh_dang_can": {"name": "Thanh Đằng Cân", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Sợi gân xanh rút từ thân Đằng Yêu, vặn mãi không đứt."}, "item.thuc_nhan_hoa_nhuy": {"name": "Thực Nhân Hoa Nhụy", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Nhụy hoa đỏ sẫm, dính nhớp, mùi ngọt như mật mà nồng mùi thịt."}, "item.hoe_am_moc": {"name": "Hòe Âm Mộc", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Gỗ hòe già đen bóng, giữa trưa cầm vẫn lạnh tay."}, "item.thien_nien_moc_tam": {"name": "Thiên Niên Mộc Tâm", "quality": 4, "cat": "Linh Dược", "desc": "Phẩm 4 · Lõi gỗ ngàn năm tràn đầy mộc khí"}, "item.ngo_dong_chi": {"name": "Ngô Đồng Chi", "quality": 5, "cat": "Linh Dược", "desc": "Phẩm 5 · Cành cây Ngô Đồng nơi phượng hoàng đậu"}, "item.thach_tuy_phan": {"name": "Thạch Tủy Phấn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Bột tủy đá linh nguyên liệu chế tác"}, "item.linh_van_thach": {"name": "Linh Văn Thạch", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mảnh đá xám có đường vân tự sáng mờ khi chạm linh khí."}, "item.son_tinh_hach": {"name": "Sơn Tinh Hạch", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Lõi đá to bằng nắm tay trong ngực Sơn Tinh, nặng như cả quả núi thu lại."}, "item.ngoc_tuy": {"name": "Ngọc Tủy", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Giọt ngọc lỏng trong suốt, đọng lại thành hạt khi rời khỏi Ngọc Tủy Tinh."}, "item.duoc_linh_phach": {"name": "Dược Linh Phách", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Đốm sáng xanh lục to bằng hạt đậu, là linh tính của cây thuốc đã thành tinh."}, "item.am_phu_chi": {"name": "Âm Phù Chỉ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Xấp giấy vàng đã ngả màu tro, còn vết chu sa của người làm hình nhân."}, "item.co_kinh_phien": {"name": "Cổ Kính Phiến", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Mảnh gương đồng vỡ, soi vào thấy mặt mình chậm hơn nửa nhịp."}, "item.co_dong_tinh": {"name": "Cổ Đồng Tinh", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Cục đồng xanh gỉ nạo từ đáy đỉnh thành tinh, gõ vào kêu như chuông nhỏ."}, "item.tan_kiem_y": {"name": "Tàn Kiếm Ý", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Một mảnh kiếm gãy còn vương kiếm ý của chủ cũ, cầm lâu thì ngón tay rớm máu."}, "item.co_chung_dong": {"name": "Cổ Chung Đồng", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mảnh đồng vỡ từ quả chuông chùa nghìn năm, búng tay vào còn ngân cả buổi."}, "item.thuy_hau_mao": {"name": "Thủy Hầu Mao", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lông khỉ nước vùng sông hồ"}, "item.thuy_linh_chau": {"name": "Thủy Linh Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Hạt châu trong như giọt nước đông, lắc nghe óc ách."}, "item.hoa_tinh_chau": {"name": "Hỏa Tinh Châu", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Hạt châu ngưng tụ tinh hoa lửa"}, "item.phong_linh_chau": {"name": "Phong Linh Châu", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Hạt châu xám nhạt nhẹ như bọt, buông tay thì lơ lửng ngang ngực."}, "item.suong_phach_tinh": {"name": "Sương Phách Tinh", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tinh thể băng sương kết tụ ban đêm"}, "item.bang_phach_chau": {"name": "Băng Phách Châu", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Bảo châu tỏa hàn khí băng phách"}, "item.loi_linh_chau": {"name": "Lôi Linh Châu", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Hạt châu ngưng tụ tinh hoa sấm sét"}, "item.vu_tinh": {"name": "Vụ Tinh", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Cục sương đặc trắng đục, nhốt trong lọ thì cứ tìm khe hở mà rỉ ra."}, "item.chuong_doc_tinh": {"name": "Chướng Độc Tinh", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Khối khí độc xanh vàng ngưng lại trong bình ngọc, nút gỗ mục dần từ trong ra."}, "item.doc_khuan_bao": {"name": "Độc Khuẩn Bào", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Túi bào tử nâu tím cắt từ mũ nấm tinh, bóp nhẹ là phụt khói."}, "item.sa_linh_tinh": {"name": "Sa Linh Tinh", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Nắm cát vàng óng tụ lại không rời nhau, đổ ra bàn vẫn bò về một đống."}, "item.tran_but_pham": {"name": "Thiết Khắc Bút", "quality": 1, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 1 · Dùi sắt mài nhọn, cán quấn dây gai."}, "item.phoi_dao_moc": {"name": "Đào Mộc Phôi", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Tấm gỗ đào già cắt vuông, phơi đủ ba mùa cho khô thớ."}, "item.luyen_doc_quyet": {"name": "Luyện Độc Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1.1 linh lực mỗi lượt · Tốc độ tu luyện +13% · Khí huyết +2% · Chiếm 3 ô lưới"}, "item.thuc_doc_tam_kinh": {"name": "Thực Độc Tâm Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.2 linh lực mỗi lượt · Tốc độ tu luyện +50% · Khí huyết +4% · Ẩn tức +1500% · Thần thức +1 · Chiếm 5 ô lưới"}, "item.hac_sa_doc_chuong": {"name": "Hắc Sa Độc Chưởng", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.phe_tam_doc_chi": {"name": "Phệ Tâm Độc Chỉ", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.doc_long_tho_tuc": {"name": "Độc Long Thổ Tức", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.hoa_cot_than_chuong": {"name": "Hóa Cốt Thần Chưởng", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.hu_thuy_chuong": {"name": "Hủ Thủy Chưởng", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.lam_chuong_tam_kinh": {"name": "Lam Chướng Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tốc độ tu luyện +30% · Hộ thể +3% · Chiếm 5 ô lưới"}, "item.ngu_chuong_huyen_cong": {"name": "Ngũ Chướng Huyền Công", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.kim_tam_tam_kinh": {"name": "Kim Tằm Tâm Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.8 linh lực mỗi lượt · Tốc độ tu luyện +72% · Khí huyết +8% · Chiếm 7 ô lưới"}, "item.phan_doc_chan_kinh": {"name": "Phần Độc Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.8 linh lực mỗi lượt · Tốc độ tu luyện +95% · Khí huyết +10% · Chiếm 8 ô lưới"}, "item.trien_xa_thu": {"name": "Triền Xà Thủ", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.doc_bi_cong": {"name": "Độc Bì Công", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.quy_nguyen_doc_kinh": {"name": "Quy Nguyên Độc Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.85 linh lực mỗi lượt · Tốc độ tu luyện +22% · Kháng tâm ma +5% · Chiếm 4 ô lưới"}, "item.thuc_giap_tan": {"name": "Thực Giáp Tán", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.thiem_to_cong": {"name": "Thiềm Tô Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.doc_hat_cong": {"name": "Độc Hạt Công", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.huyet_co_bi_kinh": {"name": "Huyết Cổ Bí Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.van_trung_qua_canh": {"name": "Vạn Trùng Quá Cảnh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.van_doc_kim_than": {"name": "Vạn Độc Kim Thân", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.hop_hoan_tam_kinh": {"name": "Hợp Hoan Tâm Kinh", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +13% · Thân pháp +1 · Chiếm 3 ô lưới"}, "item.hoi_mau_thuat": {"name": "Hồi Mâu Thuật", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.phong_nguyet_quyet": {"name": "Phong Nguyệt Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Khí vận +1 · Chiếm 3 ô lưới"}, "item.phi_thoa_thuat": {"name": "Phi Thoa Thuật", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.me_hon_huong_quyet": {"name": "Mê Hồn Hương Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 4 ô lưới"}, "item.tinh_hoa_kinh": {"name": "Tình Hỏa Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +22% · Thân pháp +1 · Chiếm 4 ô lưới"}, "item.thai_hoa_quyet": {"name": "Thái Hoa Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.bang_co_ngoc_cot": {"name": "Băng Cơ Ngọc Cốt", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.am_duong_giao_thai_kinh": {"name": "Âm Dương Giao Thái Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.9 linh lực mỗi lượt · Tốc độ tu luyện +35% · Thần thức +1 · Thân pháp +2 · Chiếm 5 ô lưới"}, "item.nghe_thuong_mi_vu": {"name": "Nghê Thường Mị Vũ", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 5 ô lưới"}, "item.huyen_tan_kinh": {"name": "Huyền Tẫn Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Khí huyết +4% · Căn cốt +1 · Chiếm 5 ô lưới"}, "item.dien_mau_quyet": {"name": "Điện Mâu Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.hong_phan_kho_lau": {"name": "Hồng Phấn Khô Lâu", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 6 ô lưới"}, "item.phuong_cau_hoang_quyet": {"name": "Phượng Cầu Hoàng Quyết", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.nguyet_hoa_luyen_hinh": {"name": "Nguyệt Hoa Luyện Hình", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +48% · Thần thức +2 · Ngộ tính +1 · Khí vận +1 · Chiếm 6 ô lưới"}, "item.tang_kieu_quyet": {"name": "Tàng Kiều Quyết", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.thien_ho_mi_anh": {"name": "Thiên Hồ Mị Ảnh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.van_hoa_quy_nguyen_kinh": {"name": "Vạn Hoa Quy Nguyên Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.6 linh lực mỗi lượt · Tốc độ tu luyện +92% · Khí huyết +4% · Thần thức +3 · Thân pháp +4 · Khí vận +2 · Chiếm 8 ô lưới"}, "item.hong_tran_nghiep_hoa": {"name": "Hồng Trần Nghiệp Hỏa", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.tang_khi_quyet": {"name": "Tàng Khí Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +11% · Ẩn tức +1000% · Chiếm 3 ô lưới"}, "item.tiem_lan_quyet": {"name": "Tiềm Lân Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.7 linh lực mỗi lượt · Tốc độ tu luyện +19% · Ẩn tức +2000% · Chiếm 4 ô lưới"}, "item.an_anh_tam_kinh": {"name": "Ẩn Ảnh Tâm Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +19% · Ẩn tức +1500% · Thân pháp +1 · Chiếm 4 ô lưới"}, "item.bao_phac_quyet": {"name": "Bão Phác Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +30% · Ẩn tức +3000% · Chiếm 5 ô lưới"}, "item.quy_khu_tang_tuc_kinh": {"name": "Quy Khư Tàng Tức Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +44% · Ẩn tức +4500% · Chiếm 6 ô lưới"}, "item.quy_hoa_chu": {"name": "Quỷ Hỏa Chú", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.toai_phach_chi": {"name": "Toái Phách Chỉ", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.quy_phong_quyet": {"name": "Quỷ Phong Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.am_hoa_chan_kinh": {"name": "Âm Hỏa Chân Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.minh_phach_quyet": {"name": "Minh Phách Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1.05 linh lực mỗi lượt · Tốc độ tu luyện +13% · Thần thức +1 · Chiếm 3 ô lưới"}, "item.quy_anh_bo": {"name": "Quỷ Ảnh Bộ", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.khon_hon_chu": {"name": "Khốn Hồn Chú", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.thuc_hon_quyet": {"name": "Thực Hồn Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.6 linh lực mỗi lượt · Tốc độ tu luyện +20% · Khí huyết +3% · Chiếm 3 ô lưới"}, "item.han_phach_chu": {"name": "Hàn Phách Chú", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thon_phach_cong": {"name": "Thôn Phách Công", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.luyen_phach_tam_kinh": {"name": "Luyện Phách Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tốc độ tu luyện +30% · Thần thức +2 · Chiếm 4 ô lưới"}, "item.vo_thuong_thu": {"name": "Vô Thường Thủ", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.da_hanh_quyet": {"name": "Dạ Hành Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.phong_do_chan_kinh": {"name": "Phong Đô Chân Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4.2 linh lực mỗi lượt · Tốc độ tu luyện +50% · Khí huyết +4% · Thần thức +2 · Chiếm 5 ô lưới"}, "item.chan_hon_loi_phap": {"name": "Chấn Hồn Lôi Pháp", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.quy_than_phu_the": {"name": "Quỷ Thần Phụ Thể", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.am_thi_trao": {"name": "Âm Thi Trảo", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.thi_vuong_quyen": {"name": "Thi Vương Quyền", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 6 ô lưới"}, "item.thi_hong_cong": {"name": "Thi Hống Công", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 8 ô lưới"}, "item.han_thi_chuong": {"name": "Hàn Thi Chưởng", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.phan_thi_quyet": {"name": "Phần Thi Quyết", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.huyet_trieu_quyet": {"name": "Huyết Triều Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.1 linh lực mỗi lượt · Tốc độ tu luyện +36% · Khí huyết +8% · Kháng tâm ma -12% · Chiếm 5 ô lưới"}, "item.huyet_thu_ma_cong": {"name": "Huyết Thụ Ma Công", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.thon_huyet_ma_chuong": {"name": "Thôn Huyết Ma Chưởng", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 7 ô lưới"}, "item.kim_huyet_ma_kinh": {"name": "Kim Huyết Ma Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.8 linh lực mỗi lượt · Tốc độ tu luyện +75% · Khí huyết +8% · Kháng tâm ma -10% · Chiếm 7 ô lưới"}, "item.huyet_mang_kinh": {"name": "Huyết Mang Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.huyet_phuoc_chu": {"name": "Huyết Phược Chú", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.huyet_giap_ma_cong": {"name": "Huyết Giáp Ma Công", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.xich_luyen_ma_dao": {"name": "Xích Luyện Ma Đao", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 7 ô lưới"}, "item.huyet_lao_ma_cong": {"name": "Huyết Lao Ma Công", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 7 ô lưới"}, "item.bat_tu_huyet_than": {"name": "Bất Tử Huyết Thân", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.tu_la_sat_kiem": {"name": "Tu La Sát Kiếm", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.thien_ma_an": {"name": "Thiên Ma Ấn", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.huyet_son_ma_than": {"name": "Huyết Sơn Ma Thân", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.truong_sinh_huyet_kinh": {"name": "Trường Sinh Huyết Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Chiếm 7 ô lưới"}, "item.dp_tran_but_pham": {"name": "Thiết Khắc Bút Đồ Phổ", "quality": 1, "cat": "Đan Phương", "desc": "Phẩm 1 · Công thức luyện bảo: Thiết Khắc Bút"}, "item.dp_tran_but_hoang": {"name": "Hàn Thiết Trận Bút Đồ Phổ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức luyện bảo: Hàn Thiết Trận Bút"}, "item.dp_tran_but_huyen": {"name": "Thanh Ngọc Trận Bút Đồ Phổ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức luyện bảo: Thanh Ngọc Trận Bút"}, "item.dp_tran_but_dia": {"name": "Tử Kim Trận Bút Đồ Phổ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức luyện bảo: Tử Kim Trận Bút"}, "item.dp_tran_but_thien": {"name": "Thất Tinh Trận Bút Đồ Phổ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức luyện bảo: Thất Tinh Trận Bút"}, "item.dp_tran_but_tien": {"name": "Huyền Cơ Trận Bút Đồ Phổ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức luyện bảo: Huyền Cơ Trận Bút"}, "item.tran_but_hoang": {"name": "Hàn Thiết Trận Bút", "quality": 2, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 2 · Thân hàn thiết lạnh tay, mũi tôi trong nước giếng sâu."}, "item.tran_but_huyen": {"name": "Thanh Ngọc Trận Bút", "quality": 3, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 3 · Cán ngọc xanh, mũi bọc tinh đồng."}, "item.tran_but_dia": {"name": "Tử Kim Trận Bút", "quality": 4, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 4 · Đúc nguyên khối tử kim, nặng tay mà không run."}, "item.tran_but_thien": {"name": "Thất Tinh Trận Bút", "quality": 5, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 5 · Thân vẫn thiết khảm bảy điểm sao, khắc trận đêm thì sao trên thân sáng theo sao trên trời."}, "item.tran_but_tien": {"name": "Huyền Cơ Trận Bút", "quality": 6, "cat": "Lò Đỉnh & Dụng Cụ", "desc": "Phẩm 6 · Cán đồng chuông cổ, hư linh phách nhốt trong mũi bút."}, "item.phoi_thanh_ngoc": {"name": "Thanh Ngọc Phôi", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Phiến ngọc xanh mài phẳng bằng bàn tay, giữ được linh khí trong nét khắc lâu hơn gỗ."}, "item.phoi_linh_cot": {"name": "Linh Cốt Phôi", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Xương bả vai yêu thú lớn cưa thành tấm, đã luộc sạch tủy."}, "item.phoi_han_ngoc": {"name": "Hàn Ngọc Phôi", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Hàn ngọc đào dưới tuyết sâu, cầm lâu buốt tay."}, "item.dp_tran_thach_bich": {"name": "Thạch Bích Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Thạch Bích Trận Bàn"}, "item.dp_tran_dang_la": {"name": "Đằng La Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Đằng La Trận Bàn"}, "item.dp_tran_liem_tuc": {"name": "Liễm Tức Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Liễm Tức Trận Bàn"}, "item.dp_tran_tam_tai_kiem": {"name": "Tam Tài Kiếm Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Tam Tài Kiếm Trận"}, "item.dp_tran_at_moc": {"name": "Ất Mộc Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Ất Mộc Trận Bàn"}, "item.dp_tran_ly_hoa": {"name": "Ly Hỏa Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Ly Hỏa Trận Bàn"}, "item.dp_tran_pha_giap": {"name": "Phá Giáp Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Phá Giáp Trận Bàn"}, "item.dp_tran_tan_linh": {"name": "Tán Linh Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Tán Linh Trận Bàn"}, "item.dp_tran_kho_moc": {"name": "Khô Mộc Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Khô Mộc Trận Bàn"}, "item.dp_tran_dan_linh": {"name": "Dẫn Linh Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Dẫn Linh Trận Bàn"}, "item.dp_tran_thanh_moc_duc_linh": {"name": "Thanh Mộc Dục Linh Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Thanh Mộc Dục Linh Trận"}, "item.dp_tran_suc_dia": {"name": "Súc Địa Trận Đồ", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức trận pháp: Súc Địa Trận Bàn"}, "item.dp_tran_huyen_quy": {"name": "Huyền Quy Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Huyền Quy Trận Bàn"}, "item.dp_tran_van_vu": {"name": "Vân Vụ Mê Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Vân Vụ Mê Trận"}, "item.dp_tran_lien_hoan_kiem": {"name": "Liên Hoàn Kiếm Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Liên Hoàn Kiếm Trận"}, "item.dp_tran_canh_kim": {"name": "Canh Kim Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Canh Kim Trận Bàn"}, "item.dp_tran_quy_thuy": {"name": "Quý Thủy Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Quý Thủy Trận Bàn"}, "item.dp_tran_mau_tho": {"name": "Mậu Thổ Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Mậu Thổ Trận Bàn"}, "item.dp_tran_toai_bich": {"name": "Toái Bích Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Toái Bích Trận Bàn"}, "item.dp_tran_phong_mach": {"name": "Phong Mạch Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Phong Mạch Trận"}, "item.dp_tran_tu_linh": {"name": "Tụ Linh Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Tụ Linh Trận Bàn"}, "item.dp_tran_thong_mach": {"name": "Thông Mạch Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Thông Mạch Trận Bàn"}, "item.dp_tran_van_ly": {"name": "Vạn Lý Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Vạn Lý Trận Bàn"}, "item.dp_tran_thien_la": {"name": "Thiên La Khốn Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Thiên La Khốn Trận"}, "item.dp_tran_binh_hoa": {"name": "Bính Hỏa Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Bính Hỏa Trận Bàn"}, "item.dp_tran_toa_linh": {"name": "Tỏa Linh Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Tỏa Linh Trận"}, "item.dp_tran_ngu_hanh_tu_linh": {"name": "Ngũ Hành Tụ Linh Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Ngũ Hành Tụ Linh Trận"}, "item.dp_tran_tuyet_sinh": {"name": "Tuyệt Sinh Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Tuyệt Sinh Trận Bàn"}, "item.dp_tran_doan_mach": {"name": "Đoạn Mạch Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Đoạn Mạch Trận Bàn"}, "item.dp_tran_xich_diem_kiem": {"name": "Xích Diễm Kiếm Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Xích Diễm Kiếm Trận"}, "item.dp_tran_xuan_phong_hoa_vu": {"name": "Xuân Phong Hóa Vũ Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Xuân Phong Hóa Vũ Trận"}, "item.dp_tran_can_khon": {"name": "Càn Khôn Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Càn Khôn Trận Bàn"}, "item.dp_tran_cuu_cung_kiem": {"name": "Cửu Cung Kiếm Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Cửu Cung Kiếm Trận"}, "item.dp_tran_thai_bach": {"name": "Thái Bạch Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Thái Bạch Trận Bàn"}, "item.dp_tran_thanh_de": {"name": "Thanh Đế Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Thanh Đế Trận Bàn"}, "item.dp_tran_hau_tho": {"name": "Hậu Thổ Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Hậu Thổ Trận Bàn"}, "item.dp_tran_bat_quai_me_tung": {"name": "Bát Quái Mê Tung Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Bát Quái Mê Tung Trận"}, "item.dp_tran_pha_quan": {"name": "Phá Quân Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Phá Quân Trận Bàn"}, "item.dp_tran_kim_cang": {"name": "Kim Cang Hộ Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Kim Cang Hộ Trận"}, "item.dp_tran_chu_thien_tu_linh": {"name": "Chu Thiên Tụ Linh Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Chu Thiên Tụ Linh Trận"}, "item.dp_tran_thien_co": {"name": "Thiên Cơ Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Thiên Cơ Trận Bàn"}, "item.dp_tran_van_moc_hoi_xuan": {"name": "Vạn Mộc Hồi Xuân Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Vạn Mộc Hồi Xuân Trận"}, "item.dp_tran_toa_long": {"name": "Tỏa Long Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Tỏa Long Trận"}, "item.dp_tran_huyen_minh": {"name": "Huyền Minh Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Huyền Minh Trận Bàn"}, "item.dp_tran_tan_nguyen": {"name": "Tán Nguyên Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Tán Nguyên Trận Bàn"}, "item.dp_tran_thien_cuong_toa_linh": {"name": "Thiên Cương Tỏa Linh Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Thiên Cương Tỏa Linh Trận"}, "item.dp_tran_tich_diet": {"name": "Tịch Diệt Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Tịch Diệt Trận Bàn"}, "item.dp_tran_cuu_tieu_loi": {"name": "Cửu Tiêu Lôi Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Cửu Tiêu Lôi Trận"}, "item.dp_tran_van_tuong_tu_linh": {"name": "Vạn Tượng Tụ Linh Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Vạn Tượng Tụ Linh Trận"}, "item.dp_tran_chu_tuoc": {"name": "Chu Tước Trận Đồ", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức trận pháp: Chu Tước Trận Bàn"}, "item.dp_tran_van_nhac": {"name": "Vạn Nhạc Trấn Sơn Trận Đồ", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức trận pháp: Vạn Nhạc Trấn Sơn Trận"}, "item.dp_tran_tru_tien_kiem": {"name": "Tru Tiên Kiếm Trận Đồ", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức trận pháp: Tru Tiên Kiếm Trận"}, "item.dp_tran_hon_nguyen_tu_linh": {"name": "Hỗn Nguyên Tụ Linh Trận Đồ", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức trận pháp: Hỗn Nguyên Tụ Linh Trận"}, "item.dp_tran_cau_hon": {"name": "Câu Hồn Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Câu Hồn Trận Bàn"}, "item.dp_tran_huyet_te": {"name": "Huyết Tế Trận Đồ", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức trận pháp: Huyết Tế Trận Bàn"}, "item.dp_tran_tu_hon": {"name": "Tụ Hồn Trận Đồ", "quality": 4, "cat": "Đan Phương", "desc": "Phẩm 4 · Công thức trận pháp: Tụ Hồn Trận Bàn"}, "item.dp_tran_van_huyet": {"name": "Vạn Huyết Trận Đồ", "quality": 5, "cat": "Đan Phương", "desc": "Phẩm 5 · Công thức trận pháp: Vạn Huyết Trận Bàn"}, "item.dp_tran_cuu_u": {"name": "Cửu U Trận Đồ", "quality": 6, "cat": "Đan Phương", "desc": "Phẩm 6 · Công thức trận pháp: Cửu U Trận Bàn"}, "item.dp_tran_huyet_hai": {"name": "Huyết Hải Trận Đồ", "quality": 7, "cat": "Đan Phương", "desc": "Phẩm 7 · Công thức trận pháp: Huyết Hải Trận Bàn"}, "item.ngu_thu_an": {"name": "Ngự Thú Ấn", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.nhiep_hach_thuat": {"name": "Nhiếp Hạch Thuật", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.do_pho_moc_nhan": {"name": "Đồ Phổ Mộc Nhân", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Ngọc giản thô, vẽ một người gỗ chưa khắc mặt, tháo rời mười hai khớp."}, "item.do_pho_moc_hau": {"name": "Đồ Phổ Mộc Hầu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Ngọc giản vẽ con khỉ gỗ, đuôi là sợi xích đồng, miệng giấu ống tên."}, "item.do_pho_moc_lang": {"name": "Đồ Phổ Mộc Lang", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Ngọc giản vẽ sói gỗ thiết mộc, răng đinh sắt đóng ngược."}, "item.do_pho_dong_giap": {"name": "Đồ Phổ Đồng Giáp", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Ngọc giản khắc người đồng canh cấm chế, kèm phép đúc giáp liền thân."}, "item.do_pho_dong_hac": {"name": "Đồ Phổ Đồng Hạc", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Ngọc giản vẽ hạc đồng sải cánh hơn trượng, từng chiếc lông là một lưỡi dao mỏng."}, "item.do_pho_thiet_thi": {"name": "Đồ Phổ Thiết Thi", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Ngọc giản đen của ma tông, vẽ chín chỗ đóng đinh trên khớp một cái xác."}, "item.do_pho_cu_khoi": {"name": "Đồ Phổ Cự Khôi", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Ngọc giản vẽ người đồng cao hai trượng, giữa ngực là một lò đúc nhỏ."}, "item.do_pho_khoi_binh": {"name": "Đồ Phổ Khôi Binh", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Ngọc giản cổ thời Đoạn Thiên, vẽ lính khôi lỗi kèm số hiệu đội khắc trên giáp."}, "item.do_pho_khoi_tuong": {"name": "Đồ Phổ Khôi Tướng", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Ngọc giản vàng sẫm, vẽ khôi lỗi đội trưởng mũ cắm lông đỏ."}, "item.duong_hon_quyet": {"name": "Dưỡng Hồn Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1.15 linh lực mỗi lượt · Tốc độ tu luyện +12% · Thần thức +1 · Chiếm 3 ô lưới"}, "item.luyen_hon_quyet": {"name": "Luyện Hồn Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.8 linh lực mỗi lượt · Tốc độ tu luyện +20% · Thần thức +2 · Chiếm 4 ô lưới"}, "item.duong_quy_kinh": {"name": "Dưỡng Quỷ Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 3.16 linh lực mỗi lượt · Tốc độ tu luyện +30% · Thần thức +3 · Chiếm 5 ô lưới"}, "item.bach_quy_chan_kinh": {"name": "Bách Quỷ Chân Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +45% · Thần thức +4 · Chiếm 6 ô lưới"}, "item.u_minh_quy_dien": {"name": "U Minh Quỷ Điển", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +65% · Thần thức +6 · Chiếm 7 ô lưới"}, "item.hoang_tuyen_quy_kinh": {"name": "Hoàng Tuyền Quỷ Kinh", "quality": 7, "cat": "Công Pháp", "desc": "Phẩm 7 · Sinh 7.5 linh lực mỗi lượt · Tốc độ tu luyện +88% · Thần thức +8 · Chiếm 8 ô lưới"}, "item.nhiep_hon_thuat": {"name": "Nhiếp Hồn Thuật", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thieu_hon_quyet": {"name": "Thiêu Hồn Quyết", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.quy_khoc_thuat": {"name": "Quỷ Khốc Thuật", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.am_hon_cham": {"name": "Âm Hồn Châm", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.chieu_hon_linh": {"name": "Chiêu Hồn Linh", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.toai_hon_dinh": {"name": "Toái Hồn Đinh", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.bach_quy_phien": {"name": "Bách Quỷ Phiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.tang_hon_chung": {"name": "Táng Hồn Chung", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.duong_hon_moc": {"name": "Dưỡng Hồn Mộc", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.2 linh lực mỗi lượt · Thần thức +2 · Chiếm 2 ô lưới"}, "item.tu_hon_binh": {"name": "Tụ Hồn Bình", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 2.2 linh lực mỗi lượt · Thần thức +3 · Chiếm 3 ô lưới"}, "item.moc_khoi_quyet": {"name": "Mộc Khôi Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Chiếm 3 ô lưới"}, "item.huyen_ti_quyet": {"name": "Huyền Ti Quyết", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Chiếm 4 ô lưới"}, "item.bach_khoi_tam_kinh": {"name": "Bách Khôi Tâm Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Chiếm 5 ô lưới"}, "item.tao_hoa_khoi_kinh": {"name": "Tạo Hóa Khôi Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Chiếm 6 ô lưới"}, "item.cuu_chuyen_khoi_dien": {"name": "Cửu Chuyển Khôi Điển", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Chiếm 7 ô lưới"}, "item.khu_khoi_thuat": {"name": "Khu Khôi Thuật", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.khoi_loi_hien_than": {"name": "Khôi Lỗi Hiến Thân", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.khoi_loi_ban": {"name": "Khôi Lỗi Bàn", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.ngan_ti_khien_hoan": {"name": "Ngân Ti Khiên Hoàn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.khoi_loi_nang": {"name": "Khôi Lỗi Nang", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.2 linh lực mỗi lượt · Thần thức +2 · Chiếm 2 ô lưới"}, "item.thien_cong_hap": {"name": "Thiên Công Hạp", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Sinh 2.8 linh lực mỗi lượt · Thần thức +3 · Căn cốt +2 · Chiếm 4 ô lưới"}, "item.trung_sa_tich": {"name": "Trứng Sa Tích", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng vỏ dày màu cát, vùi trong cát nóng mới ấm."}, "item.trung_bang_so": {"name": "Trứng Bằng Sồ", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng chim bằng to bằng nắm tay, vỏ lốm đốm nâu."}, "item.trung_hac_phong_bao": {"name": "Trứng Hắc Phong Báo", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng đen bóng, sờ vào thấy hơi gió lùa qua kẽ tay."}, "item.trung_bach_ngac": {"name": "Trứng Bạch Ngạc", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng trắng dài như quả bầu nhỏ, đào từ bãi bùn ven sông."}, "item.trung_hoa_vu_ke": {"name": "Trứng Hỏa Vũ Kê", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng vỏ đỏ, cầm lâu nóng rát tay."}, "item.trung_thanh_vu_hac": {"name": "Trứng Thanh Vũ Hạc", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Trứng hạc xanh nhạt, nhẹ như không."}, "item.trung_thanh_van_quy": {"name": "Trứng Thanh Văn Quy", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Trứng rùa tròn, vỏ đã nổi vân ô như bàn cờ."}, "item.trung_boi_son_quy": {"name": "Trứng Bối Sơn Quy", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng rùa to bằng chum nước, vỏ bám rêu đá như hòn cuội lâu năm."}, "item.trung_liet_khong_ung": {"name": "Trứng Liệt Không Ưng", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Trứng xám ánh thép, gõ vào kêu như gõ lưỡi đao."}, "item.trung_phan_son_ho": {"name": "Trứng Phần Sơn Hổ", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Trứng đỏ sẫm vằn đen, đặt lên ổ rơm thì rơm xém dần từng sợi."}, "item.trung_bich_lan_mang": {"name": "Trứng Bích Lân Mãng", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Trứng dài, vỏ mềm xanh như lá non, có rễ nhỏ bám ra ngoài."}, "item.trung_ngoc_tho": {"name": "Trứng Ngọc Thố", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng trắng trong như ngọc, đêm trăng tròn tự sáng lên một quầng mờ."}, "item.trung_cam_ly": {"name": "Trứng Cẩm Lý", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Chùm trứng cá năm màu bọc trong túi lụa ướt, chỉ một hạt có con."}, "item.trung_tam_bao_dieu": {"name": "Trứng Tầm Bảo Điêu", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Trứng nhỏ vỏ vàng sẫm, đào được dưới một hũ bạc chôn."}, "item.trung_thanh_dieu": {"name": "Trứng Thanh Điểu", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Trứng chim xanh biếc, trên vỏ có ba vệt như ba ngón chân."}, "item.au_trung_kim_giap": {"name": "Kim Giáp Ấu Trùng", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Con sâu trắng cuộn trong ống tre, lưng đã nhú vỏ ánh đồng."}, "item.au_trung_doc_ngo": {"name": "Độc Ngô Ấu Trùng", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Rết non dài bằng đốt tay, còn trong vỏ trứng mỏng như giấy."}, "item.au_trung_hac_chu": {"name": "Hắc Chu Ấu Trùng", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bọc tơ đen to bằng hạt nhãn, trong có một chấm đỏ."}, "item.au_trung_bich_hat": {"name": "Bích Hạt Ấu Trùng", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bọ cạp non xanh nhạt nằm dưới miếng đá đắp rêu trong hũ."}, "item.au_trung_huyet_co": {"name": "Huyết Cổ Ấu Trùng", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Mấy sợi chỉ đỏ ngọ nguậy trong ống sứ, ống luôn ấm như hơi người."}, "item.pham_thi": {"name": "Phàm Thi", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Xác phàm nhân quấn chiếu, dán phù vàng trên trán để giữ không rữa."}, "item.co_mo_bach_cot": {"name": "Cổ Mộ Bạch Cốt", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Bộ xương nguyên vẹn đào ở mộ cổ, khớp xương xâu bằng dây đồng."}, "item.tram_ho_thi": {"name": "Trầm Hồ Thi", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Xác chết đuối vớt dưới đáy hồ, bọc trong tấm lưới cá còn ướt sũng."}, "item.huyet_tri_cot": {"name": "Huyết Trì Cốt", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Bộ xương vớt từ ao máu dưới đàn tế cũ, đỏ thẫm từ sọ tới gót."}, "item.tu_si_thi_hai": {"name": "Tu Sĩ Thi Hài", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Xác tu sĩ Luyện Khí chết đã lâu mà da chỉ sạm đen, gõ vào cứng như gỗ lim."}, "item.dang_trien_thi_hai": {"name": "Đằng Triền Thi Hài", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Xác cắt ra từ gốc dây leo cổ thụ, dây vẫn quấn kín từ cổ tới chân."}, "item.han_bang_thi_quan": {"name": "Hàn Băng Thi Quan", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Quan tài băng cắt từ vách hang Vạn Băng Thi Động, xác bên trong nằm thẳng như ngủ."}, "item.bach_mao_thi_quan": {"name": "Bạch Mao Thi Quan", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Quan tài gỗ hòe đóng bảy cây đinh đồng."}, "item.huyet_ngoc_quan": {"name": "Huyết Ngọc Quan", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Quan tài ngọc đỏ, xác nằm trong nhẹ như bấc mà móng tay dài cong."}, "item.bat_hoa_dong_cot": {"name": "Bất Hóa Đồng Cốt", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Bộ xương nghìn năm đã hóa sắc đồng, gõ vào ngân như chuông."}, "item.toa_hon_ho_lo": {"name": "Tỏa Hồn Hồ Lô", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Hồ lô khô bịt nút sáp, nhốt một hồn người chết đói."}, "item.hon_phien_tan": {"name": "Hồn Phiên Tàn", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lá phiên đen rách mép, còn giữ một âm hồn chưa tan."}, "item.tram_hon_binh": {"name": "Trầm Hồn Bình", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Bình gốm sứt miệng nút bằng rong khô, nhốt hồn một thủy quỷ."}, "item.chien_hon_phien": {"name": "Chiến Hồn Phiên", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Lá cờ trận nhặt ở cổ chiến trường, vải mục mà cán sắt còn chắc."}, "item.le_hon_phien": {"name": "Lệ Hồn Phiên", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Phiên trắng thêu chữ bằng tóc người, nhốt một lệ quỷ oán khí chưa tan."}, "item.u_minh_hon_phien": {"name": "U Minh Hồn Phiên", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Phiên lụa đen chín tầng, tầng trong cùng có giọng nữ hát ru."}, "item.bach_quy_vuong_phien": {"name": "Bách Quỷ Vương Phiên", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Phiên đen viền xương sọ, giam hồn một quỷ vương mất ngai."}, "item.linh_nhuc_can": {"name": "Linh Nhục Can", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Thịt yêu thú cấp thấp phơi khô với muối linh thảo."}, "item.yeu_lang_nhuc": {"name": "Yêu Lang Nhục", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Thịt sói yêu ướp huyết, gói lá chuối."}, "item.bach_thu_cao": {"name": "Bách Thú Cao", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Cao nấu từ xương trăm loài thú, đen sánh như hắc ín."}, "item.tu_lan_thao": {"name": "Tử Lân Thảo", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Cỏ tía lá như vảy cá, mọc nơi yêu thú lớn hay nằm."}, "item.thu_vuong_tuy": {"name": "Thú Vương Tủy", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tủy xương yêu vương đông thành khối ngà, đựng trong hộp ngọc."}, "item.thai_co_thu_huyet": {"name": "Thái Cổ Thú Huyết", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Một giọt máu thú thời thái cổ phong trong hổ phách."}, "item.am_thi_tho": {"name": "Âm Thi Thổ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Đất đen lấy dưới đáy huyệt cũ, bóp lại thấy lạnh và nhớt."}, "item.thi_am_chau": {"name": "Thi Âm Châu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Hạt châu xám kết từ thi khí trong miệng xác lâu năm."}, "item.thi_huyet_tinh": {"name": "Thi Huyết Tinh", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Máu đen đông lại thành tinh thể dưới tim cương thi."}, "item.cuong_sat_tinh": {"name": "Cương Sát Tinh", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Khối sát khí đặc lại ở huyệt dưỡng thi trăm năm, sờ vào buốt như băng."}, "item.huyet_sat_chau": {"name": "Huyết Sát Châu", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Hạt châu đỏ sẫm kết trong bụng phi cương, bên trong như có máu cuộn."}, "item.cuu_u_thi_hach": {"name": "Cửu U Thi Hạch", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Hạch thi đen tuyền lấy từ xác cổ tu chôn dưới chín tầng đất."}, "item.hon_phach_tan": {"name": "Hồn Phách Tàn", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Mảnh hồn vụn chưa kịp tan, chập chờn như đốm lân tinh."}, "item.am_phach_chau": {"name": "Âm Phách Châu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Hạt châu mờ đục kết từ âm khí nơi có người chết oan."}, "item.oan_hon_tinh": {"name": "Oán Hồn Tinh", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Oán khí của cả một làng chết dịch đọng lại thành viên đá xanh."}, "item.le_phach_tinh": {"name": "Lệ Phách Tinh", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Giọt lệ đông của lệ quỷ, trong như thủy tinh mà lạnh như băng."}, "item.u_minh_hon_tinh": {"name": "U Minh Hồn Tinh", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Hồn tinh lấy từ âm địa sâu, tỏa ánh xanh tím."}, "item.cuu_u_hon_hach": {"name": "Cửu U Hồn Hạch", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Hạch hồn của quỷ vương tan xác, nặng như chì."}, "item.thiet_moc_tiet": {"name": "Thiết Mộc Tiết", "quality": 1, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 1 · Đoạn gỗ thiết mộc phơi khô, gõ kêu như sắt, thợ khôi đẽo ra thay khớp gãy."}, "item.thanh_dong_khau": {"name": "Thanh Đồng Khấu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Chốt khớp đúc bằng thanh đồng pha linh kim, lắp vào là tay khôi hết lỏng lẻo."}, "item.huyen_van_phan": {"name": "Huyền Văn Phấn", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Bột đá huyền văn trộn dầu tùng, tô lại trận văn mờ trên thân khôi thì lõi chạy êm như mới."}, "item.xich_kim_dich": {"name": "Xích Kim Dịch", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Linh kim nấu chảy giữ trong ống ngọc, rót vào vết nứt trên giáp khôi thì liền lại không…"}, "item.tinh_than_sa": {"name": "Tinh Thần Sa", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Cát đen nhặt nơi sao băng rơi, lấp lánh như trời đêm, rắc vào lõi khôi thì trận văn tự…"}, "item.hon_nguyen_kim_tuy": {"name": "Hỗn Nguyên Kim Tủy", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Tủy kim lấy từ lòng mạch khoáng vạn năm, một giọt nặng như hòn sắt, đúc vào lõi thì khôi…"}, "item.phong_thao_nho": {"name": "Phong Thảo Nhỏ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Cỏ mọc ở đỉnh gió, thú nhỏ nhai vào thì thân nhẹ như lông."}, "item.kim_tinh_phien": {"name": "Kim Tinh Phiến", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Mảnh khoáng kim vụn có vị tanh sắt, loài thú ưa cắn xé rất thích gặm."}, "item.linh_kim_vun": {"name": "Linh Kim Vụn", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Phoi linh kim vụn còn sót khi đúc pháp khí, đổ vào lõi khôi lỗi thì thân nó thêm chắc."}, "item.thi_khi_nang": {"name": "Thi Khí Nang", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Túi da bọc thi khí gom ở loạn táng cương, mở nút ra là mùi mộ cũ xộc lên."}, "item.huyet_tinh_yeu_thu": {"name": "Huyết Tinh Yêu Thú", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Giọt tinh huyết yêu thú đã luyện kết, đỏ sẫm."}, "item.trung_ngan_giac_loc": {"name": "Trứng Ngân Giác Lộc", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Quả trứng trắng như ngọc, ấp cạnh người thì vỏ ấm dần."}, "item.do_pho_moc_khoi": {"name": "Đồ Phổ Mộc Khôi", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Ngọc giản khắc đồ phổ một con khôi lỗi gỗ, kèm khẩu quyết ráp khớp."}, "item.trung_giap_phien": {"name": "Trùng Giáp Phiến", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Mảnh vỏ cánh trùng ánh vàng đồng, gõ vào nghe cạch như sắt."}, "item.thanh_doc_nang": {"name": "Thanh Độc Nang", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Túi độc xanh dưới hàm rết, to bằng hạt đỗ."}, "item.kim_giap_xac": {"name": "Kim Giáp Xác", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lớp xác Phệ Kim Trùng lột ra, còn nguyên hình con trùng."}, "item.chu_doc_nang": {"name": "Chu Độc Nang", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Túi độc nhện đen, đặc như mực."}, "item.bich_hat_vi": {"name": "Bích Hạt Vĩ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Khúc đuôi bọ cạp xanh biếc, ngòi còn rỉ nước."}, "item.co_huyet_tinh": {"name": "Cổ Huyết Tinh", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Hạt máu đông kết trong bụng Huyết Cổ, đỏ thẫm và ấm như vừa rời mạch."}, "item.phe_kim_nha": {"name": "Phệ Kim Nha", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Cặp hàm trùng cắn thủng giáp sắt, mép răng mòn thành lưỡi cưa."}, "item.ngu_doc_dich": {"name": "Ngũ Độc Dịch", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Nước độc vắt từ Ngũ Độc Cổ, đổi màu theo góc nhìn."}, "item.kim_trung_si": {"name": "Kim Trùng Sí", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Cánh sắt của kim trùng, mỏng như giấy mà chém không đứt."}, "item.that_thai_doc_nang": {"name": "Thất Thải Độc Nang", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Túi độc bảy màu xếp lớp như cầu vồng."}, "item.trung_vuong_giap": {"name": "Trùng Vương Giáp", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Mai lưng trùng vương, ánh vàng sẫm, đã ăn qua trăm món pháp khí."}, "item.thien_tam_ti": {"name": "Thiên Tằm Ti", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Tơ cổ mẫu nhả ra, trắng mà ánh đỏ như có máu chạy bên trong."}, "item.ngu_doc_co_tam": {"name": "Ngũ Độc Cổ Tâm", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Quả tim năm ngăn của Cổ Vương, mỗi ngăn một thứ độc, vẫn còn đập chậm trong hộp ngọc."}, "item.duong_thu_quyet": {"name": "Dưỡng Thú Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +11% · Khí huyết +2% · Chiếm 2 ô lưới"}, "item.bach_thu_thong_ngu": {"name": "Bách Thú Thông Ngữ", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +20% · Thần thức +1 · Chiếm 4 ô lưới"}, "item.muc_yeu_kinh": {"name": "Mục Yêu Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Khí huyết +3% · Chiếm 5 ô lưới"}, "item.van_thu_quy_tong": {"name": "Vạn Thú Quy Tông", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +47% · Khí huyết +3% · Thần thức +2 · Chiếm 5 ô lưới"}, "item.thu_hoang_chan_kinh": {"name": "Thú Hoàng Chân Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +66% · Khí huyết +5% · Thần thức +2 · Chiếm 6 ô lưới"}, "item.bach_thu_cuong_hong": {"name": "Bách Thú Cuồng Hống", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.van_thu_te_minh": {"name": "Vạn Thú Tề Minh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.ngu_thu_hoan": {"name": "Ngự Thú Hoàn", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 2 ô lưới"}, "item.khu_yeu_tien": {"name": "Khu Yêu Tiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.linh_thu_dai": {"name": "Linh Thú Đại", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.26 linh lực mỗi lượt · Tốc độ tu luyện +8% · Chiếm 2 ô lưới"}, "item.bach_thu_linh_bai": {"name": "Bách Thú Linh Bài", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 1.95 linh lực mỗi lượt · Khí huyết +4% · Hộ thể +1.5% · Chiếm 3 ô lưới"}, "item.luyen_thi_bi_luc": {"name": "Luyện Thi Bí Lục", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Khí huyết +2% · Thần thức +1 · Chiếm 4 ô lưới"}, "item.thi_sat_chan_kinh": {"name": "Thi Sát Chân Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Khí huyết +4% · Hộ thể +1% · Chiếm 5 ô lưới"}, "item.cuu_u_thi_kinh": {"name": "Cửu U Thi Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +48% · Khí huyết +6% · Hộ thể +2% · Chiếm 5 ô lưới"}, "item.bat_hu_thi_kinh": {"name": "Bất Hủ Thi Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +66% · Khí huyết +8% · Hộ thể +2% · Chiếm 6 ô lưới"}, "item.thu_thi_an": {"name": "Thu Thi Ấn", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thi_no_chu": {"name": "Thi Nộ Chú", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thi_vuong_hieu_lenh": {"name": "Thi Vương Hiệu Lệnh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.thi_cot_tien": {"name": "Thi Cốt Tiên", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.duong_thi_quan": {"name": "Dưỡng Thi Quan", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.thi_sat_trao": {"name": "Thi Sát Trảo", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.thi_hoang_an": {"name": "Thi Hoàng Ấn", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.thi_vuong_cot_truong": {"name": "Thi Vương Cốt Trượng", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.tu_am_bai": {"name": "Tụ Âm Bài", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.22 linh lực mỗi lượt · Khí huyết +2% · Hộ thể +1% · Chiếm 2 ô lưới"}, "item.huyen_am_thi_dinh": {"name": "Huyền Âm Thi Đỉnh", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Sinh 2.8 linh lực mỗi lượt · Khí huyết +6% · Hộ thể +1% · Chiếm 3 ô lưới"}, "item.cuu_am_thi_quan": {"name": "Cửu Âm Thi Quan", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Sinh 5.2 linh lực mỗi lượt · Khí huyết +10% · Hộ thể +2% · Thần thức +1 · Chiếm 5 ô lưới"}, "item.thu_thu_phu": {"name": "Thu Thú Phù", "quality": 2, "cat": "Phù Lục", "desc": "Phẩm 2 · Giấy vàng vẽ một vòng dây leo khép kín, nét cuối để hở chờ dán."}, "item.thu_linh_phu": {"name": "Thu Linh Phù", "quality": 3, "cat": "Phù Lục", "desc": "Phẩm 3 · Phù sư se tơ nhện yêu vào nét dây leo, vẽ chín vòng lồng nhau."}, "item.dp_thu_thu_phu": {"name": "Thu Thú Phù Phương", "quality": 2, "cat": "Đan Phương", "desc": "Phẩm 2 · Công thức chế phù: Thu Thú Phù"}, "item.dp_thu_linh_phu": {"name": "Thu Linh Phù Phương", "quality": 3, "cat": "Đan Phương", "desc": "Phẩm 3 · Công thức chế phù: Thu Linh Phù"}, "item.tran_van_giap_da": {"name": "Giáp Thạch Trận Văn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Tờ giấy da khắc văn trận hình mai rùa, dán vào ngực khôi lỗi thì thân nó phủ một lớp vỏ…"}, "item.tran_van_yeu_nha": {"name": "Yêu Nha Trận Văn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Văn trận vẽ hàm răng lởm chởm, khắc vào tay khôi lỗi thì nó biết cắn xé như yêu thú."}, "item.duong_co_quyet": {"name": "Dưỡng Cổ Quyết", "quality": 2, "cat": "Công Pháp", "desc": "Phẩm 2 · Sinh 1 linh lực mỗi lượt · Tốc độ tu luyện +12% · Chiếm 3 ô lưới"}, "item.bach_trung_kinh": {"name": "Bách Trùng Kinh", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Sinh 1.75 linh lực mỗi lượt · Tốc độ tu luyện +21% · Thần thức +1 · Chiếm 4 ô lưới"}, "item.doc_co_chan_kinh": {"name": "Độc Cổ Chân Kinh", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Sinh 2.75 linh lực mỗi lượt · Tốc độ tu luyện +33% · Kháng tâm ma +3% · Chiếm 5 ô lưới"}, "item.co_mau_tam_kinh": {"name": "Cổ Mẫu Tâm Kinh", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Sinh 4 linh lực mỗi lượt · Tốc độ tu luyện +48% · Khí huyết +3% · Chiếm 6 ô lưới"}, "item.van_co_thien_kinh": {"name": "Vạn Cổ Thiên Kinh", "quality": 6, "cat": "Công Pháp", "desc": "Phẩm 6 · Sinh 5.5 linh lực mỗi lượt · Tốc độ tu luyện +66% · Khí huyết +6% · Chiếm 6 ô lưới"}, "item.thu_co_an": {"name": "Thu Cổ Ấn", "quality": 3, "cat": "Công Pháp", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.bach_co_phe_than": {"name": "Bách Cổ Phệ Thân", "quality": 4, "cat": "Công Pháp", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.co_huyet_phan_bo": {"name": "Cổ Huyết Phản Bộ", "quality": 5, "cat": "Công Pháp", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.co_dinh": {"name": "Cổ Đỉnh", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.van_co_phien": {"name": "Vạn Cổ Phiên", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.duong_co_ung": {"name": "Dưỡng Cổ Ung", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Khí huyết +6% · Thần thức +2 · Chiếm 2 ô lưới"}, "item.bach_co_sao": {"name": "Bách Cổ Sào", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Khí huyết +8% · Hộ thể +3% · Chiếm 3 ô lưới"}, "item.trung_bach_linh_ho": {"name": "Trứng Bạch Linh Hồ", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng trắng nhỏ bọc một lớp lông tơ mịn, sờ vào ấm như má người."}, "item.trung_kim_mao_thu": {"name": "Trứng Kim Mao Thử", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng bằng đầu ngón cái, vỏ lấm tấm vàng như rắc kim nhũ."}, "item.trung_ngan_nguyet_au_lang": {"name": "Trứng Ngân Nguyệt Lang", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng xám bạc, một mặt có vệt trắng cong như trăng non."}, "item.trung_bach_van_au_ho": {"name": "Trứng Bạch Văn Hổ", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng trắng vằn đen như da hổ, nặng tay hơn trông thấy."}, "item.trung_thanh_ngoc_linh_xa": {"name": "Trứng Thanh Ngọc Linh Xà", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng rắn dài, vỏ mềm xanh trong như ngọc."}, "item.trung_bach_hac": {"name": "Trứng Bạch Hạc", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng hạc trắng ngà, thon dài, nhẹ như cầm một nắm mây."}, "item.trung_hoa_nha": {"name": "Trứng Hỏa Nha", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng quạ đen lốm đốm đỏ, ổ rơm lót dưới cháy xém một vòng."}, "item.trung_thanh_nguu": {"name": "Trứng Thanh Ngưu", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Trứng to bằng cái đấu, vỏ xanh màu đá thanh, vân như thớ đá núi."}, "item.trung_mac_ngoc_linh_mieu": {"name": "Trứng Mặc Ngọc Linh Miêu", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Trứng đen bóng như mực mài, trên vỏ có hai đốm xanh như hai con mắt khép."}, "item.trung_ly_long": {"name": "Trứng Ly Long", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng lam sẫm, vỏ mờ vân vảy, ôm vào là nghe tiếng sóng."}, "item.trung_hoa_lan": {"name": "Trứng Hỏa Lân", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng đỏ như than hồng, nóng mà không bỏng tay người lương thiện."}, "item.trung_huyen_quy": {"name": "Trứng Huyền Quy", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng đen nặng như đá, vỏ lạnh buốt, mặt có bảy chấm trắng xếp hình sao bắc đẩu."}, "item.trung_hoa_loan": {"name": "Trứng Hỏa Loan", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng vỏ đỏ son, mỏng như sứ, soi lên thấy bóng lửa cuộn bên trong."}, "item.trung_thanh_loan": {"name": "Trứng Thanh Loan", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Trứng xanh ngọc, cầm lên nghe như có tiếng chim hót rất xa."}, "item.thanh_xa_cham": {"name": "Thanh Xà Châm", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.ham_doc_chau": {"name": "Hàm Độc Châu", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Khí huyết +6% · Thần thức +2 · Chiếm 2 ô lưới"}, "item.ngo_cong_cau": {"name": "Ngô Công Câu", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.that_bo_doc_kiem": {"name": "Thất Bộ Độc Kiếm", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.bich_thiem_boi": {"name": "Bích Thiềm Bội", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Khí huyết +12% · Hộ thể +8% · Thân pháp +2 · Chiếm 3 ô lưới"}, "item.cuu_doc_thien_la": {"name": "Cửu Độc Thiên La", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.doc_diem_lo": {"name": "Độc Diễm Lô", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.tho_phong_sao": {"name": "Thổ Phong Sào", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 3 ô lưới"}, "item.ngu_co_dich": {"name": "Ngự Cổ Địch", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.long_phuong_hong_chuc": {"name": "Long Phượng Hồng Chúc", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.hop_hoan_huong_nang": {"name": "Hợp Hoan Hương Nang", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Tốc độ tu luyện +4% · Thân pháp +1 · Khí vận +1 · Chiếm 2 ô lưới"}, "item.that_thai_hong_lang": {"name": "Thất Thải Hồng Lăng", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.lac_anh_cham": {"name": "Lạc Anh Châm", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.uyen_uong_boi": {"name": "Uyên Ương Bội", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 1.93 linh lực mỗi lượt · Tốc độ tu luyện +4% · Ẩn tức +1000% · Thân pháp +2 · Chiếm 4 ô lưới"}, "item.tuy_huong_phong_linh": {"name": "Túy Hương Phong Linh", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.me_tinh_kinh": {"name": "Mê Tình Kính", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 4 ô lưới"}, "item.giao_boi_ngoc_tran": {"name": "Giao Bôi Ngọc Trản", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.hong_loan_thien_ti": {"name": "Hồng Loan Thiên Ti", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.noan_ngoc_huong_lo": {"name": "Noãn Ngọc Hương Lô", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Sinh 3.64 linh lực mỗi lượt · Ẩn tức +2000% · Thần thức +2 · Thân pháp +2 · Chiếm 4 ô lưới"}, "item.dao_hoa_mi_phien": {"name": "Đào Hoa Mị Phiến", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 6 ô lưới"}, "item.tang_khi_ngoc_boi": {"name": "Tàng Khí Ngọc Bội", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Sinh 0.7 linh lực mỗi lượt · Ẩn tức +1000% · Chiếm 1 ô lưới"}, "item.am_sa_bao": {"name": "Ám Sa Bào", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Ẩn tức +1000% · Thân pháp +2 · Chiếm 2 ô lưới"}, "item.tang_phong_hoan": {"name": "Tàng Phong Hoàn", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Sinh 1.2 linh lực mỗi lượt · Ẩn tức +2000% · Chiếm 2 ô lưới"}, "item.huyen_am_sa_y": {"name": "Huyền Âm Sa Y", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Ẩn tức +2000% · Thân pháp +3 · Chiếm 3 ô lưới"}, "item.an_linh_chau": {"name": "Ẩn Linh Châu", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Sinh 1.9 linh lực mỗi lượt · Ẩn tức +3000% · Chiếm 3 ô lưới"}, "item.thien_huyen_dien_cu": {"name": "Thiên Huyễn Diện Cụ", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Sinh 2.8 linh lực mỗi lượt · Ẩn tức +4500% · Thân pháp +1 · Chiếm 4 ô lưới"}, "item.bich_lan_quy_dang": {"name": "Bích Lân Quỷ Đăng", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.han_hon_kinh": {"name": "Hàn Hồn Kính", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 6 ô lưới"}, "item.bach_cot_dich": {"name": "Bạch Cốt Địch", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.toa_phach_ngoc": {"name": "Tỏa Phách Ngọc", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Kháng tâm ma +3% · Thần thức +1 · Chiếm 1 ô lưới"}, "item.khoc_tang_bong": {"name": "Khốc Tang Bổng", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.le_quy_dien": {"name": "Lệ Quỷ Diện", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Khí huyết +3% · Hộ thể +4% · Ẩn tức +1000% · Thân pháp +1 · Chiếm 3 ô lưới"}, "item.phan_quan_but": {"name": "Phán Quan Bút", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 5 ô lưới"}, "item.am_hoe_con": {"name": "Âm Hòe Côn", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.that_tinh_quan_dinh": {"name": "Thất Tinh Quan Đinh", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.thi_du_dang": {"name": "Thi Du Đăng", "quality": 4, "cat": "Pháp Khí", "desc": "Phẩm 4 · Chiếm 4 ô lưới"}, "item.bang_thi_cot_kiem": {"name": "Băng Thi Cốt Kiếm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.huyet_hoa_cham": {"name": "Huyết Hỏa Châm", "quality": 2, "cat": "Pháp Khí", "desc": "Phẩm 2 · Chiếm 2 ô lưới"}, "item.thuc_huyet_liem": {"name": "Thực Huyết Liêm", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.huyet_dang_tien": {"name": "Huyết Đằng Tiên", "quality": 3, "cat": "Pháp Khí", "desc": "Phẩm 3 · Chiếm 3 ô lưới"}, "item.huyet_anh_thu": {"name": "Huyết Ảnh Thứ", "quality": 5, "cat": "Pháp Khí", "desc": "Phẩm 5 · Chiếm 3 ô lưới"}, "item.thi_huyet_ma_thuong": {"name": "Thị Huyết Ma Thương", "quality": 6, "cat": "Pháp Khí", "desc": "Phẩm 6 · Chiếm 5 ô lưới"}, "item.xich_uyen_ma_kiem": {"name": "Xích Uyên Ma Kiếm", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.huyet_tuyen_ma_binh": {"name": "Huyết Tuyền Ma Bình", "quality": 7, "cat": "Pháp Khí", "desc": "Phẩm 7 · Chiếm 5 ô lưới"}, "item.tran_ban_cau_hon": {"name": "Câu Hồn Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn xương người mài phẳng, móc bạc cắm quanh mép; kẻ nào ngã trong vòng trận thì hồn bị…"}, "item.tran_ban_tu_hon": {"name": "Tụ Hồn Trận Bàn", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn gỗ hòe đen tẩm máu, chuông đồng nhỏ treo bốn góc tự rung khi có người chết gần, gọi…"}, "item.tran_ban_cuu_u": {"name": "Cửu U Trận Bàn", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn đá âm lạnh khắc chín tầng địa ngục, khí đen bò ra như tay người, kéo kẻ vừa ngã đứng…"}, "item.tran_ban_dan_linh": {"name": "Dẫn Linh Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn trúc tím khắc những đường dẫn như rãnh nước, linh lực phe bày theo rãnh chảy thẳng…"}, "item.tran_ban_thong_mach": {"name": "Thông Mạch Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn ngọc khắc hình kinh mạch người, đặt xuống thì bùa chú và phép trói của phe bày bám…"}, "item.tran_ban_thien_co": {"name": "Thiên Cơ Trận Bàn", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn la bàn bằng ngọc ấm, kim xoay không ngừng chỉ vào sơ hở của địch; phép hiểm nào của…"}, "item.tran_ban_thanh_moc_duc_linh": {"name": "Thanh Mộc Dục Linh Trận", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn gỗ xanh còn đâm chồi non ở mép, đặt cạnh linh điền thì đất ẩm và thơm mùi cỏ."}, "item.tran_ban_xuan_phong_hoa_vu": {"name": "Xuân Phong Hóa Vũ Trận", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn ngọc xanh lục luôn rịn sương, trên linh điền gió xuân thổi và mưa bụi rơi quanh năm."}, "item.tran_ban_van_moc_hoi_xuan": {"name": "Vạn Mộc Hồi Xuân Trận", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn khắc từ lõi một cây linh mộc nghìn năm, cây cỏ quanh nó lớn trông thấy theo từng ngày."}, "item.tran_ban_huyet_te": {"name": "Huyết Tế Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn đá đỏ thẫm có rãnh máu chạy vòng, máu ai đổ trong trận cũng theo rãnh chảy về người…"}, "item.tran_ban_van_huyet": {"name": "Vạn Huyết Trận Bàn", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn đồng đúc từ binh khí trên chiến trường cũ, mùi tanh không bao giờ tan; mỗi mạng ngã…"}, "item.tran_ban_huyet_hai": {"name": "Huyết Hải Trận Bàn", "quality": 7, "cat": "Khác", "desc": "Phẩm 7 · Bàn huyết ngọc lõi sóng sánh như chứa biển máu, trận càng nhiều người chết thì kẻ bày…"}, "item.tran_ban_dang_la": {"name": "Đằng La Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn gỗ quấn rễ khô, bày ra thì dây leo mọc kín bốn phía, chặn mọi lối thoát."}, "item.tran_ban_thien_la": {"name": "Thiên La Khốn Trận", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn bạc đan lưới tơ kim loại, bày ra thì trời đất như bị chụp trong một tấm lưới sáng."}, "item.tran_ban_toa_long": {"name": "Tỏa Long Trận", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Chín sợi xích huyền thiết khắc quanh bàn, tương truyền từng giam được một con giao long."}, "item.tran_ban_liem_tuc": {"name": "Liễm Tức Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn gỗ mỏng khắc trận văn chìm, bày ra thì hơi thở và linh khí quanh người lặng như tắt."}, "item.tran_ban_van_vu": {"name": "Vân Vụ Mê Trận", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Mặt bàn ngọc trắng luôn đọng một lớp hơi nước, bày ra thì sương mù dâng kín, người đứng…"}, "item.tran_ban_bat_quai_me_tung": {"name": "Bát Quái Mê Tung Trận", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Tám quẻ xoay chậm quanh tâm bàn, kẻ lạc vào thấy đường dưới chân đổi hướng mỗi bước."}, "item.tran_ban_canh_kim": {"name": "Canh Kim Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn thép trắng cắm tám mũi kim nhỏ, kim khí trong trận sắc đến rát da, đòn hệ Kim của phe…"}, "item.tran_ban_thai_bach": {"name": "Thái Bạch Trận Bàn", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn bạc khảm một mảnh sao băng, đêm nào cũng hút ánh sao Thái Bạch, khiến kiếm khí hệ Kim…"}, "item.tran_ban_at_moc": {"name": "Ất Mộc Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn gỗ đào còn nảy mầm non ở mép, mộc khí trong trận dày đặc, đòn hệ Mộc của phe bày mạnh…"}, "item.tran_ban_thanh_de": {"name": "Thanh Đế Trận Bàn", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn ngọc xanh khắc tượng Thanh Đế cầm cành liễu, đặt xuống đất là rễ cây quanh đó trồi…"}, "item.tran_ban_quy_thuy": {"name": "Quý Thủy Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn đá lam lúc nào cũng đọng hơi nước, thủy khí trong trận nặng trĩu, đòn hệ Thủy của phe…"}, "item.tran_ban_huyen_minh": {"name": "Huyền Minh Trận Bàn", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn băng ngọc vớt từ đáy biển Bắc, nước đen cuộn quanh vòng trận, đòn hệ Thủy nặng như…"}, "item.tran_ban_ly_hoa": {"name": "Ly Hỏa Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn đồng đỏ khắc quẻ Ly, cầm lâu nóng bỏng tay, đòn hệ Hỏa của phe bày trong trận cháy…"}, "item.tran_ban_binh_hoa": {"name": "Bính Hỏa Trận Bàn", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn hỏa ngọc giữa có một đốm lửa không tắt, trận khởi thì đất trong vòng nứt nẻ, đòn hệ…"}, "item.tran_ban_chu_tuoc": {"name": "Chu Tước Trận Bàn", "quality": 7, "cat": "Khác", "desc": "Phẩm 7 · Bàn khảm một chiếc lông đỏ rực tương truyền của Chu Tước, trận khởi thì bóng chim lửa…"}, "item.tran_ban_mau_tho": {"name": "Mậu Thổ Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn đất vàng nện chặt nặng như tảng đá, thổ khí trong trận dày, đòn hệ Thổ của phe bày…"}, "item.tran_ban_hau_tho": {"name": "Hậu Thổ Trận Bàn", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn đá vàng khắc mạch núi chín châu, đặt xuống thì mặt đất trong vòng trận rung theo từng…"}, "item.tran_ban_pha_giap": {"name": "Phá Giáp Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn sắt đen khắc chi chít vết khoan, trận khởi thì linh quang hộ thân bên kia mỏng như…"}, "item.tran_ban_toai_bich": {"name": "Toái Bích Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn ngọc bích cố ý để rạn một đường giữa, lá chắn nào dựng trong vòng trận cũng rạn theo…"}, "item.tran_ban_pha_quan": {"name": "Phá Quân Trận Bàn", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn đồng cổ khắc bảy sao Bắc Đẩu, sao Phá Quân khảm hồng ngọc; thuẫn pháp bên kia vừa…"}, "item.tran_ban_thach_bich": {"name": "Thạch Bích Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Phiến đá xám khắc bốn góc tường, bày ra thì quanh người dựng một vách đất mờ."}, "item.tran_ban_huyen_quy": {"name": "Huyền Quy Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn mai rùa đen, vân giáp chia mười ba ô, bày ra thì một bóng rùa lớn phủ lên chỗ ngồi."}, "item.tran_ban_kim_cang": {"name": "Kim Cang Hộ Trận", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn đồng vàng nặng như núi, trận văn tụ thành một chữ Trấn, đao kiếm chém vào chỉ tóe lửa."}, "item.tran_ban_van_nhac": {"name": "Vạn Nhạc Trấn Sơn Trận", "quality": 7, "cat": "Khác", "desc": "Phẩm 7 · Trong bàn ngọc vàng in bóng vạn ngọn núi, bày ra thì quần sơn hư ảnh đứng chắn quanh…"}, "item.tran_ban_tam_tai_kiem": {"name": "Tam Tài Kiếm Trận", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Ba thanh kiếm sắt nhỏ cắm trên bàn gỗ theo thế Thiên Địa Nhân, một kiếm động thì hai kiếm…"}, "item.tran_ban_lien_hoan_kiem": {"name": "Liên Hoàn Kiếm Trận", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bảy vòng kiếm văn móc vào nhau như xích, kiếm khí trúng một người là vạ lây kẻ đứng cạnh."}, "item.tran_ban_xich_diem_kiem": {"name": "Xích Diễm Kiếm Trận", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Sáu thanh kiếm nhỏ khắc vân lửa xếp vòng trên bàn xương, kiếm khí chém ra kéo theo lửa…"}, "item.tran_ban_cuu_cung_kiem": {"name": "Cửu Cung Kiếm Trận", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Bàn thép chia chín cung, mỗi cung giấu một luồng kiếm khí, bày ra thì cả sân rít tiếng…"}, "item.tran_ban_cuu_tieu_loi": {"name": "Cửu Tiêu Lôi Trận", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Chín chốt gỗ cháy sét cắm quanh bàn hàn ngọc, sấm đánh trúng một người thì tia điện nhảy…"}, "item.tran_ban_tru_tien_kiem": {"name": "Tru Tiên Kiếm Trận", "quality": 7, "cat": "Khác", "desc": "Phẩm 7 · Bốn thanh kiếm cổ cắm bốn cửa bàn, sát khí lạnh tới mức sương đọng trên mép thép."}, "item.tran_ban_tan_linh": {"name": "Tán Linh Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn đất nung đục thủng chín lỗ, linh khí quanh bên kia rò qua lỗ mà tản mất."}, "item.tran_ban_doan_mach": {"name": "Đoạn Mạch Trận Bàn", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn đá đen khắc những đường trận văn cắt ngang nhau, chặn mạch linh khí chảy về phía địch."}, "item.tran_ban_tan_nguyen": {"name": "Tán Nguyên Trận Bàn", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn ngọc lục xoáy vào trong như mắt bão, kẻ đứng đối diện thổ nạp bao nhiêu cũng chỉ giữ…"}, "item.tran_ban_phong_mach": {"name": "Phong Mạch Trận", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn đá khắc bốn ấn phong bốn hướng, bày ra thì khí mạch quanh sân đông cứng, tiếng gọi…"}, "item.tran_ban_toa_linh": {"name": "Tỏa Linh Trận", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Mười hai chiếc khóa đồng nhỏ treo quanh bàn, bày ra thì linh khí trong sân như bị khóa…"}, "item.tran_ban_thien_cuong_toa_linh": {"name": "Thiên Cương Tỏa Linh Trận", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Ba mươi sáu sao Thiên Cương điểm trên bàn ngọc đen, kết thành một vòm sáng ngăn trong…"}, "item.tran_ban_suc_dia": {"name": "Súc Địa Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn đá xanh khắc chín vòng trận văn, giữa khảm một hạt ngọc vàng."}, "item.tran_ban_van_ly": {"name": "Vạn Lý Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn ngọc đen, trận văn chạy như mạch nước ngầm, chạm tay thấy đất dưới chân khẽ rung."}, "item.tran_ban_can_khon": {"name": "Càn Khôn Trận Bàn", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Hai nửa bàn bạch ngọc úp vào nhau, một nửa khắc núi, một nửa khắc biển."}, "item.tran_ban_tu_linh": {"name": "Tụ Linh Trận Bàn", "quality": 3, "cat": "Khác", "desc": "Phẩm 3 · Bàn ngọc xanh khảm năm viên linh thạch vụn, bày ra thì linh khí quanh chỗ ngồi tụ thành…"}, "item.tran_ban_ngu_hanh_tu_linh": {"name": "Ngũ Hành Tụ Linh Trận", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Năm góc bàn khảm năm màu đá, linh khí năm hệ xoay vòng quanh người ngồi giữa."}, "item.tran_ban_chu_thien_tu_linh": {"name": "Chu Thiên Tụ Linh Trận", "quality": 5, "cat": "Khác", "desc": "Phẩm 5 · Mặt bàn khắc đủ ba trăm sáu mươi tinh vị, đêm bày ra thì ánh sao rót thẳng xuống chỗ ngồi."}, "item.tran_ban_van_tuong_tu_linh": {"name": "Vạn Tượng Tụ Linh Trận", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Mặt bàn khắc núi sông thu nhỏ, đặt xuống là linh mạch quanh mười dặm như nghiêng cả về…"}, "item.tran_ban_hon_nguyen_tu_linh": {"name": "Hỗn Nguyên Tụ Linh Trận", "quality": 7, "cat": "Khác", "desc": "Phẩm 7 · Bàn ngọc không màu, nhìn lâu thấy bên trong như có trời đất mới mở, linh khí cuộn về…"}, "item.tran_ban_kho_moc": {"name": "Khô Mộc Trận Bàn", "quality": 2, "cat": "Khác", "desc": "Phẩm 2 · Bàn gỗ khô nứt chân chim, trận văn khắc theo vân cây chết; trong vòng trận, vết thương…"}, "item.tran_ban_tuyet_sinh": {"name": "Tuyệt Sinh Trận Bàn", "quality": 4, "cat": "Khác", "desc": "Phẩm 4 · Bàn đá xám rỉ một lớp sương lạnh, cây cỏ đặt cạnh héo trong một đêm; đan dược bên kia…"}, "item.tran_ban_tich_diet": {"name": "Tịch Diệt Trận Bàn", "quality": 6, "cat": "Khác", "desc": "Phẩm 6 · Bàn ngọc trắng lặng như tờ, trận khởi thì sinh cơ trong vòng bị rút cạn, kẻ bên kia hồi…"}, "item.hoa_nha_vu": {"name": "Hỏa Nha Vũ", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Lông quạ đen bóng, chóp lông đỏ như than chưa tắt."}, "item.tam_tuc_nha_trao": {"name": "Tam Túc Nha Trảo", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Móng quạ ba chân vàng sậm, cầm lâu nóng rát lòng bàn tay."}, "item.kim_o_vu": {"name": "Kim Ô Vũ", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Lông vũ vàng rực, đặt trong hộp ngọc mà nắp hộp vẫn hắt ra ánh sáng như bình minh."}, "item.thanh_nguu_giac": {"name": "Thanh Ngưu Giác", "quality": 3, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 3 · Sừng nghé xanh màu đá thanh, gõ vào nghe như tiếng khánh."}, "item.thanh_nguu_hoang": {"name": "Thanh Ngưu Hoàng", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Ngưu hoàng xanh nhạt kết trong mật trâu xanh trăm năm, thơm mùi cỏ núi."}, "item.mac_mieu_tu": {"name": "Mặc Miêu Tu", "quality": 2, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 2 · Sợi râu mèo đen cứng như kim, đêm tối hơi rung khi âm khí tới gần."}, "item.huyen_mieu_nhan": {"name": "Huyền Miêu Nhãn", "quality": 4, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 4 · Mắt mèo hóa đá, trong như ngọc bích, giữa có một vạch sáng đổi theo giờ."}, "item.huyet_ngoc": {"name": "Huyết Ngọc", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Viên ngọc đỏ sẫm, giữa lòng có sợi máu cuộn như đang chảy."}, "item.thach_tuong_tam": {"name": "Thạch Tướng Tâm", "quality": 6, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 6 · Khối đá đen hình trái tim trong ngực Trấn Môn Thạch Tướng, khắc kín trận văn cổ."}, "item.loi_kich_moc": {"name": "Lôi Kích Mộc", "quality": 5, "cat": "Khoáng Thạch & Yêu Đan", "desc": "Phẩm 5 · Đoạn gỗ cháy đen từ cây bị sét đánh trăm lần mà không chết, vân gỗ còn chạy tia điện tím."}};
    var THE_CHAT_DB = {"the_chat.hoang_co": {"id": "the_chat.hoang_co", "ten": "Hoang Cổ Thánh Thể", "mo_ta": "Thể chất thượng cổ. Kinh mạch rộng như sông, không một huyệt khiếu, thân thể nuốt linh khí nên tu luyện chậm; mỗi cảnh giới đạt Hoàn Mỹ, thân thể lại tôi thêm một tầng.", "buff": "Khí huyết +50% · Khí huyết hoàn mỹ +5% · Phản phệ 50% · Tốc độ -15%", "icon": "👑", "khuon": ". . 5 5 4 4 4 5 5 . .\n. 3 3 3 2 2 2 3 3 3 .\n5 3 2 2 1 1 1 2 2 3 5\n5 3 2 2 1 1 1 2 2 3 5\n4 2 1 1 0 0 0 1 1 2 4\n4 2 1 1 0 D 0 1 1 2 4\n4 2 1 1 0 0 0 1 1 2 4\n5 3 2 2 1 1 1 2 2 3 5\n5 3 2 2 1 1 1 2 2 3 5\n. 3 3 3 2 2 2 3 3 3 .\n. . 5 5 4 4 4 5 5 . .\n", "dac_tinh": {"khi_huyet": 0.5, "hoan_my_khi_huyet": 0.05, "phan_phe": 0.5, "toc_do": -0.15}}, "the_chat.cuu_am": {"id": "the_chat.cuu_am", "ten": "Cửu Âm Tuyệt Mạch", "mo_ta": "Âm khí tụ trong chín đường kinh mạch. Huyệt khiếu dày đặc, âm khí hóa chiêu băng càng sắc, tu luyện nhanh; nhưng chưa bước vào Luyện Khí thì khó sống quá ba mươi.", "buff": "Ép 40% Băng · Thọ phàm nhân 30 · Tốc độ +20% · Uy lực Băng +25%", "icon": "❄️", "khuon": ". 5 4 e 4 5 .\nf d 2 b 2 3 5\n4 c 0 0 0 2 4\n4 1 0 D 0 1 e\n4 2 0 0 0 c 4\n5 3 2 b 2 3 5\n. 5 3 d 3 f .\n", "dac_tinh": {"ep_bang": 0.4, "tho_pham_nhan": 30, "toc_do": 0.2, "uy_luc_he": {"bang": 0.25}}}, "the_chat.kiem_cot": {"id": "the_chat.kiem_cot", "ten": "Kiếm Cốt", "mo_ta": "Xương sống thẳng như kiếm, kinh mạch dài và hẹp. Kiếm trong tay như mọc ra từ thân.", "buff": "Kiếm uy lực +25% · Kinh lộ tối đa 7", "icon": "⚔️", "khuon": ". . f . .\n. 5 4 5 .\n5 4 e 4 5\n4 4 3 4 4\n4 3 d 3 4\n3 3 2 3 3\n3 2 c 2 3\n2 2 1 2 2\n2 1 b 1 2\n1 0 0 0 1\n1 0 D 0 1\n1 0 0 0 1\n. 1 1 1 .\n", "dac_tinh": {"kiem_uy_luc": 0.25, "kinh_lo_toi_da": 7}}, "the_chat.bach_thao": {"id": "the_chat.bach_thao", "ten": "Bách Thảo Thể", "mo_ta": "Huyết mạch quen mùi thảo mộc từ trong bụng mẹ. Kinh mạch như người thường, nhưng thuốc vào người thấm nhanh, đan dược, linh quả lâu nhạt hơn người khác; đan hồi trong trận mạnh thêm 50%, khí huyết dày hơn một chút.", "buff": "Kháng dược +30% · Đan hồi trong trận +50% · Khí huyết +10%", "icon": "🌿", "khuon": ". . f 4 e 4 5 . .\n. d 3 2 2 2 3 3 .\n5 3 2 1 1 1 2 3 5\n4 2 1 0 0 0 1 c 4\n4 2 1 0 D 0 1 2 4\n4 2 1 0 0 0 1 2 4\n5 3 2 1 b 1 2 3 5\n. 3 3 2 2 2 3 3 .\n. . 5 4 e 4 5 . .\n", "dac_tinh": {"duoc_khang": 0.3, "dan_tran": 0.5, "khi_huyet": 0.1}}, "the_chat.thiet_cot": {"id": "the_chat.thiet_cot", "ten": "Thiết Cốt", "mo_ta": "Gân cốt rắn như sắt, kinh mạch rộng mà ít huyệt khiếu. Chịu đòn tốt, hợp thể tu.", "buff": "Khí huyết +30% · Hộ thể +5% · Uy lực thể tu +15%", "icon": "🛡️", "khuon": ". . f 5 4 4 4 5 5 . .\n. 3 3 3 2 2 2 3 3 3 .\n5 3 2 2 1 1 1 2 2 3 5\n4 2 1 1 0 0 0 1 1 c 4\n4 2 1 1 0 D 0 1 1 2 4\n4 2 1 1 0 0 0 1 1 2 4\n5 3 2 2 1 1 1 2 2 3 5\n. 3 3 3 2 2 2 3 3 3 .\n. . 5 5 4 e 4 5 5 . .\n", "dac_tinh": {"khi_huyet": 0.3, "ho_the": 0.05, "the_uy_luc": 0.15}}, "the_chat.am_hon": {"id": "the_chat.am_hon", "ten": "Âm Hồn Thể", "mo_ta": "Hồn phách nặng hơn thân xác, sinh ra đã nghe được tiếng người chết. Huyệt khiếu nhiều, khí huyết mỏng; người luyện thi, dưỡng hồn giữ được thêm một thi khôi hoặc quỷ hồn bên mình.", "buff": "Khí huyết -20%", "icon": "👻", "khuon": ". . . 5 f 5 . . .\n. . 4 4 e 4 4 . .\n. 5 3 2 2 2 3 d .\n5 3 2 1 1 1 2 3 5\ne 2 1 0 0 0 1 2 4\n4 c 1 0 D 0 1 c 4\n5 3 2 0 0 0 2 3 5\n. 4 b 1 1 1 2 4 .\n. . 3 2 . 2 3 . .\n. . . 5 . 5 . . .\n", "dac_tinh": {"khi_huyet": -0.2}}, "the_chat.huyen_vu": {"id": "the_chat.huyen_vu", "ten": "Huyền Vũ Thể", "mo_ta": "Thân như mai rùa, kinh mạch tròn kín, gần như không một huyệt khiếu. Chịu đòn giỏi, tà công khó phản phệ, nhưng tu luyện chậm.", "buff": "Khí huyết +50% · Phản phệ 50% · Tốc độ -15% · Hộ thể +10% · Hộ thể trong trận +5%", "icon": "🐢", "khuon": ". . . 5 4 4 4 5 . . .\n. . 5 3 3 3 3 3 5 . .\n. 4 3 2 2 2 2 2 3 4 .\n5 3 2 1 1 1 1 1 2 3 5\n4 3 2 1 0 0 0 1 2 c 4\n4 2 1 1 0 D 0 1 1 2 4\n4 3 2 1 0 0 0 1 2 3 4\n5 3 2 1 1 1 1 1 2 3 5\n. 4 3 2 2 2 2 2 3 4 .\n. . 5 3 3 3 3 3 5 . .\n. . . 5 4 e 4 5 . . .\n", "dac_tinh": {"khi_huyet": 0.5, "phan_phe": 0.5, "toc_do": -0.15, "ho_the": 0.1, "ho_the_tran": 0.05}}, "the_chat.liet_duong": {"id": "the_chat.liet_duong", "ten": "Liệt Dương Thể", "mo_ta": "Dương khí trong người cháy như mặt trời giữa trưa. Kinh mạch nhỏ mà tu luyện nhanh, có điều tà công vào người thì phản phệ dữ hơn.", "buff": "Tốc độ +25% · Phản phệ 150% · Uy lực Hỏa +25%", "icon": "☀️", "khuon": ". . . . . 5 . . . . .\n. . . . . f . . . . .\n. . . 4 3 3 3 4 . . .\n. . 3 2 1 1 1 2 3 . .\n. 4 2 1 0 0 0 1 2 4 .\n5 d 3 1 0 D 0 1 3 e 5\n. 4 2 1 0 0 0 1 2 4 .\n. . 3 2 1 b 1 2 3 . .\n. . . 4 3 3 3 4 . . .\n. . . . . c . . . . .\n. . . . . 5 . . . . .\n", "dac_tinh": {"toc_do": 0.25, "phan_phe": 1.5, "uy_luc_he": {"hoa": 0.25}}}, "the_chat.pham_the": {"id": "the_chat.pham_the", "ten": "Phàm Thể", "mo_ta": "Thân thể bình thường, kinh mạch không có gì đặc biệt.", "buff": "Không có buff đặc thù", "icon": "👤", "khuon": ". . f 4 e 4 5 . .\n. d 3 2 2 2 3 3 .\n5 3 2 1 1 1 2 3 5\n4 2 1 0 0 0 1 c 4\n4 2 1 0 D 0 1 2 4\n4 2 1 0 0 0 1 2 4\n5 3 2 1 b 1 2 3 5\n. 3 3 2 2 2 3 3 .\n. . 5 4 e 4 5 . .\n", "dac_tinh": {}}};
    var ALL_TOP_SKILLS = ["item.ba_tieu_phien", "item.bac_minh_han_thuong", "item.bat_bao_kim_chung", "item.bich_lac_kinh", "item.bich_lan_doc_cham", "item.bo_de_niem_chau", "item.canh_kim_chan_kinh", "item.canh_kim_quyet", "item.chan_loi_quyet", "item.chuong_tam_loi", "item.cot_thu", "item.cuu_duong_chan_kinh", "item.cuu_thien_cuong_phong", "item.dan_khi_quyet", "item.dia_mach_linh_chau", "item.dinh_hai_chau", "item.hau_tho_quyet", "item.hau_tho_than_bi", "item.hau_tho_thuan", "item.hoang_chung_nhiep_phach", "item.hon_nguyen_chau", "item.hon_nguyen_luyen_the_kinh", "item.hon_thien_lang", "item.huyen_bang_tam_kinh", "item.huyen_hoang_chuong", "item.huyen_hoang_tao_hoa_kinh", "item.huyen_minh_chan_kinh", "item.huyen_thiet_ho_uyen", "item.huyet_anh_dao", "item.huyet_trao_cong", "item.khai_son_dao", "item.khon_tien_thang", "item.kim_cang_quyet", "item.kim_cot_ngoc_tuy", "item.kim_giao_tien", "item.kim_than_phap_tuong", "item.kinh_hong_tien_kiem", "item.lang_nha_chuy", "item.liet_ho_dao", "item.linh_lung_tran_nhac_thap", "item.loi_dinh_lenh", "item.luan_hoi_chan_kinh", "item.luu_van_quyet", "item.ly_hoa_tien_kiem", "item.man_hoang_cot_mau", "item.ngoc_lo_binh", "item.ngoc_tinh_binh", "item.ngu_to_hop_dao_quyet", "item.nhiep_hon_dai_phap", "item.pha_giap_toan", "item.phan_thien_chan_hoa", "item.phan_thuy_thich", "item.phi_cuong_trao", "item.phi_liem_phong_y", "item.phong_luan_phi_hoan", "item.quy_hai_kinh", "item.quy_tuc_cong", "item.tai_than_tu_van_kinh", "item.tam_kiem_quyet", "item.tam_nguyen_quy_nhat_cong", "item.tam_sinh_thach", "item.thai_am_bang_luan", "item.thai_co_long_lan", "item.thai_thanh_tien_kinh", "item.thai_thuong_huyen_thuy_kinh", "item.thanh_de_truong_xuan_kinh", "item.thanh_loi_quyet", "item.thanh_moc_tu_linh_chau", "item.thanh_van_kiem_quyet", "item.thien_loi_chinh_phap", "item.thiet_bo_sam", "item.thong_ty_kim_con", "item.thu_thuy_kiem_quyet", "item.thua_anh_kiem", "item.thuong_lan_kiem", "item.trong_son_quyet", "item.tru_tien_kiem", "item.truong_sinh_chan_kinh", "item.tu_dien_thoa", "item.tu_kim_phi_kiem", "item.tu_thu_tien_y", "item.tu_tieu_than_kiem", "item.tuc_nhuong", "item.van_hon_chu", "item.van_kiep_hon_dang", "item.vinh_trieu_chuong", "item.yeu_hoang_huyet_kinh"];
    var ALL_RECIPES = ["dp.am_binh_phu", "dp.bach_giai_dan", "dp.bach_giai_dan_giac", "dp.bach_hac_vu_y", "dp.bach_ho_dao", "dp.ban_son_an", "dp.bang_phach_dan", "dp.bao_huyet_dan", "dp.bao_huyet_dan_mac", "dp.bat_dong_phu", "dp.bi_hi_tran_bi", "dp.bich_ba_linh_tan", "dp.bich_lan_doc_cham", "dp.bo_khi_dan", "dp.bo_khi_dan_cot", "dp.bo_khi_dan_mat", "dp.bo_khuyet_dan", "dp.bo_thien_dan", "dp.boi_anh_dan", "dp.boi_nguyen_dan", "dp.bua_tru_ta", "dp.canh_kim_phu", "dp.canh_kim_phu_nha", "dp.chu_ty_vong", "dp.con_bang_si", "dp.cung_ky_dao", "dp.cuong_huyet_phu", "dp.cuong_phong_phu", "dp.cuu_anh_ho", "dp.cuu_chuyen_kim_dan", "dp.cuu_pham_lien_dai_thiem", "dp.cuu_thien_loi_phu", "dp.cuu_tieu_phong_phu", "dp.cuu_vi_huyen_dang", "dp.dan_lo_dat", "dp.dan_lo_dia", "dp.dan_lo_dong", "dp.dan_lo_huyen", "dp.dan_lo_huyen_dong", "dp.dan_lo_thien", "dp.dan_lo_tien", "dp.dan_loi_phu", "dp.dia_don_phu", "dp.dia_don_phu_vu", "dp.dia_sat_dinh", "dp.diem_hai_phu", "dp.dinh_hai_chau_ca", "dp.dinh_than_dan", "dp.dinh_than_dan_kinh", "dp.dinh_than_phu", "dp.dinh_than_phu_diep", "dp.due_kim_dan", "dp.duong_anh_dan", "dp.duong_khi_dan", "dp.duong_than_dan", "dp.duyen_tho_dan", "dp.giao_can_cung", "dp.giao_lan_giap", "dp.giao_le_chau_lien", "dp.han_thiet_dao", "dp.han_tuy_dan", "dp.hat_vi_tien", "dp.hau_tho_kim_cang_an", "dp.hau_tho_thuan_tuy", "dp.ho_cot_dao", "dp.ho_tam_noi_giap", "dp.ho_vi_phat", "dp.hoa_anh_dan", "dp.hoa_dan_phu", "dp.hoa_lan_truong", "dp.hoa_loan_vu_y", "dp.hoa_long_dan", "dp.hoa_long_truong", "dp.hoan_hon_dan", "dp.hoan_nguyen_dan", "dp.hoan_sinh_phu", "dp.hoi_am_thuan", "dp.hoi_thien_dan", "dp.hoi_xuan_dan", "dp.hoi_xuan_dan_dia", "dp.hoi_xuan_dan_thuy", "dp.hung_tam_kinh", "dp.huyen_anh_dan", "dp.huyen_bang_phu", "dp.huyen_bang_phu_chau", "dp.huyen_quy_phu", "dp.huyen_quy_thuan", "dp.huyen_thiet_ho_uyen", "dp.huyen_vu_phu", "dp.huyen_vu_thuan", "dp.huyen_vu_thuan_ngac", "dp.huyet_anh_dao", "dp.huyet_ha_phien", "dp.ket_kim_dan", "dp.khai_nguyen_dan", "dp.khai_nguyen_dan_nhung", "dp.khi_lo_dia", "dp.khi_lo_dia_du", "dp.khi_lo_hoang", "dp.khi_lo_huyen", "dp.khi_lo_pham", "dp.khi_lo_thien", "dp.khi_lo_tien", "dp.khon_long_phu", "dp.khu_thi_linh", "dp.kim_bang_si", "dp.kim_cuong_phu", "dp.kim_lan_doc_phu", "dp.kim_lo_dan", "dp.kim_o_dan", "dp.kim_sang_duoc", "dp.kim_thiem_phu", "dp.kim_thue_bao_y", "dp.lang_nguyet_cau", "dp.lang_nha_chuy", "dp.lien_chau_loi_phu", "dp.liet_diem_phu", "dp.liet_ho_dao", "dp.liet_ung_cung", "dp.lieu_nguyen_phien", "dp.linh_lung_dan", "dp.linh_lung_thap_nha", "dp.linh_lung_thap_quy", "dp.loi_am_dan", "dp.loi_no_phu", "dp.long_ho_dan", "dp.long_huyet_thuong", "dp.luu_tinh_phu", "dp.luu_van_chu", "dp.luyen_cot_dan", "dp.ly_hoa_hoan_dao", "dp.ly_long_giap", "dp.moc_dang_tac", "dp.na_di_phu", "dp.na_di_phu_sa", "dp.ngung_khi_dan", "dp.ngung_nguyen_dan", "dp.nham_bich_phu", "dp.nhiep_hon_linh", "dp.oanh_thien_loi_chuy", "dp.on_co_dan", "dp.pha_chuong_dan", "dp.pha_giap_toan", "dp.pha_giap_toan_giac", "dp.pha_hu_dan", "dp.pha_quan_phu", "dp.phi_cham_phu", "dp.phi_cuong_trao", "dp.phi_lan_tieu", "dp.phi_liem_phong_y", "dp.phu_but_dia", "dp.phu_but_hoang", "dp.phu_but_hoang_tho", "dp.phu_but_huyen", "dp.phu_but_pham", "dp.phu_but_thien", "dp.phu_but_thien_bao", "dp.phu_but_tien", "dp.phu_dieu_si", "dp.phu_tang_than_moc", "dp.phuoc_tien_tac", "dp.quy_giap_thuan_ngac", "dp.quy_loi_co", "dp.quy_tuc_phu", "dp.sinh_co_dan", "dp.sinh_co_phu", "dp.tam_bao_phu", "dp.tam_lo_phu", "dp.tam_muoi_hoa_phu", "dp.tao_hoa_dan", "dp.tao_hoa_phu", "dp.tay_tuy_dan", "dp.thai_hu_dan", "dp.thai_hu_don_phu", "dp.than_hanh_ngoa_bao", "dp.than_hanh_phu", "dp.thanh_bang_si", "dp.thanh_lien_phu", "dp.thanh_loan_tram", "dp.thanh_moc_thuan", "dp.thanh_phong_kiem", "dp.thanh_phong_phu", "dp.thanh_suong_kiem", "dp.thanh_tam_dan", "dp.thanh_tuyen_phu", "dp.thanh_vu_dan", "dp.thanh_xa_phu", "dp.thao_thiet_an", "dp.thien_bang_cung", "dp.thien_cuong_phu", "dp.thien_dien_phap_y", "dp.thien_loi_dan", "dp.thien_loi_phu", "dp.thien_nhan_phu", "dp.thien_nhat_dan", "dp.thien_ti_phu", "dp.thiet_kiem", "dp.thon_kim_dai", "dp.thong_huyen_dan", "dp.thong_mach_dan", "dp.thong_mach_dan_giap", "dp.thong_than_dan", "dp.thong_than_dan_tuy", "dp.thong_ty_kim_con", "dp.thu_linh_phu", "dp.thu_thu_phu", "dp.thua_anh_kiem", "dp.thuong_lan_kiem", "dp.thuong_lang_phu", "dp.thuong_long_dan", "dp.thuy_don_phu", "dp.thuy_lao_phu", "dp.tich_doc_dan", "dp.tinh_dau_thuan", "dp.tinh_nguyen_dan", "dp.tinh_phach_dan", "dp.toa_hon_phu", "dp.toa_tien_phu", "dp.toai_bich_dan", "dp.toai_giap_phu", "dp.toan_nghe_lu", "dp.toan_phong_phu", "dp.tram_than_phu", "dp.tran_at_moc", "dp.tran_bat_quai_me_tung", "dp.tran_binh_hoa", "dp.tran_but_dia", "dp.tran_but_hoang", "dp.tran_but_huyen", "dp.tran_but_pham", "dp.tran_but_thien", "dp.tran_but_tien", "dp.tran_can_khon", "dp.tran_canh_kim", "dp.tran_cau_hon", "dp.tran_chu_thien_tu_linh", "dp.tran_chu_tuoc", "dp.tran_cuu_cung_kiem", "dp.tran_cuu_tieu_loi", "dp.tran_cuu_u", "dp.tran_dan_linh", "dp.tran_dang_la", "dp.tran_doan_mach", "dp.tran_hau_tho", "dp.tran_hon_dan", "dp.tran_hon_nguyen_tu_linh", "dp.tran_huyen_minh", "dp.tran_huyen_quy", "dp.tran_huyet_hai", "dp.tran_huyet_te", "dp.tran_kho_moc", "dp.tran_kim_cang", "dp.tran_liem_tuc", "dp.tran_lien_hoan_kiem", "dp.tran_ly_hoa", "dp.tran_mau_tho", "dp.tran_ngu_hanh_tu_linh", "dp.tran_pha_giap", "dp.tran_pha_quan", "dp.tran_phong_mach", "dp.tran_quy_phu", "dp.tran_quy_thuy", "dp.tran_suc_dia", "dp.tran_tam_tai_kiem", "dp.tran_tan_linh", "dp.tran_tan_nguyen", "dp.tran_thach_bich", "dp.tran_thai_bach", "dp.tran_thanh_de", "dp.tran_thanh_moc_duc_linh", "dp.tran_thien_co", "dp.tran_thien_cuong_toa_linh", "dp.tran_thien_la", "dp.tran_thong_mach", "dp.tran_tich_diet", "dp.tran_toa_linh", "dp.tran_toa_long", "dp.tran_toai_bich", "dp.tran_tru_tien_kiem", "dp.tran_tu_hon", "dp.tran_tu_linh", "dp.tran_tuyet_sinh", "dp.tran_van_huyet", "dp.tran_van_ly", "dp.tran_van_moc_hoi_xuan", "dp.tran_van_nhac", "dp.tran_van_tuong_tu_linh", "dp.tran_van_vu", "dp.tran_xich_diem_kiem", "dp.tran_xuan_phong_hoa_vu", "dp.trang_dam_dan", "dp.truc_co_dan", "dp.truong_xuan_dan", "dp.truyen_am_phu", "dp.tu_khi_dan", "dp.tu_kim_phi_kiem", "dp.tu_kim_phi_kiem_nha", "dp.tu_linh_dan", "dp.tu_sa_doc_cham", "dp.tu_thu_tien_y_chu", "dp.tu_tieu_loi_phu", "dp.tuc_mach_cao", "dp.tuy_ha_dan", "dp.tuyet_bang_kiem", "dp.tuyet_vuc_phu", "dp.van_doc_phien", "dp.van_quy_phien", "dp.van_tam_dan", "dp.van_tho_dan", "dp.van_tuong_dien", "dp.van_yeu_phien", "dp.viem_vu_phu", "dp.vien_tam_moc_ngu", "dp.xich_huy_tien", "dp.yeu_bi_giap"];
    var MO_KHOA_DATA = [{"id": "mo_khoa.linh_can", "ten": "Linh Căn", "max": 4, "desc": "Tối đa tỷ lệ Thiên / Biến Dị Linh Căn"}, {"id": "mo_khoa.thien_tu", "ten": "Thiên Tư", "max": 6, "desc": "Sàn chỉ số khởi đầu cực cao"}, {"id": "mo_khoa.tho", "ten": "Thọ Nguyên", "max": 7, "desc": "+15 năm thọ khởi đầu"}, {"id": "mo_khoa.tuc_tue", "ten": "Túc Tuệ", "max": 7, "desc": "+30% tốc độ tu luyện"}, {"id": "mo_khoa.hanh_trang", "ten": "Hành Trang", "max": 5, "desc": "+100 Linh Thạch khởi đầu"}, {"id": "mo_khoa.tui", "ten": "Túi Đồ", "max": 5, "desc": "+4 ô túi đồ"}, {"id": "mo_khoa.di_the", "ten": "Dị Thể", "max": 4, "desc": "Tăng gấp đôi cơ hội Thần Thể"}, {"id": "mo_khoa.dan_tam", "ten": "Đan Tâm", "max": 1, "desc": "Thuộc sẵn Hồi Xuân Đan phương"}, {"id": "mo_khoa.phu_tam", "ten": "Phù Tâm", "max": 1, "desc": "Thuộc sẵn Hỏa Đạn Phù phương"}, {"id": "mo_khoa.khi_tam", "ten": "Khí Tâm", "max": 1, "desc": "Thuộc sẵn Thiết Kiếm đồ phổ"}, {"id": "mo_khoa.chon_nuoc", "ten": "Thiên Mệnh: Chọn Nước", "max": 1, "desc": "Chọn nước sinh ra"}, {"id": "mo_khoa.chon_xuat_than", "ten": "Thiên Mệnh: Chọn Xuất Thân", "max": 1, "desc": "Chọn xuất thân mong muốn"}, {"id": "mo_khoa.dinh_he", "ten": "Thiên Mệnh: Định 1 Hệ", "max": 1, "desc": "Chắc chắn ra hệ mong muốn"}, {"id": "mo_khoa.xuat_than.tan_tu", "ten": "Mở: Tán Tu", "max": 1, "desc": "Xuất thân Tán tu"}, {"id": "mo_khoa.xuat_than.hau_boi_tong_mon", "ten": "Mở: Hậu Bối Tông Môn", "max": 1, "desc": "Xuất thân tông môn"}, {"id": "mo_khoa.xuat_than.hoang_toc", "ten": "Mở: Hoàng Tộc", "max": 1, "desc": "Xuất thân hoàng gia"}, {"id": "mo_khoa.xuat_than.chuyen_the", "ten": "Mở: Chuyển Thế", "max": 1, "desc": "Hồn mạnh, nhớ kiếp trước"}, {"id": "mo_khoa.immortal_carry", "ten": "Bảo Vật Theo Hồn", "max": 3, "desc": "Chân linh giữ thêm một món bất diệt qua mỗi lần luân hồi, mặc định một món, tối đa bốn món."}, {"id": "mo_khoa.dao_tam", "ten": "Đạo Tâm", "max": 3, "desc": "Kẻ từng kết đan biết cửa ải trông thế nào."}, {"id": "mo_khoa.tran_tam", "ten": "Trận Tâm", "max": 1, "desc": "Kiếp nào cũng bắt đầu là trận đồ, thuộc sẵn Thạch Bích trận đồ, mang theo một cây trận bút."}];
    var ALL_THANH_TUU = [{"id": "thanh_tuu.canh_gioi.luyen_khi", "ten": "Bước Lên Tiên Lộ (Luyện Khí)"}, {"id": "thanh_tuu.canh_gioi.truc_co", "ten": "Trúc Cơ Thành Công"}, {"id": "thanh_tuu.canh_gioi.ket_dan", "ten": "Chân Nhân (Kim Đan)"}, {"id": "thanh_tuu.canh_gioi.nguyen_anh", "ten": "Lão Tổ (Nguyên Anh)"}, {"id": "thanh_tuu.canh_gioi.hoa_than", "ten": "Đại Năng (Hóa Thần)"}, {"id": "thanh_tuu.pham_chat.2", "ten": "Đạo Cơ Hoàn Mỹ"}, {"id": "thanh_tuu.pham_chat.3", "ten": "Kim Đan Nhất Phẩm"}, {"id": "thanh_tuu.pham_chat.4", "ten": "Dị Anh (Dị Tượng Nguyên Anh)"}, {"id": "thanh_tuu.tong_mon.chan_truyen", "ten": "Chân Truyền Đệ Tử"}, {"id": "thanh_tuu.tong_mon.truong_lao", "ten": "Trưởng Lão Môn Phái"}, {"id": "thanh_tuu.dao_lu", "ten": "Kết Làm Đạo Lữ"}, {"id": "thanh_tuu.ket_nghia", "ten": "Kết Nghĩa Kim Lan"}, {"id": "thanh_tuu.thien_kieu_bang", "ten": "Đứng Đầu Thiên Kiêu Bảng"}, {"id": "thanh_tuu.tam_ma", "ten": "Chém Tâm Ma"}, {"id": "thanh_tuu.nuoc.ung", "ten": "Trúc Cơ Ở Đại Ung"}, {"id": "thanh_tuu.nuoc.thinh", "ten": "Trúc Cơ Ở Thịnh Quốc"}, {"id": "thanh_tuu.nuoc.luong", "ten": "Trúc Cơ Ở Lương Quốc"}, {"id": "thanh_tuu.nuoc.minh", "ten": "Trúc Cơ Ở Bắc Minh"}, {"id": "thanh_tuu.nuoc.viem", "ten": "Trúc Cơ Ở Viêm Quốc"}, {"id": "thanh_tuu.nghe.luyen_dan", "ten": "Đan Sư (Mở Đan Tâm)"}, {"id": "thanh_tuu.nghe.che_phu", "ten": "Phù Sư (Mở Phù Tâm)"}, {"id": "thanh_tuu.nghe.luyen_bao", "ten": "Khí Sư (Mở Khí Tâm)"}, {"id": "thanh_tuu.nghe.tong_su", "ten": "Tông Sư Một Nghề"}, {"id": "thanh_tuu.chet.het_tho", "ten": "Thọ Tận"}, {"id": "thanh_tuu.chet.tu_tran", "ten": "Tử Trận"}, {"id": "thanh_tuu.chet.dot_pha", "ten": "Thân Tử Đạo Tiêu"}, {"id": "thanh_tuu.chet.tu_vong", "ten": "Bỏ Mạng"}, {"id": "thanh_tuu.chet.tu_bo", "ten": "Tự Tán Công"}, {"id": "thanh_tuu.nghe.tran_phap", "ten": "Trận Sư"}, {"id": "thanh_tuu.bao_luc.du_bo", "ten": "Đủ Bộ Bảo Lục"}, {"id": "thanh_tuu.vo_nhai_uyen_4", "ten": "Xuống Vực"}, {"id": "thanh_tuu.vo_nhai_uyen_16", "ten": "Khắc Tên Uyên Bia"}, {"id": "thanh_tuu.vo_nhai_uyen_32", "ten": "Đáy Chưa Thấy"}, {"id": "thanh_tuu.vo_nhai_uyen_40", "ten": "Vô Nhai"}];

    var MOD_HTML = `
<div class="vm-stat">
  <div class="vm-chip"><small>💎 Linh Thạch</small><b id="panel-lt">0</b></div>
  <div class="vm-chip"><small>✨ Tu Vi</small><b id="panel-tv">0</b></div>
  <div class="vm-chip hl"><small>⚡ Cảnh Giới</small><b id="panel-cg">0</b></div>
  <div class="vm-chip"><small>📜 Cống Hiến</small><b id="panel-ch">0</b></div>
  <div class="vm-chip"><small>🏛️ Công Tích</small><b id="panel-ct">0</b></div>
  <div class="vm-chip"><small>⏳ Tuổi Thọ</small><b id="panel-tuoi">0</b></div>
  <div class="vm-chip wide"><small>🧬 Thể Chất</small><b id="panel-thechat-hien-tai">Đang tải...</b></div>
  <div class="vm-chip wide"><small>🌱 Linh Căn</small><b id="panel-linhcan">Đang tải...</b></div>
</div>

<div class="vm-quick">
  <button id="btn-all-in-one" class="vm-b big">🚀 Một Kích Đại Thành</button>
  <button id="btn-heal-fast" class="vm-b cy">💊 Phá Bình Cảnh</button>
</div>

<div class="vm-acc open">
  <div class="vm-acc-h"><span>💰 Tài nguyên, tuổi thọ &amp; môn phái</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row"><span class="vm-lbl">Đạo Hiệu</span><input type="text" id="input-ten" placeholder="Nhập Đạo Hiệu Mới..."><button id="btn-ten" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Linh Thạch</span><input type="number" id="input-lt" placeholder="Đang tải..."><button id="btn-lt" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Tu Vi</span><input type="number" id="input-tv" placeholder="Đang tải..."><button id="btn-tv" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Cống Hiến</span><input type="number" id="input-ch" placeholder="Đang tải..."><button id="btn-ch" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Công Tích</span><input type="number" id="input-ct" placeholder="Đang tải..."><button id="btn-ct" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Thọ Nguyên +</span><input type="number" id="input-tnt" placeholder="Đang tải..."><button id="btn-tnt" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Tuổi hiện tại</span><input type="number" id="input-tuoi" placeholder="18"><button id="btn-tuoi" class="vm-b">Gán</button></div>
    <div class="vm-row">
      <span class="vm-lbl">Chức Vị Tông Môn</span>
      <select id="select-capbac">
        <option value="0">0 - Ngoại Môn / Tán Tu</option>
        <option value="1">1 - Đệ Tử Nội Môn</option>
        <option value="2">2 - Chân Truyền Đệ Tử</option>
        <option value="3">3 - Chấp Sự / Đường Chủ</option>
        <option value="4" selected>4 - Trưởng Lão</option>
        <option value="5">5 - Thái Thượng Trưởng Lão</option>
      </select>
      <button id="btn-capbac" class="vm-b">Gán</button>
    </div>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>🎁 Bảo Khố Vật Phẩm &amp; Sáu Ô Pháp Bảo</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row">
      <span class="vm-lbl">Lọc nhóm</span>
      <select id="select-item-cat">
        <option value="ALL">Tất Cả (1502 Vật Phẩm)</option>
        <option value="PHAM87">🔥 Chỉ Phẩm 7 - 8 (Thần Vật)</option>
        <option value="Công Pháp">📜 Công Pháp &amp; Bí Tịch (303)</option>
        <option value="Pháp Khí">⚔️ Pháp Khí &amp; Pháp Bảo (258)</option>
        <option value="Đan Dược">💊 Đan Dược (78)</option>
        <option value="Linh Dược">🌿 Linh Dược &amp; Tiên Quả (52)</option>
        <option value="Phù Lục">🧧 Phù Lục (60)</option>
        <option value="Đan Phương">📖 Đan Phương &amp; Đồ Phổ (315)</option>
        <option value="Lò Đỉnh &amp; Dụng Cụ">🔥 Lò Đỉnh &amp; Bút (26)</option>
        <option value="Dị Hỏa">🌋 Dị Hỏa (16)</option>
        <option value="Trữ Vật">💍 Trữ Vật &amp; Cánh (9)</option>
        <option value="Khác">📦 Nguyên Liệu &amp; Khác (110)</option>
        <option value="Phương Tiện">🐎 Phương Tiện (9)</option>
        <option value="Khoáng Thạch &amp; Yêu Đan">💎 Khoáng Thạch &amp; Yêu Đan (266)</option>
      </select>
    </div>

    <div class="vm-dd">
      <div id="custom-select-box" class="vm-dd-box">
        <span id="custom-select-label" class="lb">-- Bấm để chọn vật phẩm --</span><em>▼ Chọn</em>
      </div>
      <div id="custom-dropdown-list" class="vm-dd-list">
        <div class="vm-dd-search"><input type="text" id="input-item-search" placeholder="🔍 Gõ tên tiếng Việt hoặc mã ID..."></div>
        <div id="custom-dropdown-options"></div>
      </div>
    </div>

    <div class="vm-row">
      <input type="text" id="input-item-id" placeholder="VD: item.nghich_menh_dan" style="flex:2;color:var(--acc)">
      <input type="number" id="input-item-sl" value="10" min="1" style="flex:0 0 68px">
      <button id="btn-add-item" class="vm-b">+ Thêm</button>
    </div>

    <div class="vm-flex">
      <button id="btn-god-pack" class="vm-b cy">🎁 Gói Thần Khí 7-8</button>
      <button id="btn-all-items" class="vm-b pu">🌟 Thu Thập Đủ 1502 Món</button>
      <button id="btn-bag-99" class="vm-b gh" title="Đặt mọi món đang có = 99" style="flex:0 0 auto">x99</button>
    </div>

    <details class="vm-sub">
      <summary>🛡️ Gán Nhanh Sáu Ô Pháp Bảo &amp; Sức Chứa Túi Trữ Vật</summary>
      <div class="vm-sub-b">
        <div class="vm-row"><span class="vm-lbl">Ô túi thêm</span><input type="number" id="eq-otui" value="150"></div>
        <div class="vm-row"><span class="vm-lbl">1. Trữ Vật</span><input type="text" id="eq-truvat" value="item.can_khon_gioi"></div>
        <div class="vm-row"><span class="vm-lbl">2. Dị Hỏa</span><input type="text" id="eq-dihoa" value="item.cuu_u_hoang_hoa"></div>
        <div class="vm-row"><span class="vm-lbl">3. Phi Hành</span><input type="text" id="eq-dilai" value="item.phu_dieu_si"></div>
        <div class="vm-row"><span class="vm-lbl">4. Đan Lô</span><input type="text" id="eq-danlo" value="item.dan_lo_tien"></div>
        <div class="vm-row"><span class="vm-lbl">5. Phù Bút</span><input type="text" id="eq-phubut" value="item.phu_but_tien"></div>
        <div class="vm-row"><span class="vm-lbl">6. Khí Lô</span><input type="text" id="eq-khilo" value="item.khi_lo_tien"></div>
        <div class="vm-row"><span class="vm-lbl">7. Trận Bút</span><input type="text" id="eq-tranphap" value="" placeholder="Để trống = giữ nguyên"></div>
        <button id="btn-save-equip" class="vm-b full">💾 Lưu Sáu Ô Pháp Bảo</button>
      </div>
    </details>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>🛠️ Bách Nghệ, Đan Phương &amp; Kinh Mạch</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-mini">
      <div>Chế Phù · Bậc <b id="lbl-phu-bac">0</b> · KN <b class="w" id="lbl-phu-kn">0</b></div>
      <div>Luyện Đan · Bậc <b id="lbl-dan-bac">0</b> · KN <b class="w" id="lbl-dan-kn">0</b></div>
      <div>Luyện Bảo · Bậc <b id="lbl-bao-bac">0</b> · KN <b class="w" id="lbl-bao-kn">0</b></div>
    </div>
    <div class="vm-row">
      <select id="select-nghe">
        <option value="che_phu">Chế Phù (Phù Lục)</option>
        <option value="luyen_dan">Luyện Đan</option>
        <option value="luyen_bao">Luyện Bảo (Luyện Khí)</option>
        <option value="tran_phap">Trận Pháp</option>
      </select>
    </div>
    <div class="vm-row">
      <span class="vm-lbl">Bậc / KN</span>
      <input type="number" id="input-nghe-bac" placeholder="Bậc (4)" value="4">
      <input type="number" id="input-nghe-kn" placeholder="KN (9999)" value="9999">
    </div>
    <button id="btn-set-nghe" class="vm-b full">Cập nhật nghề đã chọn</button>
    <div class="vm-stack">
      <button id="btn-max-all-nghe" class="vm-b cy">📜 Tông Sư Các Nghệ + Thuộc 315 Đan Phương</button>
      <button id="btn-max-meridian" class="vm-b">🌀 Thông kinh mạch (99 lượt) + 87 kỹ pháp</button>
    </div>
    <details class="vm-sub" open>
      <summary>✨ Sơ Đồ Huyệt Khiếu</summary>
      <div class="vm-sub-b">
        <div class="vm-hint">Ô đỏ (Đ): Đan điền · Ô vàng: huyệt đã chọn · Bấm ô để chọn / bỏ</div>
        <div id="huyet-grid-container"></div>
        <div class="vm-flex">
          <button id="btn-save-selected-huyet" class="vm-b">Gán / Gỡ</button>
          <button id="btn-select-all-huyet" class="vm-b gh">Chọn hết</button>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>📈 Cảnh giới, kim đan, ý cảnh &amp; dị tượng</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row">
      <span class="vm-lbl">Đại cảnh giới</span>
      <input type="number" id="input-canh-gioi" placeholder="0=Phàm .. 5=Hóa Thần">
    </div>
    <div class="vm-row">
      <span class="vm-lbl">Tiểu cảnh giới</span>
      <select id="select-tieu-cg">
        <option value="0">0 - Sơ kỳ</option>
        <option value="1">1 - Trung kỳ</option>
        <option value="2">2 - Hậu kỳ</option>
        <option value="3" selected>3 - Viên mãn</option>
      </select>
      <button id="btn-canh-gioi" class="vm-b">Gán</button>
    </div>
    <div class="vm-row">
      <span class="vm-lbl">Kim đan / Ý</span>
      <select id="select-kimdan">
        <option value="1">Kim Đan Nhất Phẩm</option>
        <option value="2">Nhị Phẩm</option>
        <option value="3">Tam Phẩm</option>
        <option value="4">Tứ Phẩm</option>
        <option value="5">Ngũ Phẩm</option>
      </select>
      <select id="select-ycanh">
        <option value="Kiếm ý">Kiếm ý</option>
        <option value="Lôi ý">Lôi ý</option>
        <option value="Băng ý">Băng ý</option>
        <option value="Phong ý">Phong ý</option>
        <option value="Từ bi">Từ bi</option>
        <option value="Hư vô ý">Hư vô ý</option>
        <option value="Hỏa ý">Hỏa ý</option>
      </select>
    </div>
    <div class="vm-row">
      <span class="vm-lbl">Dị tượng / Túc</span>
      <select id="select-dituong">
        <option value="kim">Kiếm Anh (Kim)</option>
        <option value="loi">Lôi Anh (Lôi)</option>
        <option value="bang">Băng Anh (Băng)</option>
        <option value="phong">Phong Anh</option>
        <option value="hoa">Xích Diễm Anh</option>
        <option value="moc">Thanh Liên Anh</option>
        <option value="thuy">Huyền Thủy Anh</option>
        <option value="tho">Hậu Thổ Anh</option>
      </select>
      <input type="number" id="input-tuctue" step="0.1" value="1.0" style="flex:0 0 70px">
      <button id="btn-extra-realm" class="vm-b">Lưu</button>
    </div>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>🧬 Thể Chất &amp; Linh Căn</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row">
      <select id="select-thechat">
        <option value="the_chat.hoang_co">👑 Hoang Cổ Thánh Thể (121 ô)</option>
        <option value="the_chat.cuu_am">❄️ Cửu Âm Tuyệt Mạch (Băng)</option>
        <option value="the_chat.kiem_cot">⚔️ Kiếm Cốt Thể (Kiếm +25%)</option>
        <option value="the_chat.bach_thao">🌿 Bách Thảo Thể (Đan tu)</option>
        <option value="the_chat.thiet_cot">🛡️ Thiết Cốt Thể (Khí huyết)</option>
        <option value="the_chat.am_hon">👻 Âm Hồn Thể (Luyện thi / Quỷ hồn)</option>
        <option value="the_chat.huyen_vu">🐢 Huyền Vũ Thể (Thủ, chậm)</option>
        <option value="the_chat.liet_duong">☀️ Liệt Dương Thể (Hỏa, nhanh)</option>
        <option value="the_chat.pham_the">👤 Phàm Thể</option>
      </select>
      <button id="btn-thechat" class="vm-b">Gán</button>
    </div>
    <div class="vm-lc">
      <label><span>⚔️</span><span>Kim</span><input type="checkbox" name="linhcan-he" value="kim"></label>
      <label><span>🌿</span><span>Mộc</span><input type="checkbox" name="linhcan-he" value="moc"></label>
      <label><span>💧</span><span>Thủy</span><input type="checkbox" name="linhcan-he" value="thuy"></label>
      <label><span>🔥</span><span>Hỏa</span><input type="checkbox" name="linhcan-he" value="hoa"></label>
      <label><span>⛰️</span><span>Thổ</span><input type="checkbox" name="linhcan-he" value="tho"></label>
      <label><span>❄️</span><span>Băng</span><input type="checkbox" name="linhcan-he" value="bang"></label>
      <label><span>🌪️</span><span>Phong</span><input type="checkbox" name="linhcan-he" value="phong"></label>
      <label><span>⚡</span><span>Lôi</span><input type="checkbox" name="linhcan-he" value="loi"></label>
    </div>
    <div class="vm-flex">
      <button id="btn-gan-linhcan" class="vm-b" style="flex:3">🌱 Gán linh căn &amp; tô màu mạch</button>
      <button id="btn-go-linhcan" class="vm-b pu">Gỡ Về Vô Linh Căn</button>
    </div>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>📊 Thất đại chỉ số tu chân</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row"><span class="vm-lbl">💡 Ngộ tính</span><input type="number" id="input-ngo-tinh" placeholder="Đang tải..."><button id="btn-ngo-tinh" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">🦴 Căn cốt</span><input type="number" id="input-can-cot" placeholder="Đang tải..."><button id="btn-can-cot" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">🧘 Đạo tâm</span><input type="number" id="input-dao-tam" placeholder="Đang tải..."><button id="btn-dao-tam" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">⚡ Thân pháp</span><input type="number" id="input-than-phap" placeholder="Đang tải..."><button id="btn-than-phap" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">🍀 Khí vận</span><input type="number" id="input-khi-van" placeholder="Đang tải..."><button id="btn-khi-van" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">👹 Tâm ma</span><input type="number" id="input-tam-ma" placeholder="Đang tải..."><button id="btn-tam-ma" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">👁️ Thần thức</span><input type="number" id="input-than-thuc" placeholder="Đang tải..."><button id="btn-than-thuc" class="vm-b">Gán</button></div>
    <div class="vm-flex">
      <button id="btn-stat-200" class="vm-b cy">⚡ Toàn bộ = 200</button>
      <button id="btn-stat-600" class="vm-b">🔥 Toàn bộ = 600</button>
    </div>
  </div>
</div>

<div class="vm-acc">
  <div class="vm-acc-h"><span>🌌 Điểm luân hồi, lão đò &amp; thành tựu</span><i>▾</i></div>
  <div class="vm-acc-b">
    <div class="vm-row"><span class="vm-lbl">Điểm Luân Hồi</span><input type="number" id="input-dlh" placeholder="999999"><button id="btn-dlh" class="vm-b">Gán</button></div>
    <div class="vm-row"><span class="vm-lbl">Số Kiếp</span><input type="number" id="input-kiep" placeholder="38"><button id="btn-kiep" class="vm-b">Gán</button></div>
    <button id="btn-max-luanhoi" class="vm-b pu full">🌌 Max 999,999 điểm + mở 20 Lão Đò &amp; 34 Thành Tựu</button>
  </div>
</div>
<div class="vm-hint" style="text-align:center">Vạn Kiếp Tu Tiên Tool · Xuất Bản Bởi Claude · Phiên Bản ${TOOL_VER}</div>
`;


        var ENV_CACHE = { size: -1, map: {} };
var LOAI_MAP = {
    cong_phap: 'Công Pháp', phap_khi: 'Pháp Khí', dan_duoc: 'Đan Dược',
    linh_duoc: 'Linh Dược', phu_luc: 'Phù Lục', don_phuong: 'Đan Phương',
    dung_cu: 'Lò Đỉnh & Dụng Cụ', di_hoa: 'Dị Hỏa', tru_vat: 'Trữ Vật',
    phuong_tien: 'Phương Tiện', yeu_tai: 'Khoáng Thạch & Yêu Đan'
};

function envItemMap() {
    try {
        var c = gWin.game.env.content.items;
        if (!c) return ENV_CACHE.map;
        var arr = (typeof c.values === 'function' && !Array.isArray(c)) ? Array.from(c.values()) : Object.values(c);
        if (arr.length === ENV_CACHE.size) return ENV_CACHE.map;
        var map = {};
        arr.forEach(function (it) { if (it && it.id) map[it.id] = it; });
        ENV_CACHE = { size: arr.length, map: map };
    } catch (e) {}
    return ENV_CACHE.map;
}

function allRecipesLive() {
    var out = [];
    try {
        var m = envItemMap();
        Object.keys(m).forEach(function (id) {
            var it = m[id];
            if (!it || it.loai !== 'don_phuong') return;
            if (typeof it.day === 'string' && it.day) out.push(it.day);
            else if (id.indexOf('item.dp_') === 0) out.push('dp.' + id.slice(8));
        });
    } catch (e) {}
    return uniqueStrings(ALL_RECIPES, out);
}

function getItemInfo(itemId) {
    if (PRESET_ITEMS[itemId]) return PRESET_ITEMS[itemId];

    var envIt = envItemMap()[itemId];
    if (envIt) {
        return {
            name: envIt.ten || itemId,
            quality: envIt.pham_cap || 1,
            cat: LOAI_MAP[envIt.loai] || 'Khác'
        };
    }

    try {
        var state = gWin.game.store.getState();
        var itemObj = (state.content || {}).item || {};
        var itemData = (typeof itemObj.get === 'function')
            ? (itemObj.get(itemId) || itemObj.get(itemId.replace('item.', '')))
            : (itemObj[itemId] || itemObj[itemId.replace('item.', '')]);
        if (itemData) {
            return {
                name: itemData.ten || itemData.name || itemId,
                quality: itemData.pham_cap || itemData.phamCap || 1,
                cat: itemData.loai || 'Vật phẩm'
            };
        }
    } catch (e) {}

    var parts = itemId.replace('item.', '').split('_');
    for (var i = 0; i < parts.length; i++) {
        if (parts[i]) parts[i] = parts[i].charAt(0).toUpperCase() + parts[i].slice(1);
    }
    return { name: parts.join(' '), quality: 1, cat: 'Tự nhập' };
}

    function parseKhuonFallback(khuonStr) {
        var rawLines = khuonStr.replace(/^\s+|\s+$/g, '').split("\n");
        var lines = [];
        for (var i = 0; i < rawLines.length; i++) {
            var rowStr = rawLines[i].replace(/^\s+|\s+$/g, '');
            if (rowStr.length > 0) lines.push(rowStr.split(/\s+/));
        }
        var rong = lines[0].length;
        var cao = lines.length;
        var vung = [];
        for (var r = 0; r < cao; r++) {
            for (var c = 0; c < rong; c++) {
                var ch = lines[r][c];
                if (ch === "D") vung.push(0);
                else if (ch === ".") vung.push(-1);
                else if (/^[0-5]$/.test(ch)) vung.push(Number(ch));
                else if (/^[a-f]$/.test(ch)) vung.push(ch.charCodeAt(0) - 97);
                else vung.push(-1);
            }
        }
        return { rong: rong, cao: cao, vung: vung };
    }

    function capVal(val, max, min) {
        var num = parseInt(val, 10);
        if (isNaN(num)) num = min !== undefined ? min : 0;
        if (max !== undefined && num > max) num = max;
        if (min !== undefined && num < min) num = min;
        return num;
    }

    function syncTheChat() {
        try {
            var col = gWin.game.env.content.theChat;
            if (!col) return;
            var arr = (typeof col.values === 'function' && !Array.isArray(col)) ? Array.from(col.values()) : Object.values(col);
            arr.forEach(function (x) {
                if (!x || typeof x.id !== 'string') return;
                if (x.id.indexOf('the_chat.huyet_') === 0) return; /* huyết mạch linh vật, không phải thể chất nhân vật */
                var old = THE_CHAT_DB[x.id] || {};
                var khuon = (typeof x.khuon === 'string' && x.khuon) ? x.khuon : (old.khuon || '');
                if (!khuon) return;
                THE_CHAT_DB[x.id] = {
                    id: x.id,
                    ten: x.ten || old.ten || x.id,
                    mo_ta: x.mo_ta || old.mo_ta || '',
                    buff: old.buff || '',
                    icon: old.icon || (x.id === 'the_chat.van_doc' ? '☠️' : x.id === 'the_chat.cuu_u' ? '🌑' : '🧬'),
                    khuon: khuon,
                    dac_tinh: x.dac_tinh || old.dac_tinh || {}
                };
            });
        } catch (e) {}
    }
    function rebuildTheChatSelect() {
        var sel = document.getElementById('select-thechat');
        if (!sel) return;
        var cur = sel.value;
        sel.innerHTML = Object.keys(THE_CHAT_DB).map(function (id) {
            var t = THE_CHAT_DB[id];
            return '<option value="' + escH(id) + '">' + escH((t.icon || '🧬') + ' ' + t.ten) + '</option>';
        }).join('');
        if (cur && THE_CHAT_DB[cur]) sel.value = cur;
    }
        function renderHuyetGrid() {
        var container = document.getElementById('huyet-grid-container');
        if (!container) return;
        container.innerHTML = '';
        try {
            var run = gWin.game.store.getState().run;
            if (!run || !run.nhanVat) {
                container.dataset.renderedTheChat = '';
                container.innerHTML = '<span class="vm-hy-err">Chưa vào trong kiếp tu tiên để tải sơ đồ.</span>';
                return;
            }
            var nv = run.nhanVat;
            var tcKey = nv.theChat || 'the_chat.pham_the';
            var tcData = THE_CHAT_DB[tcKey] || THE_CHAT_DB['the_chat.pham_the'];
            container.dataset.renderedTheChat = tcKey;

            var rawLines = tcData.khuon.replace(/^\s+|\s+$/g, '').split("\n");
            var lines = [];
            for (var rIdx = 0; rIdx < rawLines.length; rIdx++) {
                var rowStr = rawLines[rIdx].replace(/^\s+|\s+$/g, '');
                if (rowStr.length > 0) lines.push(rowStr.split(/\s+/));
            }
            var rong = lines[0].length;
            var cao = lines.length;
            var vung = [];
            for (var r = 0; r < cao; r++) {
                for (var c = 0; c < rong; c++) {
                    var ch = lines[r][c];
                    if (ch === ".") vung.push(-1);
                    else if (ch === "D") vung.push(0);
                    else vung.push(1);
                }
            }

            container.style.gridTemplateColumns = 'repeat(' + rong + ', 22px)';
            var rawHuyetThem = (nv.kinhMach && nv.kinhMach.huyetThem) || [];
            var currentHuyetThem = [];
            for (var hi = 0; hi < rawHuyetThem.length; hi++) {
                currentHuyetThem.push(parseInt(rawHuyetThem[hi], 10));
            }

            for (var i = 0; i < vung.length; i++) {
                var cellType = vung[i];
                var lbl = document.createElement('label');
                lbl.className = 'vm-hy';
                var chk = document.createElement('input');
                chk.type = 'checkbox';
                chk.value = i;
                chk.className = 'huyet-checkbox';

                if (cellType === -1) {
                    lbl.className = 'vm-hy void';
                } else if (cellType === 0) {
                    lbl.className = 'vm-hy dan';
                    lbl.dataset.type = 'dan_dien';
                    lbl.textContent = 'Đ';
                } else {
                    lbl.dataset.type = 'huyet';
                    lbl.appendChild(chk);
                    lbl.appendChild(document.createTextNode(i));
                    if (currentHuyetThem.indexOf(i) !== -1) {
                        chk.checked = true;
                        lbl.classList.add('on');
                    }
                    chk.onchange = (function(l, c) {
                        return function() { l.classList.toggle('on', c.checked); };
                    })(lbl, chk);
                }
                container.appendChild(lbl);
            }
        } catch(e) {
            container.innerHTML = '<span class="vm-hy-err">Chưa vào game để tải sơ đồ.</span>';
        }
    }

    function buildSyncedXepTui(oldXepTui, tuiDo) {
        var existing = [];
        if ( Object.prototype.toString.call(oldXepTui) === '[object Array]' ) {
            for (var i = 0; i < oldXepTui.length; i++) {
                if (oldXepTui[i]) existing.push(oldXepTui[i]);
            }
        }
        var allKeys = [];
        if (tuiDo && typeof tuiDo === 'object') {
            for (var k in tuiDo) {
                if (Object.prototype.hasOwnProperty.call(tuiDo, k) && tuiDo[k] > 0) {
                    allKeys.push(k);
                }
            }
        }
        return uniqueStrings(existing, allKeys);
    }

    function init() {
        if (inited) return;
        inited = true;
        var container = UI.modBody;
        container.innerHTML = MOD_HTML;
                syncTheChat();
        rebuildTheChatSelect();

        var hdrList = container.querySelectorAll('.vm-acc-h');
        for (var hi = 0; hi < hdrList.length; hi++) {
            (function(hdr) {
                hdr.onclick = function() {
                    var acc = hdr.parentElement;
                    var wasOpen = acc.classList.contains('open');
                    var allAcc = container.querySelectorAll('.vm-acc');
                    for (var j = 0; j < allAcc.length; j++) allAcc[j].classList.remove('open');
                    if (!wasOpen) acc.classList.add('open');
                };
            })(hdrList[hi]);
        }

    /* ================= DROPDOWN VẬT PHẨM THÔNG MINH ================= */
            var boxEl = document.getElementById('custom-select-box');
            var labelEl = document.getElementById('custom-select-label');
            var listEl = document.getElementById('custom-dropdown-list');
            var optsEl = document.getElementById('custom-dropdown-options');
            var searchEl = document.getElementById('input-item-search');
            var catEl = document.getElementById('select-item-cat');
            listEl.style.display = 'none';

            boxEl.onclick = function(e) {
                e.stopPropagation();
                var show = listEl.style.display === 'none';
                listEl.style.display = show ? 'block' : 'none';
                if (show) {
                    loadAllItems();
                    if (searchEl) searchEl.focus();
                }
            };
            if (searchEl) {
                searchEl.onclick = function(e) { e.stopPropagation(); };
                searchEl.oninput = function() { loadAllItems(); };
            }
            if (catEl) {
                catEl.onchange = function() {
                    loadAllItems();
                    listEl.style.display = 'block';
                };
            }
            document.addEventListener('click', function() {
                if (listEl) listEl.style.display = 'none';
            });

            function qChip(info) {
                if (info.quality >= 8 || QUALITY_COLORS[info.quality] === 'rainbow') {
                    return '<span class="vm-q rb">P' + info.quality + '</span>';
                }
                return '<span class="vm-q" style="--q:' + (QUALITY_COLORS[info.quality] || '#a1a1aa') + '">P' + info.quality + '</span>';
            }

            function addCustomOption(itemId) {
                var info = getItemInfo(itemId);
                var optDiv = document.createElement('div');
                optDiv.className = 'vktt-custom-option';
                var titleHtml = qChip(info) + '<span>' + escH(info.name) + '</span>';
                optDiv.innerHTML = '<span class="nm">' + titleHtml + '</span><span class="ct">' + escH(info.cat || '') + '</span>';

                optDiv.onclick = function(e) {
                    e.stopPropagation();
                    document.getElementById('input-item-id').value = itemId;
                    labelEl.innerHTML = titleHtml;
                    labelEl.style.color = 'var(--txt)';
                    listEl.style.display = 'none';
                };

                optsEl.appendChild(optDiv);
            }

            function getAllMergedItemIds() {
                var baseIds = [];
                for (var k in PRESET_ITEMS) {
                    if (Object.prototype.hasOwnProperty.call(PRESET_ITEMS, k)) baseIds.push(k);
                }
                var extraIds = [];
                try {
                    var state = gWin.game.store.getState();
                    var itemObj = state && state.content && state.content.item;
                    if (itemObj) {
                        if (typeof itemObj.forEach === 'function') {
                            itemObj.forEach(function(val, key) {
                                var kStr = String(key);
                                extraIds.push(kStr.indexOf('item.') === 0 ? kStr : ('item.' + kStr));
                            });
                        } else {
                            for (var ik in itemObj) {
                                if (Object.prototype.hasOwnProperty.call(itemObj, ik)) {
                                    extraIds.push(ik.indexOf('item.') === 0 ? ik : ('item.' + ik));
                                }
                            }
                        }
                    }
                } catch(e) {}
                try {
                    var saved = JSON.parse(localStorage.getItem('vktt_custom_items') || '[]');
                    for (var si = 0; si < saved.length; si++) {
                        var sid = saved[si];
                        if (sid) extraIds.push(sid.indexOf('item.') === 0 ? sid : ('item.' + sid));
                    }
                } catch(e) {}
                Object.keys(envItemMap()).forEach(function (id) { extraIds.push(id); });                 return uniqueStrings(baseIds, extraIds);
            }

            function loadAllItems() {
                if (!optsEl) return;
                optsEl.innerHTML = '';
                var cat = catEl ? catEl.value : 'ALL';
                var q = (searchEl ? searchEl.value : '').toLowerCase().replace(/^\s+|\s+$/g, '');

                var allIds = getAllMergedItemIds();
                for (var i = 0; i < allIds.length; i++) {
                    var id = allIds[i];
                    var info = getItemInfo(id);
                    if (cat === 'PHAM87' && (info.quality || 1) < 7) continue;
                    if (cat === 'Trữ Vật' && info.cat !== 'Trữ Vật' && info.cat !== 'Phương Tiện') continue;
                    if (cat !== 'ALL' && cat !== 'PHAM87' && cat !== 'Trữ Vật' && info.cat !== cat) continue;
                    if (q && info.name.toLowerCase().indexOf(q) === -1 && id.toLowerCase().indexOf(q) === -1) continue;
                    addCustomOption(id);
                }
            }
            loadAllItems();

            function saveCustomItem(id) {
                if (!id) return;
                try {
                    var saved = JSON.parse(localStorage.getItem('vktt_custom_items') || '[]');
                    var found = false;
                    for (var i = 0; i < saved.length; i++) {
                        if (saved[i] === id) found = true;
                    }
                    if (!found && !PRESET_ITEMS[id]) {
                        saved.push(id);
                        localStorage.setItem('vktt_custom_items', JSON.stringify(saved));
                    }
                } catch(e) {}
            }
    /* ================= CÁC HÀM GHI ĐÈ TRỰC TIẾP VÀO STORE CỦA GAME ================= */
            function uN(k, v) {
                var run = gWin.game.store.getState().run;
                if (!run || !run.nhanVat) return notify('⚠️ Hãy bước vào trong kiếp tu tiên trước!');
                var patch = {};
                patch[k] = v;
                var nextNv = mergeObj(run.nhanVat, patch);
                gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nextNv }) });
            }

            function uNV(patchObj) {
                var run = gWin.game.store.getState().run;
                if (!run || !run.nhanVat) return notify('⚠️ Hãy bước vào trong kiếp tu tiên trước!');
                var nextNv = mergeObj(run.nhanVat, patchObj);
                gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nextNv }) });
            }

            function uC(k, v) {
                var run = gWin.game.store.getState().run;
                if (!run || !run.nhanVat) return notify('⚠️ Hãy bước vào trong kiếp tu tiên trước!');
                var cs = copyObj(run.nhanVat.chiSo || {});
                cs[k] = v;
                var nextNv = mergeObj(run.nhanVat, { chiSo: cs });
                gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nextNv }) });
            }

            function readValOrPlaceholder(id, fallbackVal) {
                var el = document.getElementById(id);
                if (!el) return fallbackVal;
                var v = parseInt(el.value, 10);
                if (!isNaN(v)) return v;
                var p = parseInt(el.placeholder, 10);
                return !isNaN(p) ? p : fallbackVal;
            }
    /* --- NGĂN 1: TÀI NGUYÊN & MÔN PHÁI --- */
            document.getElementById('btn-ten').onclick = function() {
                var v = (document.getElementById('input-ten').value || '').replace(/^\s+|\s+$/g, '');
                if (v) { uN('ten', v); notify('✅ Đã đổi Đạo Hiệu thành: ' + v); }
            };
            document.getElementById('btn-lt').onclick = function() {
                var v = parseInt(document.getElementById('input-lt').value, 10);
                if (isNaN(v)) v = 999999;
                uN('linhThach', v);
                notify('💎 Đã gán Linh Thạch = ' + v.toLocaleString() + '!');
            };
            document.getElementById('btn-tv').onclick = function() {
                var v = parseInt(document.getElementById('input-tv').value, 10);
                if (isNaN(v)) v = 999999;
                uN('tuVi', v);
                notify('✨ Đã gán Tu Vi = ' + v.toLocaleString() + '!');
            };
            document.getElementById('btn-ch').onclick = function() {
                var v = parseInt(document.getElementById('input-ch').value, 10);
                if (isNaN(v)) v = 99999;
                uN('congHien', v);
                notify('📜 Đã gán Cống Hiến = ' + v.toLocaleString() + '!');
            };
            document.getElementById('btn-ct').onclick = function() {
                var v = parseInt(document.getElementById('input-ct').value, 10);
                if (isNaN(v)) v = 99999;
                var state = gWin.game.store.getState();
                if (!state.run) return notify('⚠️ Hãy vào trong kiếp trước!');
                var run = copyObj(state.run);
                function recursiveAddCongTich(obj) {
                    if (!obj || typeof obj !== 'object') return;
                    if (Object.prototype.hasOwnProperty.call(obj, 'congTich') && typeof obj.congTich === 'number') {
                        obj.congTich = v;
                    }
                    for (var key in obj) {
                        if (Object.prototype.hasOwnProperty.call(obj, key) && typeof obj[key] === 'object' && obj[key] !== null) {
                            recursiveAddCongTich(obj[key]);
                        }
                    }
                }
                recursiveAddCongTich(run);
                if (run.tongMon) run.tongMon = mergeObj(run.tongMon, { congTich: v });
                gWin.game.store.setState({ run: run });
                notify('🏛️ Đã gán ' + v.toLocaleString() + ' điểm Công Tích! Hãy Cáo lui rồi mở lại Chấp sự đường.');
            };
            document.getElementById('btn-tnt').onclick = function() {
                var v = parseInt(document.getElementById('input-tnt').value, 10);
                if (isNaN(v)) v = 5000;
                uN('thoNguyenThem', v);
                notify('⏳ Đã gán Thọ Nguyên Thêm = +' + v + ' năm!');
            };
            document.getElementById('btn-tuoi').onclick = function() {
                var v = parseInt(document.getElementById('input-tuoi').value, 10);
                if (isNaN(v)) v = 18;
                uN('tuoi', v);
                notify('⏳ Đã gán Tuổi = ' + v + '!');
            };
            document.getElementById('btn-capbac').onclick = function() {
                var cb = parseInt(document.getElementById('select-capbac').value, 10);
                var state = gWin.game.store.getState();
                if (!state.run) return;
                var run = copyObj(state.run);
                run.tongMon = mergeObj(run.tongMon || { slot: "slot.1115", congTich: 5000 }, { capBac: cb });
                gWin.game.store.setState({ run: run });
                notify('🏛️ Đã gán Chức Vị Tông Môn = Cấp ' + cb + '!');
            };
    /* --- NGĂN 2: VẬT PHẨM & 6 Ô TRANG BỊ --- */
            document.getElementById('btn-add-item').onclick = function() {
                var itemId = (document.getElementById('input-item-id').value || '').replace(/^\s+|\s+$/g, '');
                var count = parseInt(document.getElementById('input-item-sl').value, 10) || 1;
                if (!itemId) return notify('⚠️ Vui lòng bấm chọn hoặc nhập ID vật phẩm!');
                if (itemId.indexOf('item.') !== 0) itemId = 'item.' + itemId;

                try {
                    var store = gWin.game.store;
                    var state = store.getState();
                    var run = state.run;
                    var nhanVat = copyObj(run.nhanVat);
                    var tuiDo = copyObj(nhanVat.tuiDo || {});

                    tuiDo[itemId] = (tuiDo[itemId] || 0) + count;
                    nhanVat.tuiDo = tuiDo;
                    nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, 100);
                    delete nhanVat.xepTui; nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, Object.keys(tuiDo).length);

                    store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                    saveCustomItem(itemId);
                    notify('🎁 Đã thêm +' + count + ' [' + getItemInfo(itemId).name + '] vào túi đồ!');
                } catch(err) {
                    notify('❌ Thêm vật phẩm thất bại!');
                }
            };

            function applyGodPack() {
                var store = gWin.game.store;
                var run = store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var tuiDo = copyObj(nhanVat.tuiDo || {});

                for (var id in PRESET_ITEMS) {
                    if (Object.prototype.hasOwnProperty.call(PRESET_ITEMS, id)) {
                        var info = PRESET_ITEMS[id];
                        if (info.quality >= 7) {
                            var q = (info.cat === 'Đan Dược' || info.cat === 'Linh Dược' || info.cat === 'Khoáng Thạch & Yêu Đan') ? 99 : 1;
                            tuiDo[id] = Math.max(tuiDo[id] || 0, q);
                        }
                    }
                }
                nhanVat.tuiDo = tuiDo;
                nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, 150);
                delete nhanVat.xepTui; nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, Object.keys(tuiDo).length);
                nhanVat.trangBi = mergeObj(nhanVat.trangBi || {}, {
                    tru_vat: "item.can_khon_gioi",
                    di_hoa: "item.cuu_u_hoang_hoa",
                    di_lai: "item.phu_dieu_si",
                    luyen_dan: "item.dan_lo_tien",
                    che_phu: "item.phu_but_tien",
                    luyen_bao: "item.khi_lo_tien"
                });
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('🎁 Đã trang bị 6 Ô Thần Khí & thêm trọn bộ Tiên Vật Phẩm 7-8!');
            }

            document.getElementById('btn-god-pack').onclick = applyGodPack;

            document.getElementById('btn-all-items').onclick = function() {
                var store = gWin.game.store;
                var run = store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var tuiDo = copyObj(nhanVat.tuiDo || {});

                var allIds = getAllMergedItemIds();
                for (var i = 0; i < allIds.length; i++) {
                    var id = allIds[i];
                    var info = getItemInfo(id);
                    var q = (info.cat === 'Đan Dược' || info.cat === 'Linh Dược' || info.cat === 'Phù Lục' || info.cat === 'Khoáng Thạch & Yêu Đan' || info.cat === 'Khác') ? 50 : 1;
                    tuiDo[id] = Math.max(tuiDo[id] || 0, q);
                }
                nhanVat.tuiDo = tuiDo;
                nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, 350);
                delete nhanVat.xepTui; nhanVat.oTuiThem = Math.max(nhanVat.oTuiThem || 0, Object.keys(tuiDo).length);
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('🌟 Đã thêm trọn bộ 1502 vật phẩm vào túi đồ (+350 ô túi)!');
            };

            document.getElementById('btn-bag-99').onclick = function() {
                var store = gWin.game.store;
                var run = store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var tuiDo = copyObj(nhanVat.tuiDo || {});
                for (var k in tuiDo) {
                    if (Object.prototype.hasOwnProperty.call(tuiDo, k)) tuiDo[k] = 99;
                }
                nhanVat.tuiDo = tuiDo;
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('🔢 Đã đặt số lượng mọi vật phẩm đang có trong túi = 99!');
            };

            document.getElementById('btn-save-equip').onclick = function() {
                var store = gWin.game.store;
                var run = store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var tb = copyObj(nhanVat.trangBi || {});
                var mapEq = {
                    tru_vat: 'eq-truvat', di_hoa: 'eq-dihoa', di_lai: 'eq-dilai',
                    luyen_dan: 'eq-danlo', che_phu: 'eq-phubut', luyen_bao: 'eq-khilo', tran_phap: 'eq-tranphap'
                };
                for (var slot in mapEq) {
                    if (Object.prototype.hasOwnProperty.call(mapEq, slot)) {
                        var val = (document.getElementById(mapEq[slot]).value || '').replace(/^\s+|\s+$/g, '');
                        if (val) tb[slot] = val; else if (slot !== 'tran_phap') delete tb[slot];
                    }
                }
                nhanVat.trangBi = tb;
                nhanVat.oTuiThem = parseInt(document.getElementById('eq-otui').value || '150', 10);
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('🛡️ Đã lưu cấu hình 6 Ô Pháp Bảo Trang Bị & Sức Chứa Túi!');
            };
    /* --- NGĂN 3: NGHỀ NGHIỆP, ĐAN PHƯƠNG & KINH MẠCH --- */
            document.getElementById('select-nghe').onchange = function() {
                try {
                    var ngheKey = document.getElementById('select-nghe').value;
                    var run = gWin.game.store.getState().run;
                    var ngheObj = (run.nhanVat && run.nhanVat.nghe && run.nhanVat.nghe[ngheKey]) || { bac: 0, kinhNghiem: 0 };
                    document.getElementById('input-nghe-bac').value = ngheObj.bac !== undefined ? ngheObj.bac : 0;
                    document.getElementById('input-nghe-kn').value = ngheObj.kinhNghiem !== undefined ? ngheObj.kinhNghiem : 0;
                } catch(e) {}
            };

            document.getElementById('btn-set-nghe').onclick = function() {
                var ngheKey = document.getElementById('select-nghe').value;
                var bacVal = capVal(document.getElementById('input-nghe-bac').value, 5, 0);
                var knVal = capVal(document.getElementById('input-nghe-kn').value, 99999, 0);
                document.getElementById('input-nghe-bac').value = bacVal;
                document.getElementById('input-nghe-kn').value = knVal;

                try {
                    var store = gWin.game.store;
                    var run = store.getState().run;
                    var nhanVat = copyObj(run.nhanVat);
                    var ngheObj = copyObj(nhanVat.nghe || {});
                    var currentNghe = copyObj(ngheObj[ngheKey] || { bac: 0, kinhNghiem: 0 });

                    currentNghe.bac = bacVal;
                    currentNghe.kinhNghiem = knVal;

                    ngheObj[ngheKey] = currentNghe;
                    nhanVat.nghe = ngheObj;
                    store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                    notify('🛠️ Đã cập nhật [' + ngheKey + '] -> Bậc: ' + currentNghe.bac + ', KN: ' + currentNghe.kinhNghiem);
                } catch(e) {
                    notify('❌ Cập nhật nghề thất bại!');
                }
            };

            function applyMaxCraftAndRecipes() {
                var store = gWin.game.store;
                var run = store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var ngheMax = {
                    luyen_dan: { bac: 4, kinhNghiem: 9999 },
                    che_phu: { bac: 4, kinhNghiem: 9999 },
                    luyen_bao: { bac: 4, kinhNghiem: 9999 }
                };
                if (nhanVat.nghe && nhanVat.nghe.tran_phap) ngheMax.tran_phap = { bac: 4, kinhNghiem: 9999 };
                nhanVat.nghe = mergeObj(nhanVat.nghe || {}, ngheMax);
                                nhanVat.donPhuong = uniqueStrings(nhanVat.donPhuong || [], allRecipesLive());
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('📜 Đã lên Tông Sư 3 Nghề & thuộc toàn bộ 315 Đan Phương / Đồ Phổ!');
            }

            document.getElementById('btn-max-all-nghe').onclick = applyMaxCraftAndRecipes;

            function applyMaxMeridianAndSkills() {
                var store = gWin.game.store;
                var state = store.getState();
                var run = state.run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nhanVat = copyObj(run.nhanVat);
                var oldKm = copyObj(nhanVat.kinhMach || {});
                var trangThai = [];
                if (oldKm.trangThai && oldKm.trangThai.length) {
                    for (var i = 0; i < oldKm.trangThai.length; i++) trangThai.push("thong");
                }
                var mau = oldKm.mau ? oldKm.mau.slice() : [];
                var heList = (nhanVat.linhCan && nhanVat.linhCan.he && nhanVat.linhCan.he.length) ? nhanVat.linhCan.he : ['kim'];
                for (var j = 0; j < mau.length; j++) {
                    if (mau[j] === 'vo_sac') mau[j] = heList[j % heList.length];
                }
                oldKm.mau = mau;
                oldKm.trangThai = trangThai;
                oldKm.daLinhNgo = uniqueStrings(oldKm.daLinhNgo || [], ALL_TOP_SKILLS);
                oldKm.cho = { mo: 99, doiMau: 99 };
                nhanVat.kinhMach = oldKm;
                store.setState({ run: mergeObj(run, { nhanVat: nhanVat }) });
                notify('🌀 Đã mở thông toàn bộ Kinh Mạch (99 Lượt) & lĩnh ngộ 87 Kỹ Pháp!');
            }

            document.getElementById('btn-max-meridian').onclick = applyMaxMeridianAndSkills;

            // Khởi tạo Sơ đồ lưới huyệt trực quan
            renderHuyetGrid();

            document.getElementById('btn-select-all-huyet').onclick = function() {
                var chks = document.querySelectorAll('.huyet-checkbox');
                var allChecked = chks.length > 0;
                for (var i = 0; i < chks.length; i++) {
                    if (!chks[i].checked) {
                        allChecked = false;
                        break;
                    }
                }
                var targetState = !allChecked;
                for (var j = 0; j < chks.length; j++) {
                    chks[j].checked = targetState;
                    var lbl = chks[j].parentElement;
                    if (lbl && lbl.dataset.type === 'huyet') lbl.classList.toggle('on', targetState);
                }
            };

            document.getElementById('btn-save-selected-huyet').onclick = function() {
                try {
                    var run = gWin.game.store.getState().run;
                    if (!run || !run.nhanVat) return notify('⚠️ Hãy bước vào trong kiếp tu tiên trước!');
                    var nv = copyObj(run.nhanVat);
                    var km = copyObj(nv.kinhMach || {});
                    var chks = document.querySelectorAll('.huyet-checkbox');
                    var selectedList = [];
                    for (var i = 0; i < chks.length; i++) {
                        if (chks[i].checked) selectedList.push(parseInt(chks[i].value, 10));
                    }
                    km.huyetThem = selectedList;
                    if (Array.isArray(km.trangThai)) {
                        km.trangThai = km.trangThai.map(function() { return "thong"; });
                    }
                    km.cho = { mo: 99, doiMau: 99 };
                    nv.kinhMach = km;
                    gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nv }) });
                    notify('✅ Đã Gán / Gỡ đồng bộ sơ đồ lưới huyệt (' + selectedList.length + ' huyệt)!');
                } catch(e) {
                    notify('❌ Lỗi khi Gán / Gỡ huyệt đạo!');
                }
            };
    /* --- NGĂN 4: CẢNH GIỚI, KIM ĐAN, Ý CẢNH & DỊ TƯỢNG --- */
            document.getElementById('btn-canh-gioi').onclick = function() {
                var cg = readValOrPlaceholder('input-canh-gioi', 5);
                var tcg = parseInt(document.getElementById('select-tieu-cg').value, 10) || 0;
                uNV({ canhGioi: cg, tieuCanhGioi: tcg, binhCanh: 0 });
                notify('📈 Đã cập nhật Cảnh Giới = ' + cg + '.' + tcg + ' (Xóa Bình Cảnh)!');
            };

            document.getElementById('btn-extra-realm').onclick = function() {
                var kd = parseInt(document.getElementById('select-kimdan').value, 10) || 1;
                var yc = document.getElementById('select-ycanh').value;
                var dt = document.getElementById('select-dituong').value;
                var tt = parseFloat(document.getElementById('input-tuctue').value);
                var patch = { kimDan: kd, yCanh: yc, diTuong: dt };
                if (!isNaN(tt)) patch.tucTue = tt;
                uNV(patch);
                notify('✨ Đã lưu Kim Đan (' + kd + '), ' + yc + ', Dị Tượng (' + dt + ')!');
            };
    /* --- NGĂN 5: THỂ CHẤT (DÙNG gWin.Kg + BẢO TOÀN KỸ PHÁP) & LINH CĂN --- */
            document.getElementById('btn-thechat').onclick = function() {
                var val = document.getElementById('select-thechat').value;
                if (!val) return;

                var store = gWin.game.store;
                var state = store.getState();
                var run = state.run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var content = state.content;

                var updatedNhanVat = JSON.parse(JSON.stringify(run.nhanVat));
                var oldKm = updatedNhanVat.kinhMach || {};
                updatedNhanVat.theChat = val;

                try {
                    var tcData = null;
                    if (content && content.theChat) {
                        tcData = typeof content.theChat.get === 'function' ? content.theChat.get(val) : content.theChat[val];
                    }

                    var vungArr = [];
                    var rong = 11, cao = 11;
                    if (tcData) {
                        var tcBase = (typeof gWin.Kg === 'function') ? gWin.Kg(tcData) : tcData;
                        vungArr = tcBase.vung || tcData.vung || [];
                        rong = tcBase.rong || tcData.rong || 11;
                        cao = tcBase.cao || tcData.cao || 11;
                        if (tcBase.thienPhu || tcData.thienPhu) {
                            updatedNhanVat.thienPhuTheChat = tcBase.thienPhu || tcData.thienPhu;
                        }
                    }
                    if (!vungArr.length && THE_CHAT_DB[val]) {
                        var fb = parseKhuonFallback(THE_CHAT_DB[val].khuon);
                        vungArr = fb.vung;
                        rong = fb.rong;
                        cao = fb.cao;
                    }

                    if (vungArr.length) {
                        var heList = (updatedNhanVat.linhCan && updatedNhanVat.linhCan.he && updatedNhanVat.linhCan.he.length)
                            ? updatedNhanVat.linhCan.he
                            : ['vo_sac'];
                        var newTrangThai = [];
                        var newMau = [];
                        for (var i = 0; i < vungArr.length; i++) {
                            newTrangThai.push("thong");
                            newMau.push(vungArr[i] < 0 ? "vo_sac" : heList[i % heList.length]);
                        }

                        var keptManh = [];
                        if (oldKm.manh && oldKm.manh.length) {
                            for (var mi = 0; mi < oldKm.manh.length; mi++) {
                                var m = oldKm.manh[mi];
                                if (m.x < rong && m.y < cao) keptManh.push(m);
                            }
                        }
                        var keptSkills = uniqueStrings(oldKm.daLinhNgo || [], ALL_TOP_SKILLS);

                        updatedNhanVat.kinhMach = {
                            mau: newMau,
                            trangThai: newTrangThai,
                            huyetThem: oldKm.huyetThem || [],
                            manh: keptManh,
                            daLinhNgo: keptSkills,
                            cho: { mo: 99, doiMau: 99 }
                        };
                    }
                } catch (err) {}

                store.setState({
                    run: mergeObj(run, { nhanVat: updatedNhanVat })
                });

                var tcName = (THE_CHAT_DB[val] && THE_CHAT_DB[val].ten) ? THE_CHAT_DB[val].ten : val;
                renderHuyetGrid();
                notify('🧬 Đã gán ' + tcName + ', thông toàn bộ Kinh Mạch & bảo toàn Kỹ Pháp!');
            };

            gWin._isUpdatingLinhCan = false;
            document.getElementById('btn-gan-linhcan').onclick = function() {
                var sel = [];
                var cbs = document.querySelectorAll('input[name="linhcan-he"]:checked');
                for (var i = 0; i < cbs.length; i++) sel.push(cbs[i].value);
                if (!sel.length) return notify('⚠️ Chọn ít nhất 1 hệ Linh Căn!');

                var bd = false;
                for (var j = 0; j < sel.length; j++) {
                    if (sel[j] === 'bang' || sel[j] === 'phong' || sel[j] === 'loi') bd = true;
                }
                var np = 'tap', tl = 1.0, dp = 0;
                if (bd) { np = 'bien_di'; tl = 1.2; dp = 0.05; }
                else if (sel.length === 1) { np = 'thien'; tl = 1.3; dp = 0.1; }
                else if (sel.length === 2) { np = 'song'; tl = 1.0; }
                else { np = 'tap'; tl = 0.8; dp = -0.05; }

                gWin._isUpdatingLinhCan = true;
                var run = gWin.game.store.getState().run;
                var nv = copyObj(run.nhanVat);
                if (nv.kinhMach && nv.kinhMach.mau) {
                    var km = copyObj(nv.kinhMach);
                    var newMau = [];
                    for (var mi = 0; mi < km.mau.length; mi++) {
                        newMau.push(km.mau[mi] === 'vo_sac' ? 'vo_sac' : sel[mi % sel.length]);
                    }
                    km.mau = newMau;
                    nv.kinhMach = km;
                }
                nv.linhCan = mergeObj(nv.linhCan || {}, { pham: np, he: sel, isBienDi: bd, tuLuyen: tl, dotPha: dp });
                gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nv }) });
                setTimeout(function() { gWin._isUpdatingLinhCan = false; }, 1500);
                notify('🌱 Đã gán Linh Căn ' + np.toUpperCase() + ' (' + sel.join(',') + ') & đồng bộ màu mạch!');
            };

            document.getElementById('btn-go-linhcan').onclick = function() {
                gWin._isUpdatingLinhCan = true;
                var run = gWin.game.store.getState().run;
                var nv = copyObj(run.nhanVat);
                nv.linhCan = mergeObj(nv.linhCan || {}, { pham: 'vo', he: [], isBienDi: false, tuLuyen: 0.5, dotPha: 0 });
                gWin.game.store.setState({ run: mergeObj(run, { nhanVat: nv }) });
                var cbs = document.querySelectorAll('input[name="linhcan-he"]');
                for (var i = 0; i < cbs.length; i++) cbs[i].checked = false;
                setTimeout(function() { gWin._isUpdatingLinhCan = false; }, 1500);
                notify('🌱 Đã gỡ về Vô Linh Căn!');
            };
    /* --- NGĂN 6: CHỈ SỐ --- */
            var statKeys = ['ngo_tinh', 'can_cot', 'dao_tam', 'than_phap', 'khi_van', 'tam_ma', 'than_thuc'];
            for (var si = 0; si < statKeys.length; si++) {
                (function(k) {
                    var domKey = k.replace('_', '-');
                    var btn = document.getElementById('btn-' + domKey);
                    if (btn) btn.onclick = function() {
                        var v = parseInt(document.getElementById('input-' + domKey).value, 10);
                        if (isNaN(v)) v = (k === 'tam_ma' ? 0 : 500);
                        uC(k, v);
                        notify('📊 Đã gán ' + k + ' = ' + v + '!');
                    };
                })(statKeys[si]);
            }

            function applyAllStats(val) {
                var run = gWin.game.store.getState().run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var cs = copyObj(run.nhanVat.chiSo || {});
                var mainStats = ['ngo_tinh', 'can_cot', 'dao_tam', 'than_phap', 'khi_van', 'than_thuc'];
                for (var i = 0; i < mainStats.length; i++) cs[mainStats[i]] = val;
                cs.tam_ma = 0;
                uNV({ chiSo: cs });
                notify('⚡ Đã đặt toàn bộ 6 Chỉ Số = ' + val + ' (Tâm ma = 0)!');
            }

            document.getElementById('btn-stat-200').onclick = function() { applyAllStats(200); };
            document.getElementById('btn-stat-600').onclick = function() { applyAllStats(600); };
    /* --- NGĂN 7: LUÂN HỒI, LÃO ĐÒ & THÀNH TỰU --- */
            document.getElementById('btn-dlh').onclick = function() {
                var v = parseInt(document.getElementById('input-dlh').value, 10);
                if (isNaN(v)) v = 999999;
                var meta = copyObj(gWin.game.store.getState().meta || {});
                meta.diemLuanHoi = v;
                meta.diemTong = Math.max(meta.diemTong || 0, v);
                gWin.game.store.setState({ meta: meta });
                notify('🌌 Đã gán Điểm Luân Hồi = ' + v.toLocaleString() + '!');
            };
            document.getElementById('btn-kiep').onclick = function() {
                var v = parseInt(document.getElementById('input-kiep').value, 10);
                if (isNaN(v)) v = 38;
                var st = gWin.game.store.getState();
                var meta = mergeObj(st.meta || {}, { kiep: v });
                var patch = { meta: meta };
                if (st.run) patch.run = mergeObj(st.run, { kiep: v });
                gWin.game.store.setState(patch);
                notify('🌌 Đã gán Số Kiếp = ' + v + '!');
            };

            function applyMaxLuanHoi() {
                var meta = copyObj(gWin.game.store.getState().meta || {});
                meta.diemLuanHoi = 999999;
                meta.diemTong = Math.max(meta.diemTong || 0, 999999);
                var moKhoa = copyObj(meta.moKhoa || {});
                for (var i = 0; i < MO_KHOA_DATA.length; i++) {
                    moKhoa[MO_KHOA_DATA[i].id] = MO_KHOA_DATA[i].max;
                }
                meta.moKhoa = moKhoa;
                var ttIds = [];
                for (var j = 0; j < ALL_THANH_TUU.length; j++) ttIds.push(ALL_THANH_TUU[j].id);
                meta.tienLo = mergeObj(meta.tienLo || {}, { thanhTuu: ttIds });
                gWin.game.store.setState({ meta: meta });
                notify('🌌 Đã Max 999,999 Điểm Luân Hồi + Mở khóa 20 Lão Đò & 34 Thành Tựu!');
            }

            document.getElementById('btn-max-luanhoi').onclick = applyMaxLuanHoi;
    /* --- NÚT SIÊU TỐC TRÊN ĐẦU BẢNG --- */
            document.getElementById('btn-heal-fast').onclick = function() {
                uNV({ thuongThe: 0, binhCanh: 0, kimDan: 1 });
                notify('💊 Đã xóa sạch Thương Thế = 0, Bình Cảnh = 0 & Kim Đan Nhất Phẩm!');
            };

            document.getElementById('btn-all-in-one').onclick = function() {
                applyGodPack();
                applyMaxCraftAndRecipes();
                applyMaxMeridianAndSkills();
                applyAllStats(600);
                applyMaxLuanHoi();
                uNV({
                    canhGioi: 5,
                    tieuCanhGioi: 3,
                    tuVi: 999999,
                    linhThach: 999999,
                    congHien: 99999,
                    thoNguyenThem: 5000,
                    binhCanh: 0,
                    thuongThe: 0,
                    kimDan: 1
                });
                notify('🚀 ĐÃ KÍCH HOẠT ĐẠI THÀNH TOÀN DIỆN (Hóa Thần + Thần Khí + Kinh Mạch + 600 Chỉ Số)!');
            };

        renderHuyetGrid();
        var pollFn = function() {
            try {
                var state = gWin.game.store.getState();
                var run = state.run;
                if (!run || !run.nhanVat) return;
                var before = Object.keys(THE_CHAT_DB).length;
syncTheChat();
if (Object.keys(THE_CHAT_DB).length !== before) rebuildTheChatSelect();
                var nv = run.nhanVat;
                var cs = nv.chiSo || {};

                var ct = 0;
                function findCt(obj) {
                    if (!obj || typeof obj !== 'object') return;
                    if (Object.prototype.hasOwnProperty.call(obj, 'congTich') && typeof obj.congTich === 'number') ct = obj.congTich;
                    for (var k in obj) { if (obj[k] && typeof obj[k] === 'object') findCt(obj[k]); }
                }
                findCt(run);

                if (document.getElementById('panel-lt')) {
                    document.getElementById('panel-lt').innerText = (nv.linhThach || 0).toLocaleString();
                    document.getElementById('panel-tv').innerText = (nv.tuVi || 0).toFixed(1);
                    document.getElementById('panel-cg').innerText = (nv.canhGioi || 0) + '.' + (nv.tieuCanhGioi || 0);
                    document.getElementById('panel-ch').innerText = (nv.congHien || 0).toLocaleString();
                    document.getElementById('panel-ct').innerText = ct.toLocaleString();
                    document.getElementById('panel-tuoi').innerText = Math.floor(nv.tuoi || 0) + ' (+' + (nv.thoNguyenThem || 0) + ')';

                    var ngheObj = nv.nghe || {};
                    var phuObj = ngheObj.che_phu || { bac: 0, kinhNghiem: 0 };
                    var danObj = ngheObj.luyen_dan || { bac: 0, kinhNghiem: 0 };
                    var baoObj = ngheObj.luyen_bao || { bac: 0, kinhNghiem: 0 };

                    if (document.getElementById('lbl-phu-bac')) {
                        document.getElementById('lbl-phu-bac').innerText = phuObj.bac || 0;
                        document.getElementById('lbl-phu-kn').innerText = phuObj.kinhNghiem || 0;
                        document.getElementById('lbl-dan-bac').innerText = danObj.bac || 0;
                        document.getElementById('lbl-dan-kn').innerText = danObj.kinhNghiem || 0;
                        document.getElementById('lbl-bao-bac').innerText = baoObj.bac || 0;
                        document.getElementById('lbl-bao-kn').innerText = baoObj.kinhNghiem || 0;
                    }

                    document.getElementById('input-ten').placeholder = nv.ten || 'Đạo Hữu';
                    document.getElementById('input-lt').placeholder = nv.linhThach || 0;
                    document.getElementById('input-tv').placeholder = Math.floor(nv.tuVi || 0);
                    document.getElementById('input-canh-gioi').placeholder = nv.canhGioi || 0;
                    document.getElementById('input-ch').placeholder = nv.congHien || 0;
                    document.getElementById('input-ct').placeholder = ct;
                    document.getElementById('input-tnt').placeholder = nv.thoNguyenThem || 0;
                    document.getElementById('input-tuoi').placeholder = Math.floor(nv.tuoi || 18);

                    document.getElementById('input-ngo-tinh').placeholder = cs.ngo_tinh || 0;
                    document.getElementById('input-can-cot').placeholder = cs.can_cot || 0;
                    document.getElementById('input-dao-tam').placeholder = cs.dao_tam || 0;
                    document.getElementById('input-than-phap').placeholder = cs.than_phap || 0;
                    document.getElementById('input-khi-van').placeholder = cs.khi_van || 0;
                    document.getElementById('input-tam-ma').placeholder = cs.tam_ma || 0;
                    document.getElementById('input-than-thuc').placeholder = cs.than_thuc || 0;

                    if (document.getElementById('panel-thechat-hien-tai')) {
                        var tcObj = THE_CHAT_DB[nv.theChat];
                        document.getElementById('panel-thechat-hien-tai').innerText = (tcObj && tcObj.ten) ? tcObj.ten : (nv.theChat || 'Phàm thể');
                    }
                    var gridEl = document.getElementById('huyet-grid-container');
                    if (gridEl && gridEl.dataset.renderedTheChat !== (nv.theChat || 'the_chat.pham_the')) {
                        renderHuyetGrid();
                    }
                    if (nv.linhCan) {
                        var h = nv.linhCan.he || [];
                        document.getElementById('panel-linhcan').innerText = (h.length ? h.join(',') : 'Vô') + (nv.linhCan.tuLuyen ? (' (x' + nv.linhCan.tuLuyen + ')') : '');
                        if (!gWin._isUpdatingLinhCan && (!document.activeElement || !document.activeElement.name)) {
                            var cbs = document.querySelectorAll('input[name="linhcan-he"]');
                            for (var ci = 0; ci < cbs.length; ci++) {
                                var isChecked = false;
                                for (var hi2 = 0; hi2 < h.length; hi2++) {
                                    if (h[hi2] === cbs[ci].value) isChecked = true;
                                }
                                cbs[ci].checked = isChecked;
                            }
                        }
                    }
                }
            } catch (e) {}
        };
        pollFn();
        setInterval(pollFn, 1000);
        notify('✅ Vạn Kiếp Tu Tiên Tool Đã Sẵn Sàng!');
    }

    return { init: init };
    })(UI);

    /* ═══════════════ MODULE 2: NGỰ LINH (sửa mọi dữ liệu linh vật qua game.store) ═══════════════ */
    var NguLinh = (function (UI) {
    'use strict';
    var root = UI.nlBody, notify = UI.notify;
    var BK = 'vkx_nl_backup';
    var openMap = {};
    var backedUp = false;
    var HEAVY = { rngKeys: 1, noiChon: 1, npc: 1, history: 1, nodes: 1, factionSeats: 1 };

    (function () {
        var st = document.getElementById('vkx-nl-style');
        if (st) st.remove();
        st = document.createElement('style');
        st.id = 'vkx-nl-style';
        st.textContent =
            '#vkx-nl-body .nl-c{background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:10px;margin:0 0 10px}' +
            '#vkx-nl-body .nl-c h3{margin:0 0 8px;font-size:14px}' +
            '#vkx-nl-body .nl-mu{font-size:12px;color:var(--mut);line-height:1.4}' +
            '#vkx-nl-body .nl-r{display:flex;gap:6px;align-items:center;margin:3px 0}' +
            '#vkx-nl-body .nl-k{flex:0 0 40%;font-size:12px;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
            '#vkx-nl-body input,#vkx-nl-body select,#vkx-nl-body textarea{flex:1;min-width:0;box-sizing:border-box;background:var(--bg);color:var(--txt);border:1px solid var(--line);border-radius:8px;padding:6px 8px;font:inherit;font-size:13px}' +
            '#vkx-nl-body textarea{width:100%;min-height:130px;font-family:ui-monospace,Consolas,monospace;font-size:12px}' +
            '#vkx-nl-body .nl-h{font-size:12px;color:var(--acc);margin:6px 0 2px;font-weight:600}' +
            '#vkx-nl-body details.nl-f{border:1px solid var(--line);border-radius:10px;margin:6px 0;background:var(--bg)}' +
            '#vkx-nl-body details.nl-f>summary{padding:9px 10px;cursor:pointer;font-size:13px;line-height:1.35}' +
            '#vkx-nl-body .nl-b{padding:0 10px 10px}' +
            '#vkx-nl-body .nl-bs{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}' +
            '#vkx-nl-body .nl-btn{border:1px solid var(--line);background:var(--bg3);color:var(--txt);border-radius:9px;padding:7px 11px;font:600 13px/1 inherit;cursor:pointer}' +
            '#vkx-nl-body .nl-btn:hover{border-color:var(--acc)}' +
            '#vkx-nl-body .nl-btn.p{background:linear-gradient(145deg,var(--acc),color-mix(in srgb,var(--acc) 60%,var(--acc2)));color:var(--ink);border-color:transparent}' +
            '#vkx-nl-body .nl-btn.d:hover{border-color:var(--bad);color:var(--bad)}' +
            '#vkx-nl-body .nl-x{flex:0 0 auto;border:0;background:none;color:var(--mut);cursor:pointer;font-size:13px;padding:2px 4px}' +
            '#vkx-nl-body .nl-x:hover{color:var(--bad)}' +
            '#vkx-nl-body .nl-sec{border-top:1px solid var(--line);margin-top:10px;padding-top:8px}' +
            '#vkx-nl-body .nl-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}' +
            '#vkx-nl-body .nl-tier{border:1px solid var(--line);border-left:4px solid var(--tc);background:var(--bg3);color:var(--txt);border-radius:8px;padding:7px 8px;cursor:pointer;text-align:left;font:inherit;font-size:12px;display:flex;flex-direction:column;gap:2px}' +
            '#vkx-nl-body .nl-tier span{color:var(--mut);font-size:11px}' +
            '#vkx-nl-body .nl-tier.on{background:color-mix(in srgb,var(--tc) 22%,var(--bg3));border-color:var(--tc);box-shadow:0 0 0 1px var(--tc)}' +
            '#vkx-nl-body .nl-chips{margin:4px 0 6px}' +
            '#vkx-nl-body .nl-chip{display:inline-flex;align-items:center;gap:2px;background:var(--bg3);border:1px solid var(--line);border-radius:999px;padding:3px 4px 3px 10px;font-size:12px;margin:2px 4px 2px 0}' +
            '#vkx-nl-body select.nl-qsel{width:100%}';
        document.head.appendChild(st);
    })();

    function G() { return gWin.game; }
    function run() { try { var s = G().store.getState(); return s && s.run; } catch (e) { return null; } }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function clone(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
    function typeOf(v) { return v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v; }
    function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
    function isNode(v) {
        if (isObj(v)) return Object.keys(v).length > 0;
        if (Array.isArray(v)) return v.some(function (x) { return x !== null && typeof x === 'object'; });
        return false;
    }
    function getAt(o, path) {
        for (var i = 0; i < path.length; i++) { if (o == null) return undefined; o = o[path[i]]; }
        return o;
    }
    function setIn(o, path, val, i) {
        i = i || 0;
        if (i === path.length) return val;
        var k = path[i], c;
        if (o == null || typeof o !== 'object') c = (typeof k === 'number') ? [] : {};
        else c = Array.isArray(o) ? o.slice() : Object.assign({}, o);
        c[k] = setIn(o == null ? undefined : o[k], path, val, i + 1);
        return c;
    }
    function delIn(o, path, i) {
        i = i || 0;
        if (o == null || typeof o !== 'object') return o;
        var k = path[i], c = Array.isArray(o) ? o.slice() : Object.assign({}, o);
        if (i === path.length - 1) { if (Array.isArray(c)) c.splice(k, 1); else delete c[k]; return c; }
        c[k] = delIn(o[k], path, i + 1);
        return c;
    }
    function parseLoose(txt) {
        txt = String(txt).trim();
        try { return JSON.parse(txt); } catch (e) { return txt; }
    }
    function copyText(t) {
        function fb() {
            var ta = document.createElement('textarea');
            ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            ta.remove();
        }
        try { navigator.clipboard.writeText(t).catch(fb); } catch (e) { fb(); }
    }

    function putRun(newRun) { G().store.setState({ run: newRun }); }
    function ensureBackup() {
        if (backedUp) return;
        var r = run();
        if (r && r.nhanVat && Array.isArray(r.nhanVat.familiars)) {
            try { localStorage.setItem(BK, JSON.stringify({ t: Date.now(), familiars: r.nhanVat.familiars })); } catch (e) {}
        }
        backedUp = true;
    }
    function setPath(path, val) {
        var r = run(); if (!r) return false;
        ensureBackup();
        putRun(setIn(r, path, val, 0));
        return true;
    }
    function famList() { var r = run(); return (r && r.nhanVat && Array.isArray(r.nhanVat.familiars)) ? r.nhanVat.familiars : null; }
    function setFam(list) { return setPath(['nhanVat', 'familiars'], list); }

    /* ---- tên hiển thị ---- */
    var NAME_KEYS = ['ten', 'name', 'nickname', 'bietDanh', 'giong', 'species', 'speciesId', 'loai', 'kind', 'type', 'id', 'def'];
    function famLabel(f) {
        if (!isObj(f)) return String(f);
        for (var i = 0; i < NAME_KEYS.length; i++) {
            if (typeof f[NAME_KEYS[i]] === 'string' && f[NAME_KEYS[i]]) return f[NAME_KEYS[i]];
        }
        for (var k in f) if (typeof f[k] === 'string' && f[k]) return f[k];
        return '(không tên)';
    }
    function famBrief(f) {
        if (!isObj(f)) return '';
        var out = [];
        for (var k in f) {
            var v = f[k];
            if (typeof v === 'number' || typeof v === 'boolean' || (typeof v === 'string' && v !== famLabel(f))) {
                out.push(k + '=' + (typeof v === 'number' ? Math.round(v * 100) / 100 : v));
                if (out.length >= 4) break;
            }
        }
        return out.join(' · ');
    }

    /* ---- ô nhập từng trường ---- */
    function leafInput(path, v) {
        var t = typeOf(v), p = esc(JSON.stringify(path));
        if (t === 'number') return '<input type="number" step="any" data-p="' + p + '" data-t="number" value="' + esc(v) + '">';
        if (t === 'boolean') return '<select data-p="' + p + '" data-t="boolean"><option value="true"' + (v ? ' selected' : '') + '>true</option><option value="false"' + (!v ? ' selected' : '') + '>false</option></select>';
        if (t === 'string') return '<input type="text" data-p="' + p + '" data-t="string" value="' + esc(v) + '">';
        return '<input type="text" data-p="' + p + '" data-t="json" value="' + esc(JSON.stringify(v)) + '">';
    }
    function rowHtml(k, path, v) {
        return '<div class="nl-r"><span class="nl-k" title="' + esc(path.join('.')) + '">' + esc(k) + '</span>' + leafInput(path, v) +
            '<button class="nl-x" data-act="delf" data-p="' + esc(JSON.stringify(path)) + '" title="Xóa trường này">✕</button></div>';
    }
    function rows(v, path, depth) {
        var h = '', keys, i, k;
        if (Array.isArray(v)) { keys = []; for (i = 0; i < v.length; i++) keys.push(i); }
        else keys = Object.keys(v);
        for (i = 0; i < keys.length; i++) {
            k = keys[i];
            var child = v[k], p2 = path.concat([k]);
            if (isNode(child)) {
                h += '<div class="nl-h" style="padding-left:' + (depth * 10) + 'px">' + esc(k) + (Array.isArray(child) ? ' [' + child.length + ']' : '') + '</div>' + rows(child, p2, depth + 1);
            } else {
                h += '<div style="padding-left:' + (depth * 10) + 'px">' + rowHtml(k, p2, child) + '</div>';
            }
        }
        return h;
    }

    /* ---- danh sách trường dùng chung cho các con ---- */
    function leafPaths(v, path, out, cap) {
        if (out.length > cap) return;
        if (Array.isArray(v)) {
            if (v.some(function (x) { return x !== null && typeof x === 'object'; })) v.forEach(function (x, i) { leafPaths(x, path.concat([i]), out, cap); });
            return;
        }
        if (isObj(v)) { Object.keys(v).forEach(function (k) { leafPaths(v[k], path.concat([k]), out, cap); }); return; }
        out.push({ path: path, v: v });
    }
    function famFields(list) {
        var map = {}, order = [];
        list.forEach(function (f) {
            var out = [];
            leafPaths(f, [], out, 400);
            out.forEach(function (o) {
                var key = JSON.stringify(o.path);
                if (!map[key]) { map[key] = { path: o.path, t: typeOf(o.v), n: 0 }; order.push(key); }
                map[key].n++;
            });
        });
        return order.map(function (k) { return map[k]; });
    }

    /* ---- vật phẩm ngự linh ---- */
    var MAT_RE = /^item\.(trung_|au_trung_|thu_hoan$|ngu_thu_lenh$|co_trung_mau$|toa_hon_ho_lo$|hon_phien_tan$|tram_hon_binh$|chien_hon_phien$|le_hon_phien$|u_minh_hon_phien$|co_mo_bach_cot$|bach_thu_cao$|thu_vuong_tuy$|thai_co_thu_huyet$|hon_phach_tan$|oan_hon_tinh$|u_minh_hon_tinh$|cuu_u_hon_hach$|co_huyet_tinh$|ngu_doc_co_tam$|thi_khoi_hach$|co_khoi_hach$|co_khoi_tan_giap$|thien_lang_hon_tinh$|thien_chu_mau_ty$)/;
    var SCH = { ngu_thu: 1, khoi_loi: 1, thi: 1, quy: 1, doc: 1 };
    function itemName(id, it) {
        if (it && it.ten) return it.ten;
        try { if (PRESET_ITEMS[id]) return PRESET_ITEMS[id].name; } catch (e) {}
        return id;
    }
    function nlItems() {
        var g = { trung: [], mat: [], cp: [], sk: [] }, seen = {}, arr = [];
        try {
            var c = G().env.content.items;
            arr = (c && typeof c.values === 'function' && !Array.isArray(c)) ? Array.from(c.values()) : Object.values(c || {});
        } catch (e) { arr = []; }
        arr.forEach(function (it) {
            if (!it || !it.id) return;
            var id = it.id, tags = it.tag || [];
            if (/^item\.(trung_|au_trung_)/.test(id)) { g.trung.push([id, itemName(id, it)]); seen[id] = 1; }
            else if (MAT_RE.test(id)) { g.mat.push([id, itemName(id, it)]); seen[id] = 1; }
            else if (it.ngu_linh) { g.cp.push([id, itemName(id, it) + ' (mở ' + (it.ngu_linh.o || '?') + ' ô)']); seen[id] = 1; }
            else if (tags.some(function (t) { return SCH[t]; })) { g.sk.push([id, itemName(id, it)]); seen[id] = 1; }
        });
        try {
            Object.keys(PRESET_ITEMS).forEach(function (id) {
                if (seen[id]) return;
                if (/^item\.(trung_|au_trung_)/.test(id)) g.trung.push([id, PRESET_ITEMS[id].name]);
                else if (MAT_RE.test(id)) g.mat.push([id, PRESET_ITEMS[id].name]);
            });
        } catch (e) {}
        return g;
    }
    var GROUP_NAME = { trung: '🥚 Trứng & ấu trùng', mat: '🦴 Nguyên liệu ngự linh', cp: '📜 Công pháp mở ô ngự linh', sk: '⚔️ Công pháp / pháp khí phái ngự linh' };
    function addItems(list, qty) {
        var r = run(); if (!r || !r.nhanVat) return;
        ensureBackup();
        var nv = Object.assign({}, r.nhanVat), tui = Object.assign({}, nv.tuiDo || {});
        list.forEach(function (id) { tui[id] = (tui[id] || 0) + qty; });
        nv.tuiDo = tui;
        delete nv.xepTui;
        nv.oTuiThem = Math.max(nv.oTuiThem || 0, Object.keys(tui).length);
        putRun(Object.assign({}, r, { nhanVat: nv }));
    }

    /* ---- trường khác của nhân vật / ván ---- */
    var GEN_LIMIT = 150;
    function genericFields(scope, rx) {
        var r = run(), out = [], count = 0;
        if (!r) return { rows: [], total: 0 };
        var base = scope === 'run' ? r : r.nhanVat, pre = scope === 'run' ? [] : ['nhanVat'];
        function walk(v, path, d) {
            if (count > 30000 || d > 6) return;
            if (v !== null && typeof v === 'object') {
                var keys = Array.isArray(v) ? v.map(function (_, i) { return i; }) : Object.keys(v);
                for (var i = 0; i < keys.length; i++) {
                    var k = keys[i];
                    if (d === 0 && HEAVY[k] && scope === 'run') continue;
                    if (path.length === pre.length && (k === 'familiars' || k === 'tuiDo' || k === 'kinhMach') && scope !== 'run') continue;
                    walk(v[k], path.concat([k]), d + 1);
                }
            } else {
                count++;
                var name = path.join('.');
                if (!rx || rx.test(name)) out.push({ path: path, v: v });
            }
        }
        walk(base, pre.slice(), 0);
        return { rows: out, total: count };
    }

    /* ---- hiển thị ---- */
    var UIS = { gScope: 'nhanVat', gFilter: 'ngu|linh_?vat|slot|o_?linh|thu_|_thu|khoi|trung|thi_|hon_|quy|co_', bulk: '', q: 0, pf: {} };

    /* ═════════ CHỈNH NHANH: huyết mạch · chiêu · đặc tính · dòng ═════════ */
    var MAPK = 'vkx_nl_map';
    var TIERS = [
        { k: 'pham', n: 'Phàm huyết', m: 0.6, c: '#7b7b7b' },
        { k: 'linh', n: 'Linh huyết', m: 0.8, c: '#4e9a3a' },
        { k: 'di', n: 'Dị huyết', m: 1, c: '#3d6fb8' },
        { k: 'chan', n: 'Chân huyết', m: 1.25, c: '#7e4fb3' },
        { k: 'than', n: 'Thần huyết', m: 1.6, c: '#c26a1f' },
        { k: 'thanh', n: 'Thánh huyết', m: 2, c: '#b02f3a' }
    ];
    var ROLES = [['huyet', 'Huyết mạch'], ['chieu', 'Chiêu'], ['dac', 'Đặc tính'], ['dong', 'Dòng / giống']];
    var GUESS = {
        huyet: { rx: /huyet.?(mach|thong)|blood/, types: ['number', 'string'] },
        chieu: { rx: /chieu|move|skill|abilit|spell|techni/, types: ['array', 'object'] },
        dac: { rx: /khieu|dac.?(tinh|trung|chat)|trait|talent|perk|passive|innate|gift|tinh.?chat/, types: ['array', 'object'] },
        dong: { rx: /dong|lineage|clan|family|toc/, types: ['array', 'object'] }
    };
    /* Danh sách id dự phòng (lấy từ file bạn gửi) – dùng khi không đọc được từ nội dung game */
    var DUMP = {
        toc: 'lang ho giao bang hung ho_cop hat vien xa ung quy thu hac thiem chu ngu_nhan',
        ho_quai: 'giac_thu bao doc_trung thuy_thu don_thu duc_thu long_tu son_hai_di_thu thuong_co_hung_thu long_due lan_due quy_due phuong_due moc_khoi dong_khoi thi_khoi co_chien_khoi tuong_thu tam_bao_thu ho_chu_thu duong_o oan_linh thuy_quy bach_cot cuong_thi am_binh hoa_bi huyet_anh moc_tinh duoc_tinh doc_khuan thach_tinh ngoc_tinh khi_linh thuy_linh hoa_tinh phong_quai loi_linh bang_phach vu_yeu sa_linh trung',
        chieu: 'huy_xich_han huy_luc_tuc_trien bi_hi_phu_bi bi_hi_thach_than trao_phong_ngu_phong trao_phong_truong_khieu liet_diem_trac tat_phuong_lieu_nguyen tat_phuong_doc_tuc quy_nguu_loi_giac quy_nguu_loi_de quy_nguu_loi_hong toan_nghe_yen_hoa toan_nghe_su_hong phi_liem_quyen_phong phi_liem_phong_toa cuu_anh_thuy_hoa cuu_anh_liet_diem cuu_anh_de_khoc cung_ky_phe_thien cung_ky_hung_si thao_thiet_thon_phe thao_thiet_hap_linh thao_thiet_hoa_thuc ly_long_vi_tao ly_long_hanh_vu ly_long_uy hoa_lan_giac_xung hoa_lan_tinh_the hoa_lan_thuy_quang huyen_quy_xa_vi huyen_quy_dao_quyen huyen_quy_tran_hai hoa_loan_xich_vu hoa_loan_phan_thien thanh_loan_vu_tien thanh_loan_minh thanh_loan_hoi_xuan loc_thuc_dao_ca thien_cau_thuc_nhat dao_ngot_hoanh_xung am_phong nhiep_hon quy_khoc thi_doc_trao oan_niem_trien_than u_thuy_trao tram_thuy_phuoc toai_thach_trao hac_tran_phun kim_tam_phe_tam co_doc_xam_mach van_co_phe_than mi_anh_me_hon u_hoa_ho_dang tan_dao_tram thi_giap_ho_than kho_huyet_trao xich_dia_thien_ly han_khi_phan_tam u_minh_dan_hon van_hon_phe thon_hon_bo_than thuc_linh_quy_trao lan_hoa khien_tuc_tram_uyen bach_cot_mau toai_cot_phi_tien am_qua_thu am_sat_tram thi_than_chang phe_huyet_trao thi_mao_trien thi_dang_phuoc han_thi_trao quy_trao_dao_tam phi_thi_phoc_kich thi_sat_vu huyet_anh_phan_quang huyet_chu huyet_hai_phien_dao bach_quy_da_hanh u_minh_tran_hon van_huyet_quy_tong cot_thuong_hoanh_tao am_hoa_phan_hai ho_danh_me_lo hai_vu_me_chu thoi_nhai_chuong dieu_hon_thang uyen_thuy_toan liem_bo_trien han_phach_khieu quan_cai_ap giang_trieu_quyen hoe_can_thu quy_hoa_trien hu_nha_giao hong_cai_phe_huyet phong_lang_doc_vuc ngu_hanh_phong_an van_kiem_tang_hon minh_hoa_phan_hon co_lan_ho_the chien_ky_quyen_van thanh_dang_kich thanh_dang_phuoc thuc_hoa_thon_phe doc_phan_phun am_moc_trui hoe_am_trien_hon co_thu_cu_chi ban_can_phuoc van_can_xuyen_dia thu_hai_tran_ap thanh_moc_hoi_xuan dong_diep_phan_phong phuong_te_linh_quang lac_thach_kich thach_bi_ngung toai_nham_bao tran_mo_quyen thach_hoa_nhan liet_son_quyen son_bang_dia_liet ngoc_mang_cham luu_ly_bich_chuong ngoc_toai_tinh_mang can_tu_tien duoc_huong_me_than tho_don_tang_linh chi_van_ho_the tuyet_lien_han_quang chi_nhan_phi_toa am_phu_phuoc kinh_mang_pha co_kinh_chieu_hon dinh_hoa_phan cu_dinh_tran dong_bi_ho_than tan_kiem_tram am_ba_chan hong_chung_chan_hon kim_chung_trao thuy_hau_trao lang_dao_kich thuy_linh_hoi_luu xich_diem_trao hoa_tinh_bao_liet nham_tuong_quyen dung_nham_phun_dung hoa_nham_giap toan_phong_nhan toan_phong_quyen loi_xa_tien loi_vong loi_bao_pha thien_loi_giang bang_phach_han_quang huyen_bang_phong van_nien_han_phong vu_anh_kich me_vu_toa chuong_doc_man_thien doc_vu_trien bao_tu_phun sa_bao_kich luu_sa_ham kinh_cuc_thich thanh_truc_thu truc_diep_phi_dao dao_hoa_phi_vu tung_cham_vu con_thach_xung bi_van_tran huyet_ngoc_phe_tam kim_tien_tieu dong_tien_toa co_an_kich co_an_tran_son an_van_phong_mach cau_loi_lien_bao kich_moc_loi_chi dan_loi_quan_dinh bang_lang_trui tuyet_son_ap_dinh han_bang_giap han_nguyet_quang tan_liem_tram thao_thang_phuoc tan_cot_thich co_tan_gia_thien phe_kim_giao xuyen_giap_dot kim_giap_ngung van_trung_phe_kim doc_nha_giao chu_ti_phuoc ngu_doc_vu huyet_co_toan thien_tam_phuoc huyet_van_cham phap_thuat ho_the_chan_khi sat_chieu lieu_thuong loan_phach_dao khai_son_phu thach_hoi_phan phi_xoa la_vong_phuoc phien_giang_lang doat_menh_tieu me_hon_yen hac_ho_dao_tam loan_quyen tiem_thuy_thich phich_lich_dan phac_dao_tram thiet_xich_toa truy_phong_cuoc truong_thuong_thich thiet_thuan_tran liet_duong_tram ho_tieu_con thiet_bich_thu thiet_toan_ban kim_ti_phuoc thuy_hoa_con tran_pham_phu tu_xuan_dao minh_kinh_cao_huyen tram_ma_dao lien_hoan_kiem bat_kiem_thuc nhat_tuyen_thien nguu_mao_cham phong_hau_thich anh_don toa_hon_ti truy_menh_no cau_liem_toa thiet_cot_phien mai_hoa_lac thuc_cot_co khien_ti_co huyet_co_bao phe_tam_co than_thuc_tran_ap phap_tuong kiem_khi_tung_hoanh van_kiem_quy_tong ngu_loi tam_muoi_chan_hoa linh_vuc huyet_anh_doat_menh huyet_te doat_bao_chi huyet_o_an dao_hoa_chuong mi_nhan_cau_hon van_hoa_doat_nguyen thien_ma_mi_vu bo_thu_giap lac_duong_san thi_phan_yen khu_thu_tien ngu_thu_hong co_quan_no thien_ti_khien khoi_ti_ho_chu van_co_tien thi_sat_chuong ngu_thi_chu moc_ty_kich co_quan_tien dong_quyen_oanh toa_cot_xich thi_khoi_bao co_chien_tram pha_quan_kich lien_quan_tran doan_thien_nhat_kich thiet_nha_giao dong_hac_trac hac_vu_phi_dao chan_dia_oanh huyet_sat_trao huyet_vu_phieu_linh lac_hon_linh am_thi_vu ngu_doc_chuong van_co_xuat_dong doat_phach_chi quy_anh_trien_than u_minh_quy_hoa hong_tu_trien_ti dao_moc_tram phun_tuu_hoa doan_truong_cham song_cau_lien_tram can_xe vo gam_thet lang_hu_goi_ban lang_xe_nat lang_vuong_hu ho_mi_thuat huyen_hoa giao_han_tuc quy_giap_thu ngu_dinh_ba thiem_chuong_khi hac_canh_quat bang_phong_nhan han_vu_tien bang_tuyet_vu hung_thiet_chuong ho_uy_ap ho_phac_sat hat_doc_cham hat_giap_tho vien_nem_da vien_bat_chuoc xa_quan_siet chu_to_troi ung_bo_nhao giao_han_trieu giao_long_ngam phu_dieu hung_chan_dia hat_sa_bao xa_doc_vu ho_huyen_canh xa_huong_hoa_kim_than yeu_huyet_tai_sinh phe_linh_trao giac_dot te_xuyen_giap van_quan_dap phong_anh_tap loi_van_trao phong_vi_cham huyen_diep_phan bach_tuc_giao hoa_toan_phun tram_uyen_giao kinh_lang sa_don_tap cu_khau_thon hoa_vu_tien huyet_buc_am_ba kieu_minh linh_quang_ho_the thien_lang_phe_nguyet van_tuong_huyen_than long_tuc_phuc_hai con_bang_trien_si ham_son_trong_chuong bach_ho_liet_sat van_doc_phe_tam kim_cuong_phuc_ma cu_mang_thon_thien van_ti_la_vong thiem_thon_nguyet hai_ca_me_hon boi_son_tran_hai don_dia_thau_tap hac_minh_cuu_cao quan_nha_trac thiet_kiem_toa ly_anh_phac toai_giap_xi da_kieu_de huyen_duc_phe_hon huyen_am_chan'
    };
    var PICK = {};
    var CAT = {};

    function plain(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
    function loadMap() { try { return JSON.parse(localStorage.getItem(MAPK) || '{}') || {}; } catch (e) { return {}; } }
    function saveMap(m) { try { localStorage.setItem(MAPK, JSON.stringify(m)); } catch (e) {} }
    function prefixOf(id) { var m = /^([a-z0-9_]+)\./.exec(String(id)); return m ? m[1] : ''; }
    function pretty(id) { return String(id).replace(/^[a-z0-9_]+\./, '').replace(/_/g, ' '); }
    function nameOf(id) { return (CAT && CAT[id]) ? CAT[id] : pretty(id); }
    function fmtMul(m) { return '×' + String(m).replace('.', ','); }

    /* quét cấu trúc linh vật → danh sách trường (độ sâu ≤ 3) */
    function scanFields(list) {
        var map = {}, order = [];
        list.forEach(function (f) {
            if (!isObj(f)) return;
            (function walk(v, path, d) {
                Object.keys(v).forEach(function (k) {
                    var x = v[k], p = path.concat([k]), t = typeOf(x), key = JSON.stringify(p);
                    if (!map[key]) { map[key] = { path: p, t: t, n: 0 }; order.push(key); }
                    map[key].n++;
                    if (t === 'object' && d < 2) walk(x, p, d + 1);
                });
            })(f, [], 0);
        });
        return order.map(function (k) { return map[k]; });
    }
    function guessPath(role, fields) {
        var g = GUESS[role];
        for (var i = 0; i < fields.length; i++) {
            var f = fields[i];
            if (g.types.indexOf(f.t) < 0) continue;
            if (g.rx.test(plain(f.path[f.path.length - 1]))) return f.path;
        }
        return null;
    }
    function resolveMap(fields, saved) {
        var res = {};
        ROLES.forEach(function (r) {
            var role = r[0], s = saved[role];
            if (s === '-') res[role] = null;
            else if (Array.isArray(s)) res[role] = s;
            else res[role] = guessPath(role, fields);
        });
        return res;
    }

    /* danh mục id → tên, đọc từ nội dung game + danh sách dự phòng */
    function buildCatalog() {
        var by = {};
        function add(id, name) {
            if (typeof id !== 'string' || !id) return;
            if (!(id in by) || (name && !by[id])) by[id] = name || by[id] || '';
        }
        function nm(v) { return (v && typeof v === 'object') ? (v.ten || v.name || '') : ''; }
        try {
            var c = G().env.content;
            Object.keys(c).forEach(function (ck) {
                var col = c[ck];
                if (!col || typeof col !== 'object') return;
                if (typeof col.entries === 'function' && !Array.isArray(col)) {
                    Array.from(col.entries()).forEach(function (e) {
                        var v = e[1];
                        if (v && typeof v === 'object' && typeof v.id === 'string') add(v.id, nm(v)); else add(e[0], nm(v));
                    });
                } else {
                    Object.keys(col).forEach(function (k) {
                        var v = col[k];
                        if (v && typeof v === 'object' && typeof v.id === 'string') add(v.id, nm(v));
                        else if (/^[a-z0-9_]+\./.test(k)) add(k, nm(v));
                    });
                }
            });
        } catch (e) {}
        Object.keys(DUMP).forEach(function (p) { DUMP[p].split(' ').forEach(function (x) { add(p + '.' + x, ''); }); });
        return by;
    }

    /* phần tử của chiêu / đặc tính (mảng chuỗi, mảng object hoặc map id→giá trị) */
    var ID_KEYS = ['id', 'chieu', 'skill', 'trait', 'key', 'def', 'ref'];
    function idOfEntry(x) {
        if (typeof x === 'string') return x;
        if (isObj(x)) for (var i = 0; i < ID_KEYS.length; i++) if (typeof x[ID_KEYS[i]] === 'string') return x[ID_KEYS[i]];
        return '';
    }
    function idKeyOf(o) { for (var i = 0; i < ID_KEYS.length; i++) if (typeof o[ID_KEYS[i]] === 'string') return ID_KEYS[i]; return 'id'; }
    function entriesOf(val) {
        var out = [];
        if (Array.isArray(val)) val.forEach(function (x, i) { out.push({ id: idOfEntry(x) || JSON.stringify(x), k: i, raw: x }); });
        else if (isObj(val)) Object.keys(val).forEach(function (k) { out.push({ id: k, k: k, raw: val[k] }); });
        return out;
    }
    function seenIds(list, path, single) {
        var out = {};
        list.forEach(function (f) {
            var v = getAt(f, path);
            if (single) { if (typeof v === 'string' && v) out[v] = 1; }
            else entriesOf(v).forEach(function (e) { out[e.id] = 1; });
        });
        return Object.keys(out);
    }
    function optionsFor(role, seen) {
        var pref = {}, out = {};
        seen.forEach(function (id) { var p = prefixOf(id); if (p) pref[p] = 1; out[id] = 1; });
        var prefixes = Object.keys(pref);
        if (!prefixes.length) {
            if (role === 'chieu') prefixes = ['chieu'];
            else {
                var ps = {}, rxp = role === 'dong' ? /dong|lineage|gia.?truyen/ : /khieu|dac.?tinh|trait|tinh.?chat|thien.?phu|tu.?chat/;
                Object.keys(CAT).forEach(function (id) { var p = prefixOf(id); if (rxp.test(p)) ps[p] = 1; });
                prefixes = Object.keys(ps);
                if (!prefixes.length && role === 'dong') prefixes = ['dong'];
            }
        }
        Object.keys(CAT).forEach(function (id) { if (prefixes.indexOf(prefixOf(id)) >= 0) out[id] = 1; });
        return Object.keys(out).sort(function (a, b) { return nameOf(a).localeCompare(nameOf(b), 'vi'); });
    }

    /* huyết mạch: nhận dạng cách lưu (số 0/1…, hệ số, hoặc chuỗi id) */
    function bloodMode(vals, base) {
        var nums = vals.filter(function (v) { return typeof v === 'number'; });
        if (!nums.length) return { mode: 'str' };
        if (nums.some(function (v) { return [0.6, 0.8, 1.25, 1.6].indexOf(v) >= 0; })) return { mode: 'mult' };
        if (base === 0 || base === 1) return { mode: 'num', base: base };
        var zero = nums.some(function (v) { return v === 0; }), top = nums.some(function (v) { return v >= 6; });
        return { mode: 'num', base: (zero && !top) ? 0 : 1 };
    }
    function tierOf(v, bm) {
        var i;
        if (bm.mode === 'mult') {
            for (i = 0; i < 6; i++) if (typeof v === 'number' && Math.abs(TIERS[i].m - v) < 0.001) return i;
            return -1;
        }
        if (bm.mode === 'num') {
            i = v - bm.base;
            return (typeof v === 'number' && i >= 0 && i < 6 && i % 1 === 0) ? i : -1;
        }
        if (typeof v !== 'string') return -1;
        var toks = plain(v).split(/[^a-z0-9]+/);
        for (var j = 0; j < 6; j++) if (toks.indexOf(TIERS[j].k) >= 0) return j;
        return -1;
    }
    function tierValue(i, cur, bm, vals) {
        if (bm.mode === 'mult') return TIERS[i].m;
        if (bm.mode === 'num') return i + bm.base;
        var sample = (typeof cur === 'string' && tierOf(cur, bm) >= 0) ? cur : null;
        if (!sample) for (var j = 0; j < vals.length; j++) if (typeof vals[j] === 'string' && tierOf(vals[j], bm) >= 0) { sample = vals[j]; break; }
        if (!sample) return TIERS[i].k;
        if (/[^\x00-\x7f]/.test(sample)) return TIERS[i].n;
        var old = tierOf(sample, bm);
        return sample.split(/([^A-Za-z0-9]+)/).map(function (t) { return plain(t) === TIERS[old].k ? TIERS[i].k : t; }).join('');
    }
    function bloodCtx(list, path) {
        var vals = list.map(function (f) { return getAt(f, path); }).filter(function (v) { return v !== undefined; });
        return { vals: vals, bm: bloodMode(vals, loadMap().base) };
    }

    /* ---- dựng giao diện ---- */
    function pickOptions(role) {
        var all = PICK[role] || [], flt = plain(UIS.pf[role] || ''), out = [], n = 0;
        for (var i = 0; i < all.length && n < 300; i++) {
            if (!flt || all[i].s.indexOf(flt) >= 0) {
                out.push('<option value="' + esc(all[i].id) + '">' + esc(all[i].n) + (all[i].n !== all[i].id ? ' · ' + esc(all[i].id) : '') + '</option>');
                n++;
            }
        }
        return out.join('') || '<option value="" disabled>(không có kết quả – gõ id đầy đủ rồi bấm nút)</option>';
    }
    function pickerHtml(role, act, btn, ph) {
        return '<div class="nl-r"><input class="nl-qflt" data-role="' + role + '" type="text" placeholder="' + esc(ph) + '" value="' + esc(UIS.pf[role] || '') + '"></div>' +
            '<div class="nl-r"><select class="nl-qsel" id="nl-qs-' + role + '" data-role="' + role + '" size="6">' + pickOptions(role) + '</select></div>' +
            '<div class="nl-bs"><button class="nl-btn p" data-act="' + act + '" data-role="' + role + '">' + btn + '</button></div>' +
            '<div class="nl-mu">Bấm đúp một dòng để thêm nhanh. Không thấy trong danh sách? Gõ đúng id (vd <i>chieu.xxx</i>) vào ô tìm rồi bấm nút.</div>';
    }
    function noField(role, title) {
        return '<div class="nl-sec"><div class="nl-h">' + title + '</div><div class="nl-mu">⚠️ Chưa nhận ra trường này trong save. Mở “⚙ Nhận diện trường” ở cuối thẻ để chọn thủ công.</div></div>';
    }
    function huyetHtml(list, f, path) {
        if (!path) return noField('huyet', '🩸 Huyết mạch');
        var ctx = bloodCtx(list, path), cur = getAt(f, path), ti = tierOf(cur, ctx.bm);
        var h = '<div class="nl-sec"><div class="nl-h">🩸 Huyết mạch · hiện tại: <b>' + (ti >= 0 ? TIERS[ti].n : esc(JSON.stringify(cur))) + '</b></div><div class="nl-tiers">';
        TIERS.forEach(function (t, i) {
            h += '<button class="nl-tier' + (i === ti ? ' on' : '') + '" style="--tc:' + t.c + '" data-act="qtier" data-v="' + i + '"><b>' + t.n + '</b><span>' + fmtMul(t.m) + '</span></button>';
        });
        h += '</div>';
        if (ti < 0) h += '<div class="nl-mu">Giá trị hiện tại không khớp bậc nào – nếu bậc hiện lệch so với game, đổi “Bậc lưu từ” trong ⚙ Nhận diện trường.</div>';
        h += '<div class="nl-bs"><button class="nl-btn" data-act="qtierall"' + (ti < 0 ? ' disabled' : '') + '>Đặt bậc đang chọn cho TẤT CẢ linh vật</button></div></div>';
        return h;
    }
    function collHtml(list, f, path, role, title) {
        if (!path) return noField(role, title);
        var cur = getAt(f, path), ents = entriesOf(cur);
        var h = '<div class="nl-sec"><div class="nl-h">' + title + ' (' + ents.length + ')</div><div class="nl-chips">';
        if (!ents.length) h += '<span class="nl-mu">(trống)</span>';
        ents.forEach(function (e) {
            var ex = [];
            if (isObj(e.raw)) Object.keys(e.raw).forEach(function (kk) { var vv = e.raw[kk]; if (vv !== e.id && (typeof vv === 'string' || typeof vv === 'number') && ex.length < 3) ex.push(kk + ':' + vv); });
            else if (typeof e.raw === 'number') ex.push(e.raw);
            h += '<span class="nl-chip" title="' + esc(e.id) + '"><span>' + esc(nameOf(e.id)) + (ex.length ? ' <i class="nl-mu">' + esc(ex.join(' · ')) + '</i>' : '') + '</span><button class="nl-x" data-act="qrem" data-role="' + role + '" data-e="' + esc(e.k) + '" title="Bỏ">✕</button></span>';
        });
        h += '</div>';
        var opts = optionsFor(role, seenIds(list, path, false));
        PICK[role] = opts.map(function (id) { return { id: id, n: nameOf(id), s: plain(nameOf(id) + ' ' + id) }; });
        return h + pickerHtml(role, 'qadd', '+ Thêm vào linh vật này', 'Tìm ' + title.replace(/^\S+\s/, '').toLowerCase() + '…') + '</div>';
    }
    function dongHtml(list, f, path) {
        if (!path) return noField('dong', '🧬 Dòng / giống');
        var cur = getAt(f, path);
        var opts = optionsFor('dong', seenIds(list, path, true));
        PICK.dong = opts.map(function (id) { return { id: id, n: nameOf(id), s: plain(nameOf(id) + ' ' + id) }; });
        return '<div class="nl-sec"><div class="nl-h">🧬 Dòng / giống · hiện tại: <b>' + esc(cur ? nameOf(cur) : '(trống)') + '</b>' + (cur ? ' <span class="nl-mu">' + esc(cur) + '</span>' : '') + '</div>' +
            pickerHtml('dong', 'qset', 'Đặt làm dòng của linh vật này', 'Tìm dòng / giống…') + '</div>';
    }
    function mapHtml(fields, saved, res) {
        var h = '<details class="nl-f" data-k="qmap"' + (openMap.qmap ? ' open' : '') + '><summary>⚙ Nhận diện trường (chỉ cần khi hiển thị sai)</summary><div class="nl-b">' +
            '<div class="nl-mu">Mỗi mục là một trường trong dữ liệu linh vật. Công cụ tự đoán theo tên; nếu đoán sai hãy chọn lại.</div>';
        ROLES.forEach(function (r) {
            var role = r[0], g = GUESS[role], auto = guessPath(role, fields);
            h += '<div class="nl-r"><span class="nl-k">' + r[1] + '</span><select data-q="map" data-role="' + role + '">' +
                '<option value=""' + (saved[role] === undefined ? ' selected' : '') + '>(tự nhận' + (auto ? ': ' + esc(auto.join('.')) : ': không thấy') + ')</option>' +
                '<option value="-"' + (saved[role] === '-' ? ' selected' : '') + '>(không dùng)</option>';
            fields.forEach(function (fd) {
                if (g.types.indexOf(fd.t) < 0) return;
                var v = JSON.stringify(fd.path);
                h += '<option value="' + esc(v) + '"' + (Array.isArray(saved[role]) && JSON.stringify(saved[role]) === v ? ' selected' : '') + '>' + esc(fd.path.join('.')) + ' (' + fd.t + ')</option>';
            });
            h += '</select></div>';
        });
        h += '<div class="nl-r"><span class="nl-k">Bậc lưu từ</span><select data-q="map" data-role="base">' +
            '<option value=""' + (saved.base === undefined ? ' selected' : '') + '>(tự nhận)</option>' +
            '<option value="1"' + (saved.base === 1 ? ' selected' : '') + '>1 (Phàm = 1 … Thánh = 6)</option>' +
            '<option value="0"' + (saved.base === 0 ? ' selected' : '') + '>0 (Phàm = 0 … Thánh = 5)</option></select></div>';
        return h + '</div></details>';
    }
    function quickHtml(list) {
        if (!list || !list.length) return '';
        CAT = buildCatalog();
        if (!(UIS.q >= 0 && UIS.q < list.length)) UIS.q = 0;
        var f = list[UIS.q], fields = scanFields(list), saved = loadMap(), res = resolveMap(fields, saved);
        var bp = res.huyet, bmc = bp ? bloodCtx(list, bp) : null;
        var h = '<div class="nl-c"><h3>✨ Chỉnh nhanh linh vật</h3>' +
            '<div class="nl-mu">Chọn một con rồi bấm để đổi huyết mạch, thêm / bớt chiêu và đặc tính, đổi dòng. Mọi thay đổi ghi thẳng vào game (đã tự sao lưu).</div>' +
            '<div class="nl-r"><select data-q="fam">' + list.map(function (x, i) {
                var ti = bp && bmc ? tierOf(getAt(x, bp), bmc.bm) : -1;
                return '<option value="' + i + '"' + (i === UIS.q ? ' selected' : '') + '>#' + i + ' · ' + esc(famLabel(x)) + (ti >= 0 ? ' · ' + TIERS[ti].n : '') + '</option>';
            }).join('') + '</select></div>';
        h += huyetHtml(list, f, res.huyet);
        h += collHtml(list, f, res.chieu, 'chieu', '⚔️ Chiêu');
        h += collHtml(list, f, res.dac, 'dac', '🌟 Đặc tính');
        h += collHtml(list, f, res.dong, 'dong', '🧬 Dòng');
        h += mapHtml(fields, saved, res);
        return h + '</div>';
    }

    /* ---- thao tác ---- */
    function quickClick(act, b) {
        var list = famList() || [], qi = UIS.q, f = list[qi], role = b.dataset.role;
        if (!f) { notify('⚠️ Chưa chọn linh vật'); return; }
        var res = resolveMap(scanFields(list), loadMap()), base = ['nhanVat', 'familiars', qi];
        function sel() { var s = root.querySelector('#nl-qs-' + role), inp = root.querySelector('.nl-qflt[data-role="' + role + '"]'); return (s && s.value) || (inp ? inp.value.trim() : ''); }

        if (act === 'qtier' || act === 'qtierall') {
            var bp = res.huyet; if (!bp) { notify('⚠️ Chưa nhận ra trường huyết mạch'); return; }
            var ctx = bloodCtx(list, bp), ti;
            if (act === 'qtier') {
                ti = Number(b.dataset.v);
                setPath(base.concat(bp), tierValue(ti, getAt(f, bp), ctx.bm, ctx.vals));
                notify('🩸 #' + qi + ' → ' + TIERS[ti].n);
            } else {
                ti = tierOf(getAt(f, bp), ctx.bm); if (ti < 0) return;
                setFam(list.map(function (x) { return setIn(x, bp, tierValue(ti, getAt(x, bp), ctx.bm, ctx.vals), 0); }));
                notify('🩸 Đã đặt ' + TIERS[ti].n + ' cho ' + list.length + ' linh vật');
            }
            render(); return;
        }
        var path = res[role]; if (!path) { notify('⚠️ Chưa nhận ra trường'); return; }
        var cur = getAt(f, path);
        if (act === 'qrem') {
            var k = b.dataset.e, nv;
            if (Array.isArray(cur)) { nv = cur.slice(); nv.splice(Number(k), 1); }
            else { nv = Object.assign({}, cur); delete nv[k]; }
            setPath(base.concat(path), nv); notify('✕ Đã bỏ'); render(); return;
        }
        var id = sel();
        if (!id) { notify('⚠️ Chọn một dòng trong danh sách hoặc gõ id'); return; }
        if (act === 'qset') {
            setPath(base.concat(path), id); notify('🧬 #' + qi + ' → ' + nameOf(id)); render(); return;
        }
        if (act === 'qadd') {
            var out;
            if (Array.isArray(cur)) {
                if (cur.some(function (x) { return idOfEntry(x) === id; })) { notify('ℹ️ Đã có sẵn'); return; }
                var tmpl = cur.length ? cur[cur.length - 1] : null;
                if (tmpl === null) list.some(function (x) { var a = getAt(x, path); if (Array.isArray(a) && a.length) { tmpl = a[a.length - 1]; return true; } return false; });
                if (isObj(tmpl)) { var c2 = clone(tmpl); c2[idKeyOf(c2)] = id; out = cur.concat([c2]); }
                else out = cur.concat([id]);
            } else if (isObj(cur)) {
                if (id in cur) { notify('ℹ️ Đã có sẵn'); return; }
                var k0 = Object.keys(cur)[0], v0 = k0 === undefined ? 1 : cur[k0];
                out = Object.assign({}, cur); out[id] = typeof v0 === 'number' ? 1 : clone(v0);
            } else out = [id];
            setPath(base.concat(path), out);
            notify('✅ Đã thêm ' + nameOf(id)); render();
        }
    }
    root.addEventListener('change', function (e) {
        var el = e.target, q = el.dataset && el.dataset.q;
        if (!q) return;
        if (q === 'fam') { UIS.q = Number(el.value) || 0; render(); return; }
        if (q === 'map') {
            var m = loadMap(), role = el.dataset.role;
            if (role === 'base') { if (el.value === '') delete m.base; else m.base = Number(el.value); }
            else if (el.value === '') delete m[role];
            else if (el.value === '-') m[role] = '-';
            else { try { m[role] = JSON.parse(el.value); } catch (x) {} }
            saveMap(m); notify('⚙ Đã lưu cách nhận diện'); render();
        }
    });
    root.addEventListener('input', function (e) {
        var el = e.target;
        if (!el.classList || !el.classList.contains('nl-qflt')) return;
        var role = el.dataset.role; UIS.pf[role] = el.value;
        var s = root.querySelector('#nl-qs-' + role); if (s) s.innerHTML = pickOptions(role);
    });
    root.addEventListener('dblclick', function (e) {
        var o = e.target;
        if (o && o.tagName === 'OPTION' && o.parentNode.classList && o.parentNode.classList.contains('nl-qsel')) {
            var s = o.parentNode; s.value = o.value;
            try { quickClick('qadd', s); } catch (err) { notify('⚠️ Lỗi: ' + (err && err.message || err)); }
        }
    });

    function render() {
        var keepTop = root.scrollTop;
        var r = run();
        if (!r || !r.nhanVat) {
            root.innerHTML = '<div class="nl-c">⏳ Chưa vào ván / game chưa tải xong. Vào ván rồi bấm tab này lại.</div>';
            return;
        }
        var list = famList();
        var h = '';

        /* A. đầu trang */
        h += '<div class="nl-c"><h3>🐾 Ngự Linh · ' + (list ? list.length : 0) + ' linh vật</h3>' +
            '<div class="nl-mu">Mọi trường đọc trực tiếp từ <b>run.nhanVat.familiars</b> nên hiện đúng cấu trúc save của bạn. Mỗi lần sửa ghi thẳng vào game; lần sửa đầu tiên trong phiên tự sao lưu danh sách linh vật.</div>' +
            '<div class="nl-bs">' +
            '<button class="nl-btn" data-act="refresh">↻ Làm mới</button>' +
            '<button class="nl-btn" data-act="backup">💾 Sao lưu</button>' +
            '<button class="nl-btn" data-act="restore">♻️ Khôi phục</button>' +
            '<button class="nl-btn" data-act="copyall">📋 Sao chép JSON</button>' +
            '</div></div>';

        /* A2. chỉnh nhanh */
        h += quickHtml(list);

        /* B. sửa hàng loạt */
        if (list && list.length) {
            var fields = famFields(list);
            h += '<div class="nl-c"><h3>⚙️ Sửa hàng loạt tất cả linh vật</h3>' +
                '<div class="nl-r"><select id="nl-bf">' + fields.map(function (f) {
                    var key = JSON.stringify(f.path);
                    return '<option value="' + esc(key) + '" data-t="' + f.t + '"' + (UIS.bulk === key ? ' selected' : '') + '>' + esc(f.path.join('.')) + ' (' + f.t + ', ' + f.n + ' con)</option>';
                }).join('') + '</select></div>' +
                '<div class="nl-r"><input id="nl-bv" type="text" placeholder="Giá trị mới (số / chữ / true / false)" value="5"></div>' +
                '<div class="nl-r"><label style="font-size:12px"><input type="checkbox" id="nl-bc" style="flex:0 0 auto;width:auto"> Tạo trường cho cả con chưa có</label></div>' +
                '<div class="nl-bs"><button class="nl-btn p" data-act="bulk">Áp dụng cho tất cả</button></div></div>';
        }

        /* C. thêm vật phẩm */
        var gi = nlItems();
        h += '<div class="nl-c"><h3>🥚 Thêm trứng, nguyên liệu, công pháp ngự linh</h3>' +
            '<div class="nl-r"><select id="nl-ig">' + Object.keys(GROUP_NAME).map(function (k) { return '<option value="' + k + '">' + GROUP_NAME[k] + ' (' + gi[k].length + ')</option>'; }).join('') + '</select></div>' +
            '<div class="nl-r"><select id="nl-it">' + Object.keys(GROUP_NAME).map(function (k) {
                return gi[k].length ? '<optgroup label="' + esc(GROUP_NAME[k]) + '">' + gi[k].map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + '</option>'; }).join('') + '</optgroup>' : '';
            }).join('') + '</select></div>' +
            '<div class="nl-r"><span class="nl-k">Số lượng</span><input id="nl-iq" type="number" min="1" value="5"></div>' +
            '<div class="nl-bs"><button class="nl-btn p" data-act="additem">+ Thêm món đã chọn</button><button class="nl-btn" data-act="addgroup">+ Thêm cả nhóm</button></div></div>';

        /* D. từng linh vật */
        h += '<div class="nl-c"><h3>📋 Từng linh vật</h3>';
        if (!list || !list.length) {
            h += '<div class="nl-mu">Chưa có linh vật nào trong save. Hãy bắt/ấp ít nhất một con rồi bấm Làm mới, sau đó có thể nhân bản.</div>';
        } else {
            list.forEach(function (f, i) {
                var key = 'f' + i;
                h += '<details class="nl-f" data-k="' + key + '"' + (openMap[key] ? ' open' : '') + '><summary><b>#' + i + ' · ' + esc(famLabel(f)) + '</b><br><span class="nl-mu">' + esc(famBrief(f)) + '</span></summary><div class="nl-b">';
                h += isObj(f) ? rows(f, ['nhanVat', 'familiars', i], 0) : rowHtml(String(i), ['nhanVat', 'familiars', i], f);
                h += '<div class="nl-bs">' +
                    '<button class="nl-btn" data-act="dup" data-i="' + i + '">⧉ Nhân bản</button>' +
                    '<button class="nl-btn" data-act="copyone" data-i="' + i + '">📋 JSON</button>' +
                    '<button class="nl-btn d" data-act="del" data-i="' + i + '">🗑 Xóa</button></div>' +
                    '<div class="nl-r"><input type="text" id="nl-np-' + i + '" placeholder="Thêm trường: đường.dẫn (vd feedElements.kim)"><input type="text" id="nl-nv-' + i + '" placeholder="Giá trị (JSON / chữ)" style="flex:0 0 38%"></div>' +
                    '<div class="nl-bs"><button class="nl-btn" data-act="addf" data-i="' + i + '">+ Thêm / ghi trường</button></div>' +
                    '<details class="nl-f" data-k="j' + i + '"' + (openMap['j' + i] ? ' open' : '') + '><summary>🧾 Sửa thô JSON cả con này</summary><div class="nl-b"><textarea id="nl-ta-' + i + '">' + esc(JSON.stringify(f, null, 1)) + '</textarea>' +
                    '<div class="nl-bs"><button class="nl-btn p" data-act="applyjson" data-i="' + i + '">Áp dụng JSON</button></div></div></details>' +
                    '</div></details>';
            });
        }
        h += '</div>';

        /* E. trường khác */
        var rx = null;
        try { rx = UIS.gFilter ? new RegExp(UIS.gFilter, 'i') : null; } catch (e) { rx = null; }
        var gf = genericFields(UIS.gScope, rx);
        h += '<div class="nl-c"><h3>🔧 Trường khác (ô ngự linh, cờ, số…)</h3>' +
            '<div class="nl-mu">Dò mọi trường trong save để sửa những thứ không nằm trong danh sách linh vật (vd số ô ngự linh đã mở). Lọc bằng regex theo đường dẫn.</div>' +
            '<div class="nl-r"><select id="nl-gs"><option value="nhanVat"' + (UIS.gScope === 'nhanVat' ? ' selected' : '') + '>Trong nhân vật</option><option value="run"' + (UIS.gScope === 'run' ? ' selected' : '') + '>Toàn bộ ván (trừ dữ liệu nặng)</option></select></div>' +
            '<div class="nl-r"><input id="nl-gq" type="text" value="' + esc(UIS.gFilter) + '" placeholder="Lọc regex, vd ngu|slot"><button class="nl-btn" data-act="gfilter" style="flex:0 0 auto">Lọc</button></div>' +
            '<div class="nl-mu">' + gf.rows.length + ' / ' + gf.total + ' trường khớp' + (gf.rows.length > GEN_LIMIT ? ' (hiện ' + GEN_LIMIT + ' đầu, lọc kỹ hơn để thấy phần còn lại)' : '') + '</div>' +
            gf.rows.slice(0, GEN_LIMIT).map(function (o) { return rowHtml(o.path.slice(-2).join('.'), o.path, o.v).replace('class="nl-k" title="', 'class="nl-k" style="flex:0 0 46%" title="'); }).join('') +
            '</div>';

        /* F. cấu trúc */
        h += '<div class="nl-c"><h3>🔎 Cấu trúc nhân vật</h3><div class="nl-mu">' +
            Object.keys(r.nhanVat).map(function (k) {
                var v = r.nhanVat[k], t = typeOf(v);
                return esc(k) + ': ' + t + (t === 'array' ? '[' + v.length + ']' : t === 'object' ? '{' + Object.keys(v).length + '}' : '');
            }).join(' · ') + '</div></div>';

        root.innerHTML = h;
        root.scrollTop = keepTop;
    }

    /* ---- sự kiện ---- */
    function parseTyped(raw, t) {
        if (t === 'number') { var n = Number(raw); return (raw === '' || isNaN(n)) ? undefined : n; }
        if (t === 'boolean') return raw === 'true';
        if (t === 'string') return raw;
        try { return JSON.parse(raw); } catch (e) { return undefined; }
    }
    root.addEventListener('toggle', function (e) {
        var d = e.target;
        if (d && d.dataset && d.dataset.k) openMap[d.dataset.k] = d.open;
    }, true);
    root.addEventListener('change', function (e) {
        var el = e.target;
        if (!el.dataset || !el.dataset.p) return;
        var path = JSON.parse(el.dataset.p), val = parseTyped(el.value, el.dataset.t);
        if (val === undefined) { notify('⚠️ Giá trị không hợp lệ, giữ nguyên'); render(); return; }
        if (setPath(path, val)) notify('✅ Đã ghi ' + path.slice(-2).join('.') + ' = ' + (typeof val === 'object' ? JSON.stringify(val) : val));
        render();
    });
    root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) return;
        var act = b.dataset.act, i = b.dataset.i !== undefined ? Number(b.dataset.i) : -1, list = famList() || [];
        try {
            if (act === 'refresh') { render(); notify('↻ Đã làm mới'); }
            else if (act === 'backup') {
                try { localStorage.setItem(BK, JSON.stringify({ t: Date.now(), familiars: list })); backedUp = true; notify('💾 Đã sao lưu ' + list.length + ' linh vật'); } catch (x) { notify('⚠️ Không lưu được bản sao lưu'); }
            }
            else if (act === 'restore') {
                var bk = null; try { bk = JSON.parse(localStorage.getItem(BK) || 'null'); } catch (x) {}
                if (!bk || !Array.isArray(bk.familiars)) { notify('⚠️ Chưa có bản sao lưu'); return; }
                if (!confirm('Khôi phục ' + bk.familiars.length + ' linh vật từ bản sao lưu lúc ' + new Date(bk.t).toLocaleString() + '?')) return;
                setFam(bk.familiars); notify('♻️ Đã khôi phục'); render();
            }
            else if (act === 'copyall') { copyText(JSON.stringify(list, null, 1)); notify('📋 Đã sao chép JSON ngự linh'); }
            else if (act === 'copyone') { copyText(JSON.stringify(list[i], null, 1)); notify('📋 Đã sao chép JSON con #' + i); }
            else if (act === 'dup') { var l2 = list.slice(); l2.splice(i + 1, 0, clone(list[i])); setFam(l2); notify('⧉ Đã nhân bản #' + i); render(); }
            else if (act === 'del') {
                if (!confirm('Xóa linh vật #' + i + ' (' + famLabel(list[i]) + ')?')) return;
                var l3 = list.slice(); l3.splice(i, 1); setFam(l3); notify('🗑 Đã xóa'); render();
            }
            else if (act === 'delf') {
                var p = JSON.parse(b.dataset.p), r0 = run(); ensureBackup(); putRun(delIn(r0, p, 0)); notify('✕ Đã xóa trường ' + p.slice(-2).join('.')); render();
            }
            else if (act === 'addf') {
                var ps = root.querySelector('#nl-np-' + i).value.trim(), vs = root.querySelector('#nl-nv-' + i).value;
                if (!ps) { notify('⚠️ Nhập đường dẫn trường'); return; }
                var path2 = ['nhanVat', 'familiars', i].concat(ps.split('.').filter(Boolean));
                setPath(path2, parseLoose(vs)); notify('✅ Đã ghi ' + ps); render();
            }
            else if (act === 'applyjson') {
                var obj; try { obj = JSON.parse(root.querySelector('#nl-ta-' + i).value); } catch (x) { notify('⚠️ JSON sai cú pháp: ' + x.message); return; }
                if (typeOf(obj) !== typeOf(list[i])) { notify('⚠️ Kiểu dữ liệu khác bản gốc, không áp dụng'); return; }
                setPath(['nhanVat', 'familiars', i], obj); notify('✅ Đã áp dụng JSON cho #' + i); render();
            }
            else if (act === 'bulk') {
                var sel = root.querySelector('#nl-bf'), path3 = JSON.parse(sel.value), t = sel.selectedOptions[0].dataset.t;
                UIS.bulk = sel.value;
                var raw = root.querySelector('#nl-bv').value.trim(), v2 = parseTyped(raw, t), mk = root.querySelector('#nl-bc').checked;
                if (v2 === undefined) { notify('⚠️ Giá trị không hợp lệ cho kiểu ' + t); return; }
                var n = 0, l4 = list.map(function (f, idx) {
                    if (getAt(f, path3) !== undefined || mk) { n++; return setIn(f, path3, v2, 0); }
                    return f;
                });
                setFam(l4); notify('✅ Đã đặt ' + path3.join('.') + ' = ' + v2 + ' cho ' + n + ' con'); render();
            }
            else if (act === 'additem') {
                var id = root.querySelector('#nl-it').value, q = Math.max(1, parseInt(root.querySelector('#nl-iq').value, 10) || 1);
                if (!id) return; addItems([id], q); notify('✅ Đã thêm ' + q + ' × ' + itemName(id)); render();
            }
            else if (act === 'addgroup') {
                var gk = root.querySelector('#nl-ig').value, q2 = Math.max(1, parseInt(root.querySelector('#nl-iq').value, 10) || 1);
                var ids = nlItems()[gk].map(function (x) { return x[0]; });
                if (!ids.length) { notify('⚠️ Nhóm trống'); return; }
                addItems(ids, q2); notify('✅ Đã thêm ' + q2 + ' × ' + ids.length + ' món'); render();
            }
            else if (/^q(tier|tierall|rem|add|set)$/.test(act)) { quickClick(act, b); }
            else if (act === 'gfilter') {
                UIS.gFilter = root.querySelector('#nl-gq').value; UIS.gScope = root.querySelector('#nl-gs').value; render();
            }
        } catch (err) { notify('⚠️ Lỗi: ' + (err && err.message || err)); }
    });
    root.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.id === 'nl-gq') { UIS.gFilter = e.target.value; UIS.gScope = root.querySelector('#nl-gs').value; render(); }
    });

    return { render: render };
    })(UI);

    /* ═══════════════ KHỞI ĐỘNG ═══════════════ */
    gWin.__vkxMerged = UI;

    /* Ngự Linh: dựng lại danh sách mỗi khi mở tab / mở cửa sổ */
    function nlShow() { try { if (UI.isOpen() && UI._section === 'nl') NguLinh.render(); } catch (e) {} }
    UI.onSection(function(name, open) { if (open && name === 'nl') nlShow(); });
    UI.onOpenChange(function(open) { if (open) nlShow(); });
    UI.nlBody.innerHTML = '<div class="nl-c">⏳ Đang chờ game tải xong…</div>';

    /* Tu Chỉnh: đợi game dựng xong store rồi mới hiện nút & ô nhập */
    UI.modBody.innerHTML = '<div class="vk-card">⏳ Đang chờ game tải xong…</div>';
    var checkGameLoaded = setInterval(function() {
        try {
            if (gWin.game && gWin.game.store) {
                clearInterval(checkGameLoaded);
                Mod.init();
                nlShow();
            }
        } catch (e) {}
    }, 500);
/* Kiểm tra bản mới */
(function () {
    var URL = 'https://raw.githubusercontent.com/Librae18/Van_kiep_tu_tien/main/vankiep.user.js';
    function cmp(a, b) {
        a = a.split('.'); b = b.split('.');
        for (var i = 0; i < 3; i++) {
            var d = (parseInt(a[i], 10) || 0) - (parseInt(b[i], 10) || 0);
            if (d) return d;
        }
        return 0;
    }
    fetch(URL + '?t=' + Date.now())
        .then(function (r) { return r.text(); })
        .then(function (t) {
            var m = t.match(/@version\s+([\d.]+)/);
            if (m && cmp(m[1], TOOL_VER) > 0) {
                UI.notify('🔔 Có bản mới ' + m[1] + '! Vào Tampermonkey kiểm tra cập nhật.');
            }
        })
        .catch(function () {});
})();})();
