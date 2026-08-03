from datetime import datetime
from django.db import connection
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .websocket_service import enviar_notificacao

from .oracle_queries import (
    SQL_KPIS,
    SQL_SLA_PRIORIDADE,
    SQL_TOP_SETORES,
    SQL_SLA_RESUMO,
    SQL_EVOLUCAO,
    SQL_CRITICOS,
    SQL_ATENDIMENTOS_ADULTO,
    SQL_ATENDIMENTOS_MATERNO_INFANTIL,
    SQL_NOTIFICACOES
)


@api_view(["POST"])
def testar_websocket(request):

    enviar_notificacao({

        "tipo": "teste",

        "paciente": "João da Silva",

        "setor": "PS Adulto",

        "medico": "Dr Carlos"

    })

    return Response({
        "status": "ok"
    })


def dictfetchall(cursor):
    columns = [col[0].lower() for col in cursor.description]
    return [dict(zip(columns, row)) for row in cursor.fetchall()]


def fetch_one(sql):
    with connection.cursor() as cursor:
        cursor.execute(sql)
        rows = dictfetchall(cursor)
        return rows[0] if rows else {}


def fetch_all(sql):
    with connection.cursor() as cursor:
        cursor.execute(sql)
        return dictfetchall(cursor)


@api_view(["GET"])
def lab_exams(request):
    try:
        return Response({
            "dashboard": "tv_laboratorio",
            "updated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "kpis": fetch_one(SQL_KPIS),
            "sla_prioridade": fetch_all(SQL_SLA_PRIORIDADE),
            "top_setores": fetch_all(SQL_TOP_SETORES),
            "sla_resumo": fetch_all(SQL_SLA_RESUMO),
            "evolucao": fetch_all(SQL_EVOLUCAO),
            "criticos": fetch_all(SQL_CRITICOS),
            "atendimentos": {
                "aguardando": fetch_all(SQL_ATENDIMENTOS_ADULTO),
                "em_atendimento": fetch_all(SQL_ATENDIMENTOS_MATERNO_INFANTIL),
            }
        })

    except Exception as e:
        return Response({
            "status": "error",
            "message": "Erro ao carregar dashboard laboratório",
            "detail": str(e),
        }, status=500)


@api_view(["GET"])
def notificacoes(request):

    return Response(
        fetch_all("""
            SELECT
                ID,
                PACIENTE,
                SETOR,
                MEDICO,
                STATUS,
                DT_EVENTO
            FROM LAB_NOTIFICACOES
            WHERE STATUS='PENDENTE'
            ORDER BY ID
        """)
    )


@api_view(["POST"])
def finalizar_notificacao(request):

    notification_id = request.data.get("id")

    if not notification_id:

        return Response(
            {
                "success": False,
                "message": "ID não informado."
            },
            status=400
        )

    with connection.cursor() as cursor:

        cursor.execute("""
            UPDATE LAB_NOTIFICACOES
               SET STATUS = 'FINALIZADO',
                   DT_FINALIZADO = SYSDATE
             WHERE ID = :id
        """, {
            "id": notification_id
        })

    return Response({
        "success": True
    })
