## Нагрузочное тестирование веб-вервера Nginx. Исследование производительности

#### Значения переменных при запуске теста

MODE - сценаний.

| Пояснение                                           | MODE |
| -------------------------------------------------- | ---- |
| Максимальной производительность по операциям       | rps  |
| Максимальное количество параллельных пользователей | vus  |
| Тест стабильности                                  | soak |

FILE - размер файла. Варианты значений: `10kb`, `100kb`, `100mb`, `1gb`.

DURATION - длительность теста стабильности (если задать для других сценариев, он просто не применится). Формат ввода соответвует тому, как величина завалась бы в коде.

#### Подготовка стенда

Перед запуском необходимо подготовить стенд по схеме. 

![Архитектура стенда](resources/architecture.png)

Проект необходимо склонировать на сервер load-generator. И создать внутри проекта env-file по примеру из проекта (`.env.example`), указав ip-адреса веб-сервера Nginx и сервера/ПК, на котором будут собираться метрики.

```bash
NGINX_SERVER=192.168.0.6
MONITORING=192.168.0.5
```

#### Примеры команд для запуска тестов

Пример запуска для получении максимальной производительности при получении файла 10 Кб:

```bash
set -a && [ -f .env ] && . ./.env && set +a && k6 run -o experimental-prometheus-rw -e FILE=100kb -e MODE=rps tests/load_test.js
```

Пример запуска для получения максимального числа параллельных пользователей при получении файла 100 Мб:

```bash
set -a && [ -f .env ] && . ./.env && set +a && k6 run -o experimental-prometheus-rw -e FILE=100Mb -e MODE=vus tests/load_test.js
```

Пример запуска проверки стабильности для файла в 100Кб, целевой производительности в 25000 RPS:

```bash
set -a && [ -f .env ] && . ./.env && set +a && k6 run -o experimental-prometheus-rw -e FILE=100kb -e MODE=soak tests/load_test.js
```

_____

### Дополнительная информация

Файлы на сервере nginx-server были созданы следующим способом:

```bash
sudo mkdir -p /var/www/static/large
sudo dd if=/dev/urandom of=/var/www/static/large/100mb.bin bs=1M count=100 status=progress
sudo dd if=/dev/urandom of=/var/www/static/large/1gb.bin bs=1M count=1024 status=progress

sudo mkdir -p /var/www/static/small
sudo dd if=/dev/urandom of=/var/www/static/small/100kb.bin bs=1K count=100 status=progress
sudo dd if=/dev/urandom of=/var/www/static/small/10kb.bin bs=1K count=10 status=progress
```