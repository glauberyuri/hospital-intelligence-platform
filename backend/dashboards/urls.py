from django.urls import path
from .views import (
    lab_exams,
    notificacoes,
    finalizar_notificacao,
    testar_websocket
)

urlpatterns = [

    path(
        "dashboard/laboratorio/teste/",
        testar_websocket,
    ),
    path(
        "dashboards/lab_exams/",
        lab_exams,
        name="dashboard-laboratorio",
    ),


    path(
        "dashboards/lab_exams/notificacoes/",
        notificacoes,
        name="laboratorio-notificacoes",
    ),

    path(
        "dashboards/lab_exams/notificacoes/finalizar/",
        finalizar_notificacao,
        name="laboratorio-finalizar-notificacao",
    ),
]
