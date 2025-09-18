#!/bin/bash

# Docker Management Script for Microfrontend Applications

show_help() {
    echo "🐳 Docker Management Script for Microfrontend Applications"
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  start     Start all services in development mode"
    echo "  stop      Stop all services"
    echo "  restart   Restart all services"
    echo "  build     Build all images for production"
    echo "  logs      Show logs for all services"
    echo "  status    Show status of all services"
    echo "  clean     Clean up containers and images"
    echo "  dev       Start development environment with live logs"
    echo "  prod      Start production environment"
    echo "  help      Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 start     # Start all services"
    echo "  $0 logs      # Show logs"
    echo "  $0 clean     # Clean up everything"
}

check_docker() {
    if ! docker info > /dev/null 2>&1; then
        echo "❌ Docker is not running. Please start Docker first."
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        echo "❌ docker-compose is not installed. Please install docker-compose first."
        exit 1
    fi
}

kill_port_processes() {
    echo "🔫 Killing existing processes on ports 3003, 3001, 3002..."
    for port in 3003 3001 3002; do
        pid=$(lsof -ti:$port 2>/dev/null)
        if [ ! -z "$pid" ]; then
            echo "   Killing process $pid on port $port"
            kill -9 $pid 2>/dev/null || true
        else
            echo "   Port $port is free"
        fi
    done
    echo "✅ Port cleanup completed"
}

start_services() {
    kill_port_processes
    echo "🚀 Starting all services..."
    docker-compose up -d
    echo "✅ Services started!"
    echo ""
    echo "🌐 Access your applications:"
    echo "   Host App (React 18): http://localhost:3003"
    echo "   Host App2 (React 19): http://localhost:3002"
    echo "   Federated Module (React 18): http://localhost:3001"
}

stop_services() {
    echo "🛑 Stopping all services..."
    docker-compose down
    echo "✅ Services stopped!"
}

restart_services() {
    kill_port_processes
    echo "🔄 Restarting all services..."
    docker-compose restart
    echo "✅ Services restarted!"
}

build_images() {
    echo "🏗️ Building all images..."
    docker-compose build --no-cache
    echo "✅ Images built!"
}

show_logs() {
    echo "📋 Showing logs for all services..."
    docker-compose logs -f
}

show_status() {
    echo "📊 Service Status:"
    docker-compose ps
    echo ""
    echo "📦 Built Images:"
    docker images | grep module-federation || echo "No images found"
}

clean_up() {
    echo "🧹 Cleaning up containers and images..."
    docker-compose down --volumes --remove-orphans
    docker system prune -f
    docker image prune -f
    echo "✅ Cleanup completed!"
}

start_dev() {
    echo "🚀 Starting development environment with live logs..."
    docker-compose up --build
}

start_prod() {
    echo "🚀 Starting production environment..."
    docker-compose -f docker-compose.yml up -d
    echo "✅ Production environment started!"
    echo ""
    echo "🌐 Access your applications:"
    echo "   Host App (React 18): http://localhost:3003"
    echo "   Host App2 (React 19): http://localhost:3002"
    echo "   Federated Module (React 18): http://localhost:3001"
}

# Main script logic
case "${1:-help}" in
    start)
        check_docker
        start_services
        ;;
    stop)
        check_docker
        stop_services
        ;;
    restart)
        check_docker
        restart_services
        ;;
    build)
        check_docker
        build_images
        ;;
    logs)
        check_docker
        show_logs
        ;;
    status)
        check_docker
        show_status
        ;;
    clean)
        check_docker
        clean_up
        ;;
    dev)
        check_docker
        start_dev
        ;;
    prod)
        check_docker
        start_prod
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac
