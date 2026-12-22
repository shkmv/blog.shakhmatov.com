# Блог Шахматова

Исходники для [blog.shakhmatov.com](https://blog.shakhmatov.com). Astro собирает статический сайт, Pages CMS сохраняет записи и изображения в GitHub.

## Локальный запуск

Используйте Node.js 24 и npm.

```sh
npm ci
npm run dev
```

`npm run build` собирает сайт в `dist/`. Команда `npm run preview` позволяет проверить эту сборку локально.

## Записи

1. Войдите в [Pages CMS](https://app.pagescms.org/) через GitHub и установите GitHub App только для `shkmv/blog.shakhmatov.com`.
2. Откройте репозиторий, ветку `main` и раздел «Записи». Настройки редактора лежат в [`.pages.yml`](.pages.yml).
3. Создайте запись и выберите имя файла. Оно определяет адрес `/posts/имя-файла/`. Для публикации снимите отметку «Черновик» и сохраните запись.

Markdown хранится в `src/content/posts/`, изображения из редактора попадают в `public/uploads/`. У черновиков нет страницы на сайте. Исходники черновиков и загруженные изображения доступны в публичном репозитории.

## Размещение на сервере

После каждого обновления `main` GitHub Actions собирает сайт и выгружает его на сервер через `rsync` по SSH (задача `deploy` в [`build.yml`](.github/workflows/build.yml)). Пока переменная `DEPLOY_HOST` не задана, выгрузка пропускается.

Настройки репозитория, Settings → Secrets and variables → Actions:

| Имя | Тип | Значение |
| --- | --- | --- |
| `DEPLOY_HOST` | variable | IP или имя сервера (не домен за Cloudflare) |
| `DEPLOY_PORT` | variable | порт SSH, по умолчанию 22 |
| `DEPLOY_USER` | variable | пользователь с правом записи в корень сайта |
| `DEPLOY_PATH` | variable | корень сайта; всё лишнее в нём удаляется |
| `DEPLOY_SSH_KEY` | secret | приватный ключ без пароля, только для деплоя |
| `DEPLOY_KNOWN_HOSTS` | secret | вывод `ssh-keyscan -p порт сервер` |

На сервере нужен `rsync`.

Направьте `blog.shakhmatov.com` на сервер в DNS и настройте HTTPS. 
