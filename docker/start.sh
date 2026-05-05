#!/bin/sh
set -e

cd /app

# Create .env from example if not exists
if [ ! -f .env ]; then
    cp .env.example .env
fi

# Override environment for production
sed -i 's/^APP_ENV=.*/APP_ENV=production/' .env
sed -i 's/^APP_DEBUG=.*/APP_DEBUG=false/' .env

# Set APP_URL from Railway domain if available
if [ -n "$RAILWAY_PUBLIC_DOMAIN" ]; then
    sed -i "s|^APP_URL=.*|APP_URL=https://$RAILWAY_PUBLIC_DOMAIN|" .env
fi

# Generate APP_KEY if not provided via environment variable
if [ -z "$APP_KEY" ]; then
    php artisan key:generate --force
else
    sed -i "s|^APP_KEY=.*|APP_KEY=$APP_KEY|" .env
fi

# Set nginx port from Railway $PORT env var (default 8080)
PORT=${PORT:-8080}
sed -i "s/listen 8080;/listen $PORT;/" /etc/nginx/nginx.conf

# Ensure SQLite database file exists
touch database/database.sqlite
chown www-data:www-data database/database.sqlite

# Run migrations
php artisan migrate --force

# Cache config, routes, views for performance
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Start all services via supervisord
exec /usr/bin/supervisord -c /etc/supervisord.conf
