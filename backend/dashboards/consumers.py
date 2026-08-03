import json
from channels.generic.websocket import AsyncWebsocketConsumer


class LaboratorioConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.group_name = "laboratorio"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

        print("Cliente conectado!")

    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

        print("Cliente desconectado!")

    async def nova_notificacao(self, event):

        print("Enviando para o React:", event)

        await self.send(
            text_data=json.dumps(event["dados"])
        )
