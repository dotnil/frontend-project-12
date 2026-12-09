# Чат (Slack)

[![hexlet-check](https://github.com/dotnil/frontend-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/dotnil/frontend-project-12/actions)

Напишите real-time приложение на React, используя AJAX, REST, websockets, React (с хуками) + Zustand + TanStack Query + @mantine/form

Учебный проект Хекслета: https://ru.hexlet.io/programs/frontend
Как это должно работать: https://files.hexlet.app/a/ose685

Приложение: https://frontend-project-12-o4v5.onrender.com/


## Стек

* JavaScript
* React
* Vite
* Socket.IO

## Требования

Node.js 24.x, npm и GNU Make

## Установка

```bash
git clone https://github.com/dotnil/frontend-project-12.git
cd frontend-project-12
make install
```

## Использование

### Development

При первом запуске после установки зависимостей соберите приложение:

```bash
make build
```

Запустите сервер чата и Vite одновременно:

```bash
make develop
```

Либо запустите сервер чата в первом терминале:

```bash
make start-backend
```

Во втором терминале запустите Vite:

```bash
make start-frontend
```

Откройте адрес, указанный Vite, обычно http://localhost:5173. Запросы к API и Socket.IO проксируются на сервер чата по адресу http://127.0.0.1:5001. При дальнейшей разработке повторная сборка не требуется, поскольку изменения обслуживает Vite.

### Production

```bash
make build
make start
```

Сервер раздаёт сборку из `dist` на порту 5001. Порт можно изменить через переменную окружения `PORT`.

### Nix

Опционально выполните `nix develop` для входа в окружение с Node.js 24, Make и curl. При использовании direnv можно выполнить `direnv allow` для автоматического входа в окружение.

## Проверка кода

* `make lint` проверяет код и форматирование.
* `make lint-fix` автоматически исправляет код и форматирует файлы.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
