CONTAINER=yt-gif-discord-bot-dev-1

up:
	docker compose up -d

down:
	docker compose down

shell:
	docker exec -it $(CONTAINER) bash

npm:
	docker exec -it $(CONTAINER) npm $(ARGS)

dev:
	docker exec -it $(CONTAINER) tsx watch src/index.ts

register:
	docker exec -it $(CONTAINER) tsx src/register.ts

init:
	docker exec -it $(CONTAINER) npm init -y
