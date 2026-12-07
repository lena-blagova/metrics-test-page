/* ==========================================================================
   Отправка событий в оба трекера одной строкой.
   Имена событий и набор свойств намеренно одинаковые: так проще сравнивать
   инструменты между собой на одних и тех же данных.
   ========================================================================== */
(function () {
  var fired = [];

  function isSet(v) {
    return typeof v === "string" && v.length > 0 && v.indexOf("REPLACE_") !== 0;
  }

  function loadScript(src, attrs) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    }
    document.head.appendChild(s);
    return s;
  }

  function initRybbit(cfg) {
    if (!cfg.enabled) return false;
    if (!isSet(cfg.siteId)) {
      console.warn("[analytics] Rybbit: siteId не заполнен в assets/config.js - трекер не подключён");
      return false;
    }
    loadScript(cfg.scriptUrl, { "data-site-id": cfg.siteId, defer: "defer" });
    return true;
  }

  function initOpenPanel(cfg) {
    if (!cfg.enabled) return false;
    if (!isSet(cfg.clientId)) {
      console.warn("[analytics] OpenPanel: clientId не заполнен в assets/config.js - трекер не подключён");
      return false;
    }
    // Очередь-заглушка из официального сниппета: события можно слать до загрузки SDK.
    window.op = window.op || function () {
      var n = [];
      return new Proxy(function () { arguments.length && n.push([].slice.call(arguments)); }, {
        get: function (t, r) { return r === "q" ? n : function () { n.push([r].concat([].slice.call(arguments))); }; },
        has: function (t, r) { return r === "q"; }
      });
    }();
    // init обязан быть первым вызовом в очереди - SDK берёт из него настройки.
    window.op("init", {
      apiUrl: cfg.apiUrl,
      clientId: cfg.clientId,
      trackScreenViews: true,
      trackOutgoingLinks: true,
      trackAttributes: true,
      // Session Replay: SDK сам подтягивает op1-replay.js рядом со своим скриптом
      // и шлёт записи в /api/track с типом replay.
      sessionReplay: {
        enabled: true,
        // На self-hosted инстансе op1-replay.js не выложен, поэтому модуль записи
        // лежит у нас в assets/ и подключается явно.
        scriptUrl: "https://lena-blagova.github.io/metrics-test-page/assets/op1-replay.js",
        // Не писать в запись содержимое полей формы.
        maskAllInputs: true
      }
    });
    loadScript(cfg.scriptUrl, { defer: "defer" });
    return true;
  }

  var cfg = window.ANALYTICS_CONFIG || {};
  var rybbitOn = initRybbit(cfg.rybbit || {});
  var openpanelOn = initOpenPanel(cfg.openpanel || {});

  // Единая отправка события в оба инструмента.
  // name - snake_case, одинаковый в обоих дашбордах; props - плоский объект.
  function track(name, props) {
    var p = props || {};
    p.page_path = window.location.pathname;
    p.page_url = window.location.href;
    p.page_title = document.title;

    try {
      if (rybbitOn && window.rybbit && typeof window.rybbit.event === "function") {
        window.rybbit.event(name, p);
      }
    } catch (e) { console.warn("[analytics] Rybbit error:", e); }

    try {
      if (openpanelOn && typeof window.op === "function") {
        window.op("track", name, p);
      }
    } catch (e) { console.warn("[analytics] OpenPanel error:", e); }

    fired.push({ name: name, props: p, at: new Date().toISOString() });
    renderDebug();
  }

  // Видимый лог событий - чтобы глазами проверять, что уходит со страницы,
  // не открывая дашборды. Скрывается кнопкой.
  function renderDebug() {
    var box = document.getElementById("event-log");
    if (!box) return;
    box.textContent = fired.length
      ? fired.slice(-12).map(function (e) {
          return e.at.slice(11, 19) + "  " + e.name + "  " + JSON.stringify(e.props);
        }).join("\n")
      : "пока пусто";
  }

  window.trackEvent = track;
  window.addEventListener("load", renderDebug);
})();
