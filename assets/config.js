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
    scriptUrl: "https://rybbit.dev.altcraft.com/api/script.js",
    siteId: "REPLACE_RYBBIT_SITE_ID"
  },
  openpanel: {
    enabled: true,
    scriptUrl: "https://openpanel.dev.altcraft.com/api/op.js",
    clientId: "REPLACE_OPENPANEL_CLIENT_ID"
  }
};
