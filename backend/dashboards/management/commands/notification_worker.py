from django.core.management.base import BaseCommand

from dashboards.services.notification_service import NotificationService


class Command(BaseCommand):
    help = "Worker responsável por processar notificações do laboratório."

    def handle(self, *args, **options):

        self.stdout.write(
            self.style.SUCCESS(
                "Notification Worker iniciado."
            )
        )

        NotificationService().run()
