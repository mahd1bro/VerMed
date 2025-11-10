#!/bin/bash
set -e

echo "🗄️  Initializing database..."

# Wait for PostgreSQL to be ready
until docker exec
