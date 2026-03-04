.PHONY: help build up down dev prod clean logs seed

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build all Docker images
	docker-compose build

up: ## Start all services in production mode
	docker-compose up -d

down: ## Stop all services
	docker-compose down

dev: ## Start development environment (databases only)
	docker-compose -f docker-compose.dev.yml up -d

prod: ## Start production environment
	docker-compose up -d --build

clean: ## Remove all containers, images, and volumes
	docker-compose down -v --rmi all

logs: ## Show logs for all services
	docker-compose logs -f

seed: ## Seed the database
	docker exec clinic-backend npm run seed

restart: ## Restart all services
	docker-compose restart

status: ## Show status of all services
	docker-compose ps