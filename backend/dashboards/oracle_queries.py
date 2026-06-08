SQL_KPIS = """
SELECT
    COUNT(*) AS total_exames,

    SUM(CASE WHEN tem_coleta = 0 THEN 1 ELSE 0 END) AS exames_pendentes,

    ROUND(AVG(tat_total_min), 0) AS tat_medio_min,

    ROUND(
        SUM(CASE WHEN dentro_sla = 1 THEN 1 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100,
        2
    ) AS sla_pct,

    SUM(CASE WHEN criticidade = 'CRITICO' THEN 1 ELSE 0 END) AS criticos_abertos,

    SUM(CASE WHEN criticidade = 'ATRASO' THEN 1 ELSE 0 END) AS laudos_atrasados

FROM (
    SELECT
        i.cd_itped_lab,
        i.cd_exa_lab,
        p.cd_ped_lab,
        p.cd_atendimento,
        p.tp_solicitacao,
        p.hr_ped_lab,
        p.dt_pedido,

        CASE
            WHEN MAX(CASE WHEN am.dt_coleta IS NOT NULL THEN 1 ELSE 0 END) = 1
            THEN 1
            ELSE 0
        END AS tem_coleta,

        ROUND(
            (NVL(i.dt_assinado, SYSDATE) - p.hr_ped_lab) * 1440
        ) AS tat_total_min,

        CASE
            WHEN ROUND((NVL(i.dt_assinado, SYSDATE) - p.hr_ped_lab) * 1440)
                 <= CASE
                        WHEN p.tp_solicitacao = 'E' THEN 60
                        WHEN p.tp_solicitacao = 'U' THEN 120
                        WHEN p.tp_solicitacao = 'R' THEN 240
                        ELSE 240
                    END
            THEN 1
            ELSE 0
        END AS dentro_sla,

        CASE
            WHEN i.dt_assinado IS NOT NULL THEN 'FINALIZADO'
            WHEN (SYSDATE - p.hr_ped_lab) * 1440 <= 60 THEN 'NORMAL'
            WHEN (SYSDATE - p.hr_ped_lab) * 1440 <= 120 THEN 'ATENCAO'
            WHEN (SYSDATE - p.hr_ped_lab) * 1440 <= 240 THEN 'ATRASO'
            ELSE 'CRITICO'
        END AS criticidade

    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    LEFT JOIN dbamv.amostra_exa_lab ax
        ON ax.cd_itped_lab = i.cd_itped_lab
    LEFT JOIN dbamv.amostra am
        ON am.cd_amostra = ax.cd_amostra

    WHERE p.tp_solicitacao IN ('R', 'U', 'E')
      --AND a.tp_atendimento IN ('U', 'E')
      AND P.dt_pedido >= TRUNC(SYSDATE) - 2


    GROUP BY
        i.cd_itped_lab,
        i.cd_exa_lab,
        i.dt_assinado,
        p.cd_ped_lab,
        p.cd_atendimento,
        p.tp_solicitacao,
        p.hr_ped_lab,
        p.dt_pedido
)
"""

SQL_SLA_PRIORIDADE = """
SELECT
    prioridade,
    ROUND(AVG(tat_total_min), 0) AS tat_medio
FROM (
    SELECT
        i.cd_itped_lab,
        DECODE(p.tp_solicitacao,
            'R','ROTINA',
            'U','URGENCIA',
            'E','EMERGENCIA',
            'OUTROS'
        ) AS prioridade,
        ROUND((NVL(i.dt_assinado, SYSDATE) - p.hr_ped_lab) * 1440) AS tat_total_min
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
)
GROUP BY prioridade
ORDER BY tat_medio DESC
"""

SQL_TOP_SETORES = """
SELECT
    setor,
    qtd_exames AS exames,
    perc_sla AS sla
FROM (
    SELECT
        setor,
        COUNT(*) AS qtd_exames,
        ROUND(
            SUM(CASE WHEN dentro_sla = 1 THEN 1 ELSE 0 END)
            / NULLIF(COUNT(*), 0) * 100,
            2
        ) AS perc_sla,
        MAX(minutos_em_aberto) AS maior_atraso
    FROM (
        SELECT
            i.cd_itped_lab,
            NVL(ui.ds_unid_int, 'SEM SETOR') AS setor,
            ROUND((SYSDATE - p.hr_ped_lab) * 1440) AS minutos_em_aberto,
            CASE
                WHEN ROUND((NVL(i.dt_assinado, SYSDATE) - p.hr_ped_lab) * 1440)
                     <= CASE
                            WHEN p.tp_solicitacao = 'E' THEN 60
                            WHEN p.tp_solicitacao = 'U' THEN 120
                            WHEN p.tp_solicitacao = 'R' THEN 240
                            ELSE 240
                        END
                THEN 1
                ELSE 0
            END AS dentro_sla
        FROM dbamv.ped_lab p
        JOIN dbamv.itped_lab i
            ON i.cd_ped_lab = p.cd_ped_lab
        JOIN dbamv.atendime a
            ON a.cd_atendimento = p.cd_atendimento
        LEFT JOIN dbamv.leito l
            ON l.cd_leito = a.cd_leito
        LEFT JOIN dbamv.unid_int ui
            ON ui.cd_unid_int = l.cd_unid_int
        WHERE p.tp_solicitacao IN ('R','U','E')
          AND p.dt_pedido >= TRUNC(SYSDATE) - 2
    )
    GROUP BY setor
    ORDER BY maior_atraso DESC
)
WHERE ROWNUM <= 5
"""

SQL_SLA_RESUMO = """
WITH base AS (
    SELECT
        i.cd_itped_lab,
        CASE
            WHEN ROUND((NVL(i.dt_assinado, SYSDATE) - p.hr_ped_lab) * 1440)
                 <= CASE
                        WHEN p.tp_solicitacao = 'E' THEN 60
                        WHEN p.tp_solicitacao = 'U' THEN 120
                        WHEN p.tp_solicitacao = 'R' THEN 240
                        ELSE 240
                    END
            THEN 1
            ELSE 0
        END AS dentro_sla,
        CASE
            WHEN i.dt_assinado IS NOT NULL THEN 'FINALIZADO'
            WHEN (SYSDATE - p.hr_ped_lab) * 1440 <= 120 THEN 'ATENCAO'
            ELSE 'FORA_SLA'
        END AS faixa
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
)
SELECT
    'Dentro SLA' AS name,
    ROUND(SUM(CASE WHEN dentro_sla = 1 THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0) * 100, 0) AS value
FROM base

UNION ALL

SELECT
    'Atenção' AS name,
    ROUND(SUM(CASE WHEN faixa = 'ATENCAO' AND dentro_sla = 0 THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0) * 100, 0) AS value
FROM base

UNION ALL

SELECT
    'Fora SLA' AS name,
    ROUND(SUM(CASE WHEN dentro_sla = 0 AND faixa <> 'ATENCAO' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0) * 100, 0) AS value
FROM base
"""

SQL_EVOLUCAO = """
SELECT
    TO_CHAR(TRUNC(p.dt_pedido), 'DD/MM') AS dia,
    COUNT(DISTINCT p.cd_ped_lab) AS pedidos,
    COUNT(i.cd_itped_lab) AS exames
FROM dbamv.ped_lab p
JOIN dbamv.itped_lab i
    ON i.cd_ped_lab = p.cd_ped_lab
JOIN dbamv.atendime a
    ON a.cd_atendimento = p.cd_atendimento
WHERE p.tp_solicitacao IN ('R','U','E')
  AND p.dt_pedido >= TRUNC(SYSDATE) - 7
GROUP BY TRUNC(p.dt_pedido)
ORDER BY TRUNC(p.dt_pedido)
"""

SQL_CRITICOS = """
SELECT *
FROM (
    SELECT
        pac.nm_paciente AS paciente,
        NVL(ui.ds_unid_int, 'SEM SETOR') AS setor,
        ROUND((SYSDATE - p.hr_ped_lab) * 1440) AS aberto_min,
        DECODE(p.tp_solicitacao,
            'R','ROTINA',
            'U','URGENCIA',
            'E','EMERGENCIA',
            'OUTROS'
        ) AS prioridade,
        i.cd_itped_lab,
        i.cd_exa_lab
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    JOIN dbamv.paciente pac
        ON pac.cd_paciente = a.cd_paciente
    LEFT JOIN dbamv.leito l
        ON l.cd_leito = a.cd_leito
    LEFT JOIN dbamv.unid_int ui
        ON ui.cd_unid_int = l.cd_unid_int
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
      AND i.dt_assinado IS NULL
    ORDER BY aberto_min DESC
)
WHERE ROWNUM <= 3
"""

SQL_ATENDIMENTOS_AGUARDANDO = """
SELECT *
FROM (
    SELECT
        pac.nm_paciente AS paciente,
        p.cd_atendimento AS codigo,
        NVL(conv.nm_convenio, 'Não informado') AS convenio,
        ROUND((SYSDATE - p.hr_ped_lab) * 1440) AS espera_min,
        NVL(ui.ds_unid_int, 'Laboratório') AS local,
        i.cd_itped_lab,
        i.cd_exa_lab
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    JOIN dbamv.paciente pac
        ON pac.cd_paciente = a.cd_paciente
    LEFT JOIN dbamv.convenio conv
        ON conv.cd_convenio = a.cd_convenio
    LEFT JOIN dbamv.leito l
        ON l.cd_leito = a.cd_leito
    LEFT JOIN dbamv.unid_int ui
        ON ui.cd_unid_int = l.cd_unid_int
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
      AND NOT EXISTS (
          SELECT 1
          FROM dbamv.amostra_exa_lab ax
          JOIN dbamv.amostra am
              ON am.cd_amostra = ax.cd_amostra
          WHERE ax.cd_itped_lab = i.cd_itped_lab
            AND am.dt_coleta IS NOT NULL
      )
    ORDER BY espera_min DESC
)
"""

SQL_ATENDIMENTOS_EM_ATENDIMENTO = """
SELECT *
FROM (
    SELECT
        pac.nm_paciente AS paciente,
        p.cd_atendimento AS codigo,
        NVL(conv.nm_convenio, 'Não informado') AS convenio,
        ROUND((SYSDATE - MAX(am.dt_coleta)) * 1440) AS tempo_min,
        'Laboratório' AS atendente,
        i.cd_itped_lab,
        i.cd_exa_lab
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    JOIN dbamv.paciente pac
        ON pac.cd_paciente = a.cd_paciente
    JOIN dbamv.amostra_exa_lab ax
        ON ax.cd_itped_lab = i.cd_itped_lab
    JOIN dbamv.amostra am
        ON am.cd_amostra = ax.cd_amostra
    LEFT JOIN dbamv.convenio conv
        ON conv.cd_convenio = a.cd_convenio
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
      AND am.dt_coleta IS NOT NULL
      AND i.dt_assinado IS NULL
    GROUP BY
        pac.nm_paciente,
        p.cd_atendimento,
        conv.nm_convenio,
        i.cd_itped_lab,
        i.cd_exa_lab
    ORDER BY tempo_min DESC
)
"""

SQL_ATENDIMENTOS_FINALIZADOS = """
SELECT *
FROM (
    SELECT
        pac.nm_paciente AS paciente,
        p.cd_atendimento AS codigo,
        NVL(conv.nm_convenio, 'Não informado') AS convenio,
        ROUND((i.dt_assinado - p.hr_ped_lab) * 1440) AS duracao_min,
        'Laboratório' AS atendente,
        i.cd_itped_lab,
        i.cd_exa_lab
    FROM dbamv.ped_lab p
    JOIN dbamv.itped_lab i
        ON i.cd_ped_lab = p.cd_ped_lab
    JOIN dbamv.atendime a
        ON a.cd_atendimento = p.cd_atendimento
    JOIN dbamv.paciente pac
        ON pac.cd_paciente = a.cd_paciente
    LEFT JOIN dbamv.convenio conv
        ON conv.cd_convenio = a.cd_convenio
    WHERE p.tp_solicitacao IN ('R','U','E')
      AND p.dt_pedido >= TRUNC(SYSDATE) - 2
      AND i.dt_assinado IS NOT NULL
    ORDER BY i.dt_assinado DESC
)
"""
