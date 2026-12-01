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
| `button_click` | клик по обычной кнопке | `button`, `element_id`, `label` |
| `promo_copy` | копирование промокода | `button`, `label` |
| `form_start` | первое поле в фокусе/вводе | `form` |
| `form_submit` | отправка формы | `form`, `plan`, `has_comment` |
| `nav_click` | переход по меню | `target` |

Воронка: просмотр `index.html` → `cta_click` → `form_submit` (плюс просмотр `thanks.html`).

Все события дополнительно несут `page_path`, `page_url`, `page_title` - чтобы проверять,
что трекеры корректно пишут адреса страниц, а не только домен.

## Настройка

Единственный файл для правки - `assets/config.js`:

```js
window.ANALYTICS_CONFIG = {
  rybbit:    { enabled: true, scriptUrl: "https://rybbit.dev.altcraft.com/api/script.js",  siteId: "<site-id>" },
  openpanel: { enabled: true, scriptUrl: "https://openpanel.dev.altcraft.com/api/op.js",  clientId: "<clientId>" }
};
```

* **Rybbit site-id**: дашборд → Settings / Site → сниппет `data-site-id="..."`.
* **OpenPanel clientId**: дашборд → проект → Setup/Install → `clientId`.

Пока в `siteId`/`clientId` стоит заглушка `REPLACE_...`, трекер не грузится, а в консоли
браузера появляется предупреждение. Поэтому страницу можно выложить до получения ID.

## Публикация на GitHub Pages

Репозиторий публичный, ветка `main`, корень репозитория = корень сайта.
Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.

Итоговый адрес: `https://<org>.github.io/<repo>/`.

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
