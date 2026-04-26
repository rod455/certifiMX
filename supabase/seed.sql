-- Seed inicial: 5 figuras AMIB + módulos da Figura 3 (de maior cobertura no MVP)
-- + amostra de questões para demonstração e desenvolvimento local.

set search_path = public;

-- =====================================================================
-- FIGURAS
-- =====================================================================
insert into public.figuras (id, codigo, nome, serie, descricao, perfil_profissional, dificuldade, ordem) values
  (1, 'F1', 'Promotor de Fondos de Inversión', 'Serie 100',
     'Comercialización de fondos de inversión a clientes minoristas.',
     'Asesor financiero, ejecutivo de banca patrimonial.', 2, 1),
  (2, 'F2', 'Promotor de Valores', 'Serie 200',
     'Promoción y operación de valores en mercado bursátil.',
     'Promotor de casa de bolsa, asesor de inversiones.', 3, 2),
  (3, 'F3', 'Asesor en Estrategias de Inversión', 'Serie 210',
     'Asesoría avanzada con estrategias y derivados.',
     'Wealth manager, asesor de carteras complejas.', 4, 3),
  (4, 'F4', 'Operador Bursátil', 'Serie 300',
     'Operación directa en piso de remates y sistemas electrónicos.',
     'Trader institucional, operador de mesa.', 5, 4),
  (5, 'F5', 'Operador de Mercado de Dinero', 'Serie 400',
     'Operación de instrumentos de deuda y mercado de dinero.',
     'Operador de tesorería, mesa de dinero.', 5, 5)
on conflict (id) do nothing;

-- =====================================================================
-- MÓDULOS (Figura 3 — exemplo completo)
-- =====================================================================
insert into public.modulos (figura_id, codigo, nome, descricao, peso_exame, ordem) values
  (3, 'F3-M1', 'Ética Profesional',
     'Código de Ética del Mercado de Valores y casos prácticos.', 10.00, 1),
  (3, 'F3-M2', 'Marco Normativo',
     'Ley del Mercado de Valores, CNBV, Banxico, AMIB.', 15.00, 2),
  (3, 'F3-M3', 'Sistema Financiero Mexicano',
     'Estructura institucional: BMV, MexDer, INDEVAL, SIEFORES.', 10.00, 3),
  (3, 'F3-M4', 'Productos de Inversión',
     'Renta variable, deuda, fondos de inversión, ETFs.', 20.00, 4),
  (3, 'F3-M5', 'Análisis y Estrategias',
     'Análisis fundamental, técnico, asignación de activos.', 20.00, 5),
  (3, 'F3-M6', 'Derivados',
     'Futuros, opciones, forwards, swaps, estrategias.', 15.00, 6),
  (3, 'F3-M7', 'Matemáticas Financieras',
     'TIR, VPN, valor del dinero en el tiempo, anualidades.', 10.00, 7)
on conflict (figura_id, codigo) do nothing;

-- =====================================================================
-- MÓDULOS (Figuras 1, 2 — abreviadas; expandir conforme MVP)
-- =====================================================================
insert into public.modulos (figura_id, codigo, nome, peso_exame, ordem) values
  (1, 'F1-M1', 'Ética Profesional', 10.00, 1),
  (1, 'F1-M2', 'Marco Normativo Fondos', 25.00, 2),
  (1, 'F1-M3', 'Tipos de Fondos', 30.00, 3),
  (1, 'F1-M4', 'Riesgos y Diversificación', 20.00, 4),
  (1, 'F1-M5', 'Matemáticas Financieras Básicas', 15.00, 5),
  (2, 'F2-M1', 'Ética Profesional', 10.00, 1),
  (2, 'F2-M2', 'Marco Normativo Valores', 20.00, 2),
  (2, 'F2-M3', 'Mercado de Capitales', 25.00, 3),
  (2, 'F2-M4', 'Mercado de Deuda', 20.00, 4),
  (2, 'F2-M5', 'Operación y Liquidación', 15.00, 5),
  (2, 'F2-M6', 'Análisis Básico', 10.00, 6)
on conflict (figura_id, codigo) do nothing;

insert into public.modulos (figura_id, codigo, nome, peso_exame, ordem) values
  (4, 'F4-M1', 'Operación Bursátil', 50.00, 1),
  (4, 'F4-M2', 'Marco Normativo Operadores', 30.00, 2),
  (4, 'F4-M3', 'Ética y Práctica', 20.00, 3),
  (5, 'F5-M1', 'Mercado de Dinero', 50.00, 1),
  (5, 'F5-M2', 'Instrumentos Gubernamentales', 30.00, 2),
  (5, 'F5-M3', 'Marco Normativo y Ética', 20.00, 3)
on conflict (figura_id, codigo) do nothing;

-- =====================================================================
-- QUESTÕES DE AMOSTRA (Figura 3 / Marco Normativo)
-- Material original 100% escrito do zero — não copiado de banca oficial.
-- =====================================================================
with m as (
  select id from public.modulos where codigo = 'F3-M2' limit 1
)
insert into public.questoes (modulo_id, enunciado, alternativas, resposta_correta, explicacao, dificuldade, tags, status)
select m.id,
       '¿Cuál es la autoridad encargada de regular y supervisar a las casas de bolsa en México?',
       '["Banco de México", "CNBV", "AMIB", "BMV"]'::jsonb,
       1,
       'La Comisión Nacional Bancaria y de Valores (CNBV) es la autoridad reguladora del mercado de valores y supervisa a casas de bolsa, bolsas y demás participantes.',
       2, array['cnbv','regulacion'], 'ativa'
from m
union all
select m.id,
       'Conforme a la Ley del Mercado de Valores, ¿qué es una emisora?',
       '["Cualquier empresa con accionistas", "Persona moral cuyas acciones cotizan en bolsa", "Casa de bolsa autorizada", "Fondo de inversión"]'::jsonb,
       1,
       'Una emisora es la persona moral cuyos valores son objeto de oferta pública e inscritos en el Registro Nacional de Valores.',
       3, array['emisoras','lmv'], 'ativa'
union all
select m.id,
       'INDEVAL es responsable principalmente de:',
       '["Emitir CETES", "Custodia y liquidación de valores", "Calificar emisiones", "Supervisar bancos"]'::jsonb,
       1,
       'INDEVAL es el depósito central de valores de México: custodia, administración, compensación y liquidación.',
       2, array['indeval','liquidacion'], 'ativa';

-- =====================================================================
-- QUESTÕES DE AMOSTRA (Figura 3 / Matemáticas Financieras)
-- =====================================================================
with m as (
  select id from public.modulos where codigo = 'F3-M7' limit 1
)
insert into public.questoes (modulo_id, enunciado, alternativas, resposta_correta, explicacao, dificuldade, tags, status)
select m.id,
       'Si una inversión de MXN$10,000 paga 8% anual capitalizable mensualmente, ¿cuál es el valor futuro al cabo de 1 año?',
       '["MXN$10,800.00", "MXN$10,830.00", "MXN$10,829.99", "MXN$10,820.00"]'::jsonb,
       2,
       'VF = 10000 × (1 + 0.08/12)^12 ≈ 10,829.99. Capitalización mensual sobre tasa nominal anual.',
       4, array['interes','capitalizacion','hp17bii'], 'ativa'
from m
union all
select m.id,
       'La TIR de un proyecto se define como:',
       '["La tasa que iguala VPN a cero", "La tasa libre de riesgo", "El costo de capital", "La rentabilidad esperada del mercado"]'::jsonb,
       0,
       'TIR es la tasa de descuento que hace que el VPN de los flujos sea cero.',
       3, array['tir','vpn'], 'ativa';

-- =====================================================================
-- QUESTÕES DE AMOSTRA (Figura 3 / Derivados)
-- =====================================================================
with m as (
  select id from public.modulos where codigo = 'F3-M6' limit 1
)
insert into public.questoes (modulo_id, enunciado, alternativas, resposta_correta, explicacao, dificuldade, tags, status)
select m.id,
       'Una opción call otorga al tenedor el derecho a:',
       '["Comprar el subyacente al strike", "Vender el subyacente al strike", "Recibir dividendos", "Convertir en acciones"]'::jsonb,
       0,
       'Call = derecho (no obligación) de comprar el activo subyacente al precio de ejercicio (strike).',
       2, array['opciones','derivados'], 'ativa'
from m;
