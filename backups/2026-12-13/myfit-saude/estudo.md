# MyFit · Saúde ao longo da vida

## Critério de sucesso
Em uma primeira consulta com outro profissional, a pessoa consegue localizar uma alergia antiga, o último exame e a evolução de uma medida com origem e data. Sem relógio conectado ela continua tendo uma área útil.

## Design e jornadas
- Resumo. Usar o painel do dia de Nutrição como referência de hierarquia. Uma leitura em destaque, histórico essencial e tendências curtas. Sem meta pessoal, retirar o anel de progresso. Sem dados recentes, priorizar histórico e atalhos para registrar ou conectar. Permitir ocultar informações sensíveis na abertura.
- Histórico. Alternar linha do tempo e categorias. Buscar por nome, período, origem e profissional. Alergias e condições ativas permanecem acessíveis mesmo que antigas. Separar data do evento da data de inclusão. Aceitar ano aproximado. Exibir situações desconhecidas explicitamente.
- Registrar. Uma ação de adicionar, seletor de categoria e formulário progressivo. Preservar anamnese, histórico familiar, alergia e reação, condição e acompanhamento, medicamentos e períodos de uso, cirurgia, lesão, vacina, consulta, avaliação e exame. Guardar autor, origem, alterações e anexos privados. Nunca inferir uma condição clínica de uma medida corporal.
- Exames. Manter o original, data de coleta, laboratório, resultado, unidade e referência do próprio laudo quando disponíveis. Comparar só resultados compatíveis. No desktop, lista e documento lado a lado. No celular, leitura integral com retorno à posição da lista.
- Evolução. Abrir um indicador pelo resumo, explorar 7, 30, 90 dias e período personalizado, selecionar pontos e consultar a medição original. Mostrar cobertura, unidade e método. Não ligar lacunas nem transformar ausência em zero. Oferecer tabela acessível.
- Fontes. Separar dispositivo de intermediário. Exibir última leitura e última sincronização, categorias, conflito, prioridade e desconexão. Diferenciar ausência de dados de falha confirmada. Cada integração exige análise própria de retenção.
- Compartilhamento futuro. Simular a visão do destinatário antes de conceder acesso por profissional, categoria, período e validade. Revogar e consultar acessos. Restringir também no servidor, anexos e cache. Trocar de empresa ou de profissional não transfere acesso. Auditar os consentimentos atuais antes de expandir.

## Implementação proposta
1. Inventariar campos de HealthProfileBody e MyFitHealthParityPages, permissões e migrações. Testar leitura dos registros existentes antes e depois da troca. Preservar rotas antigas.
2. Reutilizar resumos diários pessoais e carregar por intervalos de até 92 dias. Mapear unidade, fuso, método, origem e identificador externo. Separar eventos clínicos de séries temporais. Testar sincronização repetida e correções tardias.
3. Sono. Atribuir a noite à data de despertar no fuso do evento, separar cochilos se disponíveis. Selecionar uma fonte por episódio sobreposto. Com totais diários isolados, priorizar uma fonte por dia e sinalizar cobertura parcial. Não inventar horários de fases. Diferenciar SDNN e RMSSD na variabilidade cardíaca.
4. Validar protótipo oficial e implementar com paridade Flutter e Web. Preservar contexto de navegação, suportar texto ampliado, leitores de tela e movimento reduzido. Carregar anexos sob demanda.
5. Homologar com dados sintéticos. Casos mínimos incluem conta vazia, registro antigo, dois provedores para a mesma noite, fuso alterado, autorização retirada, arquivo indisponível, profissional sem acesso e troca de perfil. Verificar 320 e 390 px, desktop e ambos os temas. Medir tempo até localizar alergia, abrir exame e recuperar uma avaliação antiga.

## Limites desta prévia
Dados fictícios. Demonstra organização, gráficos de sete dias, histórico e fontes. Cadastro, leitura de arquivos, sincronização, compartilhamento e validação autenticada ainda não fazem parte desta demonstração.

## Revisão · Treinos em destaque
A navegação passa a Resumo, Treinos, Histórico e Fontes. A evolução clínica continua acessível por indicador no Resumo. Treinos abre a modalidade e permite ir do gráfico à sessão e à recuperação posterior. Para produção, incluir todas as sessões por data, além das melhores marcas. Comparar séries concluídas do mesmo exercício, equipamento, unidade, convenção de carga e repetições. Separar peso por lado, carga total, assistência e peso corporal. Preservar alterações de equipamento. Não preencher anos ausentes. Vincular recuperação à sessão real e indicar a origem. Sem leitura associada, omitir a métrica. O destaque do resumo depende de histórico comparável.
