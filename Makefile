.PHONY: build install start start-backend start-frontend develop lint lint-fix

build:
	npm run build

install:
	npm ci

start: start-backend

start-backend:
	npx start-server -s ./dist

start-frontend:
	npm run dev

develop:
	$(MAKE) -j2 start-backend start-frontend

lint:
	npm run --silent lint
	npm run --silent format:check

lint-fix:
	npm run --silent lint:fix
