/* ==========================================================================
   Конфиг трекеров. Единственный файл, который нужно править при переносе.
   ID берутся в дашбордах:
     Rybbit    -> Settings / Site -> site-id (в сниппете data-site-id="...")
     OpenPanel -> Project -> Setup -> clientId
   Пока ID пустой - соответствующий трекер не грузится, в консоли предупреждение.
   ========================================================================== */
window.ANALYTICS_CONFIG = {
  rybbit: {
    enabled: true,
    // трекер rybbit читает siteId из query-параметра скрипта
    scriptUrl: "https://rybbit.dev.altcraft.com/api/script.js?siteId=9a88c083dabd",
    siteId: "9a88c083dabd"
  },
  openpanel: {
    enabled: true,
    // op1.js отдаёт сам self-hosted инстанс, публичный CDN openpanel.dev не нужен
    scriptUrl: "https://openpanel.dev.altcraft.com/op1.js",
    apiUrl: "https://openpanel.dev.altcraft.com/api",
    clientId: "be5cbb1d-b3f0-4069-b35f-df7d48b959bb"
  }
};
