// tvdeck / tvdeck Home Bundle · Main/QAM Panel Blur 页面内钩子注入器（零轮询版）
//
// 用法：Steam 游戏模式运行后执行一次 `node panel-blur-hook.mjs`（本机或 mygos 均可，连 127.0.0.1:8080）。
//       只读状态不重装：`node panel-blur-hook.mjs --status`
//
// 设计：全程事件驱动 —— 没有 setInterval、没有 fetch 轮询。
//   SP 窗口（Steam 大屏模式）：
//     · 菜单开合 —— 包装 MenuStore 实例的 OpenSideMenu / CloseSideMenus
//                   （Steam 只有这两个方法会写 m_eOpenSideMenu；该属性是不可重定义的 accessor，挂不了 setter）
//     · 开关档位 —— MutationObserver 监听 head 里 <style class="css-loader-style"> 的增删，
//                   变化时读 :root 上的 --tvdeck-panel-blur 标记变量（1 = Yes，0 = No，读不到 = 不干预）
//     两者都经 BroadcastChannel('tvdeck_panel_blur_v2') 通知 SharedJSContext。
//   SharedJSContext：
//     · 收到通知才 align()，仅在目标状态变化或与已知合成器状态不一致时发 Gamescope.SetBlurParams#1
//     · 包装 t.SendMsg 拦截原生请求
//
// 语义（不得擅改）：
//   Yes = Main 或 QAM 任一打开（GetOpenSideMenu() !== 0）就确保全局 gamescope blur 为开
//         （{mode:1, radius:32}，QAM 打开时也主动补，因为原生 QAM 不开）；两者全关恢复 {mode:0}。
//   No  = 立即 {mode:0, fade_duration_ms:0}，并把原生 mode:1 改写为关闭（防 Main 重开时又打开）。
//   读不到标记变量（主题未激活 / CSS Loader 尚未重载）时不干预，走 Steam 原生行为。
//
// 依赖主题里的标记 CSS：Main/QAM Panel Blur 的 Yes/No 档分别注入
// css/options/panel-blur-on.css（:root{--tvdeck-panel-blur:1}）与 panel-blur-off.css（:root{--tvdeck-panel-blur:0}）。
//
// Steam 重启后需重跑一次注入器（钩子只活在页面内存里）。

const CDP = 'http://127.0.0.1:8080/json/list';
const STATUS_ONLY = process.argv.includes('--status');
const CHANNEL = 'tvdeck_panel_blur_v2';

const list = await (await fetch(CDP)).json();
const sp = list.find(x => x.title && x.title.includes('大屏幕'));
const sjc = list.find(x => x.title && x.title.startsWith('SharedJSContext'));
if (!sp || !sjc) {
  console.error('缺少目标窗口', { sp: !!sp, sjc: !!sjc, titles: list.map(x => x.title) });
  process.exit(1);
}

async function ev(target, expression, timeoutMs = 15000) {
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  try {
    return await new Promise(res => {
      const to = setTimeout(() => res({ timeout: true }), timeoutMs);
      ws.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.id === 1) { clearTimeout(to); res(m.result?.result?.value ?? m.error ?? m.result); }
      };
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { awaitPromise: true, returnByValue: true, expression },
      }));
    });
  } finally { try { ws.close(); } catch {} }
}

// ---- SP 侧：只读菜单状态 + 读标记变量，事件驱动广播（无定时器） ----
// 严禁在 SP import(library.js)：SP 的 <script> 不含 library.js，动态 import 会重跑入口包
// createRoot 抛 React error #299。RPC 只在 SJC 做。
const SP_HOOK = `(function () {
  const prev = window.__tvdPanelBlurSP2;
  if (prev) {
    try { if (prev.obs) prev.obs.disconnect(); } catch (e) {}
    try { if (prev.bc) prev.bc.close(); } catch (e) {}
  }
  const el = document.getElementById('MainNavMenu-Rest');
  if (!el) return { err: 'MainNavMenu-Rest not found' };
  const fk = Object.getOwnPropertyNames(el).find(k => k.startsWith('__reactFiber$'));
  if (!fk) return { err: 'reactFiber key not found' };
  let f = el[fk], inst = null;
  for (let i = 0; f && i < 200; i++, f = f.return) {
    const v = f.memoizedProps && f.memoizedProps.value;
    if (v && v.MenuStore && typeof v.MenuStore.GetOpenSideMenu === 'function') { inst = v; break; }
  }
  if (!inst) return { err: 'MenuStore not found on fiber chain' };
  const ms = inst.MenuStore;

  const bc = new BroadcastChannel(${JSON.stringify(CHANNEL)});
  const st = { openMenu: 0, toggle: null, raw: '', hooked: false, hookErr: null, bc: bc, obs: null };

  function send(m) { try { bc.postMessage(m); } catch (e) {} }

  function readRaw() {
    try { return (getComputedStyle(document.documentElement).getPropertyValue('--tvdeck-panel-blur') || '').trim(); }
    catch (e) { return ''; }
  }
  function pushToggle(force) {
    const raw = readRaw();
    const t = raw === '1' ? 'Yes' : (raw === '0' ? 'No' : null);
    if (force || t !== st.toggle || raw !== st.raw) { st.raw = raw; st.toggle = t; send({ toggle: t }); }
  }
  function pushMenu(force) {
    let o = 0;
    try { o = ms.GetOpenSideMenu() | 0; } catch (e) {}
    if (force || o !== st.openMenu) { st.openMenu = o; send({ openMenu: o }); }
  }

  // 菜单状态：包装实例方法。Steam 只有 OpenSideMenu / CloseSideMenus 会写 m_eOpenSideMenu
  // （该属性是不可重定义的 accessor，挂不了 setter），包这两个方法即可全覆盖。
  // 通知函数挂在实例上，重复注入时只换函数、不重复包装。
  if (!ms.__tvdPanelBlurHooked) {
    try {
      for (const name of ['OpenSideMenu', 'CloseSideMenus']) {
        const orig = ms[name];
        if (typeof orig !== 'function') continue;
        ms[name] = function (...a) {
          const r = orig.apply(this, a);
          const fn = ms.__tvdPanelBlurNotify;
          if (fn) { try { fn(); } catch (e) {} }
          return r;
        };
      }
      ms.__tvdPanelBlurHooked = true;
    } catch (e) { st.hookErr = String(e); }
  }
  ms.__tvdPanelBlurNotify = () => pushMenu(false);
  st.hooked = !!ms.__tvdPanelBlurHooked;

  // 开关档位：CSS Loader 注入/移除 <style class="css-loader-style"> 时重读标记变量
  const isLoaderStyle = n => n && n.nodeType === 1 && n.classList && n.classList.contains('css-loader-style');
  const obs = new MutationObserver(muts => {
    for (const m of muts) {
      for (const n of m.addedNodes) if (isLoaderStyle(n)) { pushToggle(false); return; }
      for (const n of m.removedNodes) if (isLoaderStyle(n)) { pushToggle(false); return; }
    }
  });
  obs.observe(document.head, { childList: true, subtree: true });
  st.obs = obs;

  pushToggle(true);
  pushMenu(true);
  window.__tvdPanelBlurSP2 = st;
  return { ok: true, openMenu: st.openMenu, toggle: st.toggle, raw: st.raw, hooked: st.hooked, hookErr: st.hookErr };
})()`;

// ---- SJC 侧：transport RPC + 拦截原生 SetBlurParams + 按事件对齐（无定时器、无 fetch） ----
const SJC_HOOK = `(async function () {
  if (window.__tvdPanelBlurV2) return { already: true, state: window.__tvdPanelBlurV2.state() };

  const src = Array.from(document.scripts).map(s => s.src).find(u => u && u.includes('library.js'));
  if (!src) return { err: 'library.js not found' };
  const lib = await import(src);
  const base = src.slice(0, src.lastIndexOf('/') + 1);

  // wrapMsg = initProtoBufMsgForServiceMethod；contenthash 失效时回退到实际已加载的 chunk URL
  async function loadWrap() {
    const cands = [];
    try {
      const loaded = performance.getEntriesByType('resource')
        .map(e => e && e.name).filter(n => n && n.includes('chunk~3126832f23'));
      for (const n of loaded) cands.push(n);
    } catch (e) {}
    cands.push(base + 'chunk~3126832f23.js?contenthash=CIgNiYuq');
    for (const u of cands) {
      try { const m = await import(u); if (m && typeof m.ar === 'function') return m.ar; } catch (e) {}
    }
    return null;
  }
  const wrapMsg = await loadWrap();
  if (typeof wrapMsg !== 'function') return { err: 'wrapMsg chunk missing' };

  const t = lib.et().GetDefaultTransport();
  if (!t || typeof t.SendMsg !== 'function') return { err: 'transport missing' };

  // 绕开旧钩子的包装：优先取已保存的原生方法
  let native = t.__tvdIgOrigSendMsg || t.__tvdPanelBlurOrigSendMsg;
  if (typeof native !== 'function') native = t.SendMsg;
  t.__tvdPanelBlurOrigSendMsg = native;
  const orig = native.bind(t);

  class FakeMsg {
    constructor(o) { this.obj = o || {}; }
    static fromObject(o) { return new FakeMsg(o); }
    static deserializeBinaryFromReader() {}
    serializeBinary() {
      const o = this.obj || {}; const b = [];
      const vi = v => { v = v >>> 0; while (v > 127) { b.push((v & 127) | 128); v >>>= 7; } b.push(v); };
      if (o.mode !== undefined) { b.push(8); vi(o.mode); }
      if (o.radius !== undefined) { b.push(16); vi(o.radius); }
      if (o.fade_duration_ms !== undefined) { b.push(24); vi(o.fade_duration_ms); }
      return new Uint8Array(b);
    }
  }
  const sendParams = o => orig('Gamescope.SetBlurParams#1', wrapMsg(FakeMsg, o), FakeMsg,
    { ePrivilege: 1, eClientExecutionSite: 1 });

  let toggle = null;        // 'Yes' | 'No' | null（null = 读不到标记，不干预）
  let openMenu = 0;         // 0 无 / 1 Main / 2 QuickAccess
  let linked = false;       // 是否收到过 SP 的通知
  let knownMode = null;     // 合成器最近一次被请求的 mode（原生或本钩子）
  let sentToggle = null;
  let rpcCount = 0;
  let nativeCount = 0;

  function target() {
    if (toggle === null || !linked) return null;
    if (toggle === 'No') return { mode: 0, fade_duration_ms: 0 };
    if (openMenu !== 0) return { mode: 1, radius: 32, fade_duration_ms: 150 };
    return { mode: 0, fade_duration_ms: 0 };
  }

  // 仅在开关变化 / 已知合成器状态与目标不一致 / 强制时才发 RPC
  function align(force) {
    const want = target();
    if (!want) { sentToggle = null; return; }
    if (!force && toggle === sentToggle && knownMode === want.mode) return;
    sentToggle = toggle;
    knownMode = want.mode;
    rpcCount++;
    try { sendParams(want); } catch (e) {}
  }

  // 拦截原生 Gamescope.SetBlurParams#1
  t.SendMsg = function (name, msg, respClass, opts) {
    if (name !== 'Gamescope.SetBlurParams#1') return orig(name, msg, respClass, opts);
    nativeCount++;
    let obj = null;
    try { obj = msg.Body().toObject(); } catch (e) {}
    const nm = obj && (obj.mode === 1 || obj.mode === '1') ? 1
      : (obj && (obj.mode === 0 || obj.mode === '0') ? 0 : null);

    if (toggle === 'No' && linked) {
      // No = 无 blur：原生任何请求都改写为立即关（关闭必须带 fade_duration_ms: 0）
      knownMode = 0;
      rpcCount++;
      return sendParams({ mode: 0, fade_duration_ms: 0 });
    }

    if (nm !== null) knownMode = nm;
    const r = orig(name, msg, respClass, opts);
    const want = target();
    if (want && nm !== null && nm !== want.mode) align(false);
    return r;
  };

  const bc = new BroadcastChannel(${JSON.stringify(CHANNEL)});
  bc.onmessage = e => {
    const d = (e && e.data) || {};
    linked = true;
    let changed = false;
    if (typeof d.openMenu === 'number') {
      const o = d.openMenu | 0;
      if (o !== openMenu) { openMenu = o; changed = true; }
    }
    if ('toggle' in d && d.toggle !== toggle) { toggle = d.toggle; changed = true; }
    if (changed) align(false);
  };

  window.__tvdPanelBlurV2 = {
    state() { return { toggle, openMenu, linked, knownMode, sentToggle, rpcCount, nativeCount }; },
    forceAlign() { align(true); return this.state(); },
  };
  window.__tvdPanelBlurV2Ready = true;
  return { ok: true, state: window.__tvdPanelBlurV2.state() };
})()`;

const SP_STATUS = `(function () {
  const st = window.__tvdPanelBlurSP2;
  if (!st) return { installed: false };
  return { installed: true, openMenu: st.openMenu, toggle: st.toggle, raw: st.raw, hooked: st.hooked, hookErr: st.hookErr };
})()`;
const SJC_STATUS = `(function () {
  const h = window.__tvdPanelBlurV2;
  return {
    installed: !!h,
    state: h ? h.state() : null,
    legacyHookResident: !!window.__tvdPanelBlur,
  };
})()`;

if (STATUS_ONLY) {
  console.log('SP :', JSON.stringify(await ev(sp, SP_STATUS)));
  console.log('SJC:', JSON.stringify(await ev(sjc, SJC_STATUS)));
  process.exit(0);
}

console.log('SP  hook:', JSON.stringify(await ev(sp, SP_HOOK)));
console.log('SJC hook:', JSON.stringify(await ev(sjc, SJC_HOOK)));
console.log('SP  status:', JSON.stringify(await ev(sp, SP_STATUS)));
console.log('SJC status:', JSON.stringify(await ev(sjc, SJC_STATUS)));
process.exit(0);
