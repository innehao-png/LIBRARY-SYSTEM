FROM php:8.4-cli

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    default-mysql-client \
    supervisor \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql mbstring bcmath gd zip pcntl sockets \
    && rm -rf /var/lib/apt/lists/*

COPY DOCKER/LARAVEL/*.sh /usr/local/bin/

COPY DOCKER/LARAVEL/supervisord.*.conf /etc/supervisor/conf.d/

COPY --from=composer:2.9 /usr/bin/composer /usr/bin/composer

COPY --from=node:latest /usr/local /usr/local

COPY --from=ghcr.io/roadrunner-server/roadrunner:latest /usr/bin/rr /usr/local/bin/rr

COPY BACKEND /var/www/html

RUN chown -R www-data:www-data /var/www/html/bootstrap/cache \
 && chown -R www-data:www-data /var/www/html/storage \
 && chmod +x /usr/local/bin/*.sh /usr/local/bin/rr

RUN composer install

EXPOSE 8000
