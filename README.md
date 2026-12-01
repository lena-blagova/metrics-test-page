# metrics-test-page

Публичная статическая страница для теста self-hosted систем продуктовой аналитики:
**Rybbit** и **OpenPanel**. Одна страница, одни и те же события - шлём в оба инструмента
и сравниваем цифры.

Контекст: задача ADM-547 (развернуть Rybbit и OpenPanel, проверить на тестовой странице).

## Что на странице

| URL | Что даёт |
|---|---|
| `index.html` | Просмотр главной, кнопки, копирование промокода |
| `features.html` | Второй URL - проверка, что просмотры считаются по адресу |
| `form.html` | Старт формы и отправка |
| `thanks.html` | Финальная страница воронки |

## События

| Событие | Когда | Свойства |
|---|---|---|
| просмотр страницы | автоматически (оба трекера) | url, path, title |
| `cta_click` | клик по кнопке-переходу | `cta`, `element_id`, `label` |
| `btn_click` | клик по обычной кнопке | `button`, `element_id`, `label` |
| `promo_copy` | копирование промокода | `button`, `label` |
| `form_start` | первое поле в фокусе/вводе | `form` |
| `lead_submit` | отправка формы | `form`, `plan`, `has_comment` |
| `nav_click` | переход по меню | `target` |

Воронка: просмотр `index.html` → `cta_click` → `lead_submit` (плюс просмотр `thanks.html`).

Все события дополнительно несут `page_path`, `page_url`, `page_title` - чтобы проверять,
что трекеры корректно пишут адреса страниц, а не только домен.

## Настройка

Единственный файл для правки - `assets/config.js` (значения уже прописаны):

```js
window.ANALYTICS_CONFIG = {
  rybbit: {
    scriptUrl: "https://rybbit.dev.altcraft.com/api/script.js?siteId=9a88c083dabd",
    siteId: "9a88c083dabd"
  },
  openpanel: {
    scriptUrl: "https://openpanel.dev.altcraft.com/op1.js",
    apiUrl: "https://openpanel.dev.altcraft.com/api",
    clientId: "be5cbb1d-b3f0-4069-b35f-df7d48b959bb"
  }
};
```

* **Rybbit** отдаёт свой сайт по `siteId` из query-параметра скрипта.
* **OpenPanel** инициализируется через `window.op('init', {apiUrl, clientId, ...})`,
  сам `op1.js` берётся с нашего же инстанса - публичный CDN `openpanel.dev` не используется.
* Оба трекера грузятся с `defer`; события, отправленные до загрузки SDK, попадают в очередь
  и уходят после инициализации.

## Публикация на GitHub Pages

Репозиторий: `github.com/lena-blagova/metrics-test-page`, ветка `main`, корень репозитория = корень сайта.

Публичный адрес: **https://lena-blagova.github.io/metrics-test-page/**

## Локальная проверка

```bash
python -m http.server 8080
# открыть http://localhost:8080
```

На `localhost` трекеры обычно отбрасывают события (домен не в списке разрешённых),
поэтому проверять нужно на публичном адресе.

## Приватность

Форма ничего не отправляет: перехват `submit`, `preventDefault`, данные не покидают браузер.
Страница не содержит внутренней информации - только обезличенный тестовый контент.
