/* Toques da área meufit. Formato em base.js. */
(()=>{
const d=v=>v===''||v==='<'||v[0]==='@'||v.includes('/')?v:'meufit/'+v;
const T=(de,m)=>{const o={};for(const k in m)o[k]=d(m[k]);ROTA(de[0]==='@'?de:'meufit/'+de,o)};
const em=(ids,m)=>ids.split(' ').forEach(id=>T(id,m));

/* Entradas pelas telas principais */
ROTA('@my',{'Saúde':'meufit/saude-resumo','Registrar refeição':'@nut:Registrar refeição'});
ROTA('@cal',{'Dezembro 2026':'meufit/cal-mes','Marcar Pedal no parque':'meufit/atividade-detalhe','Pedal no parque':'meufit/atividade-detalhe'});
ROTA('@nut',{'Almoço':'meufit/refeicao-calendario','Bolo na casa da família':'meufit/refeicao-livre-editar','Fotografar prato':'meufit/foto-consentimento',
  'Escolher dieta':'meufit/dieta-biblioteca','Biblioteca':'meufit/dieta-biblioteca'});
ROTA('@pro',{'Alongar ao acordar':'meufit/prot-registrar-confirmacao','Beber água':'meufit/prot-volume','Desligar as telas':'meufit/prot-tela-permissao','Creatina':'meufit/prot-habito-opcoes',
  'Escolher protocolo':'meufit/prot-biblioteca','Biblioteca':'meufit/prot-biblioteca','Criar protocolo':'meufit/montar-inicio'});
ROTA('@sau',{'Hemograma completo':'meufit/saude-registro','Avaliação de novembro':'meufit/saude-registro','Ultrassom do ombro':'meufit/saude-registro'});
ROTA('@ia',{'Trocas para o almoço':'meufit/ia-proposta-dieta','Semana de provas no trabalho':'meufit/ia-proposta-mover','Ver o que a IA lê':'meufit/ia-o-que-le'});
ROTA('@cfg',{'Meus formulários':'meufit/formularios','Meus relatórios':'meufit/relatorios','Relatórios de evolução':'meufit/relatorios','Apple Saúde':'meufit/saude-protocolos'});
ROTA('@merc',{'Meus formulários':'meufit/formularios','Meus relatórios':'meufit/relatorios'});

/* ---------- My Fit e assistente ---------- */
T('inicio-falha',{'Tentar novamente':'@my'});
em('ia-falha-historico ia-falha-envio ia-limite-dia ia-mensagem-longa ia-sessao ia-proposta-protocolo ia-proposta-exercicio ia-proposta-dieta ia-proposta-mover ia-proposta-remover ia-proposta-recusas ia-o-que-le',{'Menu':'@ia:Menu','Enviar':'@ia'});
T('ia-proposta-dieta',{'Enviar':'ia-proposta-exercicio','Confirmar':'@ia'});
T('ia-proposta-exercicio',{'Enviar':'ia-proposta-protocolo','Confirmar':'@ia'});
T('ia-proposta-protocolo',{'Enviar':'ia-proposta-remover','Confirmar':'@ia'});
T('ia-proposta-remover',{'Enviar':'ia-proposta-recusas','Confirmar':'@ia'});
T('ia-proposta-mover',{'Confirmar':'@cal'});

/* ---------- Calendário e atividades ---------- */
T('cal-mes',{'Hoje':'@cal','23':'atividade-detalhe','25':'cal-outro-dia','Calendário':'','Biblioteca':'treino/meus-treinos','Dezembro 2026':''});
T('cal-outro-dia',{'Hoje':'@cal','Calendário':'','Biblioteca':'treino/meus-treinos','Dezembro 2026':'cal-mes','Corrida longa':'cal-remover','23':'atividade-detalhe','24':'cal-editar-refeicao','26':'cal-editar-protocolo'});
T('cal-remover',{'Somente este dia*':'cal-excluir-dia','Deste dia em diante*':'cal-remover-diante','Todos os dias':'cal-remover-todos','Corrida no parque':'cal-excluir-importada','Treino A · Peito e tríceps':'cal-treino-andamento'});
T('cal-excluir-dia',{'Excluir deste dia':'cal-outro-dia'});
T('cal-remover-diante',{'Remover do calendário':'cal-outro-dia'});
T('cal-remover-todos',{'Remover do calendário':'cal-outro-dia'});
T('cal-excluir-importada',{'Excluir atividade':'cal-outro-dia'});
T('cal-treino-andamento',{'Finalizar treino':'treino/como-foi','Continuar treino':'treino/descanso'});
em('cal-editar-refeicao cal-editar-protocolo',{'Salvar somente neste dia':'cal-outro-dia'});
T('cal-falha',{'Tentar novamente':'cal-outro-dia'});
T('atividade-detalhe',{'Treino A · Peito e tríceps':'cal-treino-andamento','Corrida no parque':'cal-excluir-importada','Séries e cargas':'@cal:Treino feito: séries e cargas','Editar resultado':'atividade-editar'});
T('atividade-editar',{'Salvar alterações':'atividade-detalhe'});

/* ---------- Nutrição ---------- */
T('foto-consentimento',{'Autorizar e continuar':'@nut:Foto: analisando','Ler o termo completo':'@ia:Permissão da IA'});
T('refeicao-calendario',{'Salvar refeição':'@nut:Feito em parte','Adicionar foto da refeição':'foto-consentimento'});
T('refeicao-livre-editar',{'Remover refeição':'refeicao-remover','Salvar':'@nut'});
T('refeicao-remover',{'Remover':'@nut'});
T('nutricao-falha',{'Tentar de novo':'@nut'});

/* ---------- Dieta ---------- */
em('dieta-biblioteca dieta-horarios',{'Plano de 1.900 kcal':'combo/dieta','Criar dieta':'dieta-criar-1','Dieta de definição':'dieta-horarios','Semana corrida':'dieta-biblioteca-deslizar','Plano de Marina Duarte':'dieta-comprada'});
T('dieta-biblioteca-vazia',{'Criar dieta':'dieta-criar-1'});
T('dieta-biblioteca-deslizar',{'Semana corrida':'dieta-remover'});
T('dieta-comprada',{'Aplicar':'dieta-aplicar','Tentar novamente':'dieta-biblioteca'});
T('dieta-horarios',{'Café da manhã':'horario-seletor','Almoço':'horario-seletor','Lanche':'horario-seletor','Jantar':'horario-seletor'});
T('horario-seletor',{'Confirmar':'<'});
T('dieta-aplicar',{'Aplicar':'@nut'});
T('dieta-remover',{'Remover':'dieta-biblioteca'});
T('dieta-criar-1',{'Continuar':'dieta-criar-2-vazio'});
T('dieta-criar-2-vazio',{'Adicionar refeição':'dieta-refeicao-editar','Continuar':'dieta-criar-3'});
em('dieta-criar-2 dieta-refeicao-opcoes dieta-refeicao-remover dieta-descartar',{'Editar':'dieta-refeicao-editar','Opções':'dieta-refeicao-opcoes','Adicionar refeição':'dieta-refeicao-editar','Continuar':'dieta-criar-3'});
T('dieta-criar-2',{'Voltar':'dieta-descartar'});
T('dieta-refeicao-opcoes',{'Duplicar':'dieta-criar-2','Mover para cima':'dieta-criar-2','Mover para baixo':'dieta-criar-2','Remover refeição':'dieta-refeicao-remover'});
T('dieta-refeicao-remover',{'Remover':'dieta-criar-2'});
T('dieta-descartar',{'Descartar':'dieta-biblioteca','Continuar editando':'<'});
T('dieta-criar-3',{'Editar':'dieta-criar-2','Salvar dieta':'dieta-biblioteca'});
em('dieta-refeicao-editar dieta-refeicao-descartar',{'Editar':'dieta-quantidade','Adicionar alimento':'dieta-buscar','Salvar refeição':'dieta-criar-2','Horário: 12:30':'horario-seletor'});
T('dieta-refeicao-editar',{'Voltar':'dieta-refeicao-descartar'});
T('dieta-refeicao-descartar',{'Descartar':'dieta-criar-2','Continuar editando':'<'});
T('dieta-buscar',{'Aveia em flocos':'dieta-quantidade','Aveia integral':'dieta-quantidade','Limpar':'dieta-buscar-inicio'});
em('dieta-buscar-vazio dieta-buscar-falha',{'Limpar':'dieta-buscar-inicio'});
T('dieta-buscar-falha',{'Tentar novamente':'dieta-buscar'});
T('dieta-quantidade',{'Adicionar alimento':'dieta-refeicao-editar'});

/* ---------- Protocolos: dia e execução ---------- */
T('prot-destaques',{'21':'prot-insights','22':'prot-registrar-composto','24':'prot-registrar-mesmo-assim','26':'prot-pomodoro','Desempenho':'prot-insights','Meditação':'prot-execucao','Água':'prot-volume','Diário de humor':'prot-escala','Editar':'prot-destaques-escolher'});
T('prot-destaques',{'Editar':'prot-destaques-escolher','Meditação':'prot-ocorrencia','Água':'prot-volume'});
T('prot-destaques-escolher',{'Meditação':'','Água':'','Diário de humor':'prot-escala','OK':'prot-destaques'});
T('prot-menu-mais',{'Duplicar':'prot-biblioteca','Excluir':'prot-excluir-definitivo'});
T('prot-execucao',{'Registrar':'prot-registrar-valor','Cronômetro':'prot-cronometro','Editar':'prot-editar-valor'});
T('prot-ocorrencia',{'Editar':'prot-editar-valor','Registrar':'prot-registrar-valor'});
em('prot-registrar-valor prot-editar-valor prot-registrar-duracao prot-registrar-confirmacao prot-registrar-composto prot-registrar-erro prot-escala prot-sono',{'Salvar':'prot-destaques'});
T('prot-editar-valor',{'Desfazer':'prot-cancelar-registro'});
T('prot-cancelar-registro',{'Salvar':'prot-destaques','Confirmar cancelamento':'prot-destaques'});
T('prot-registrar-mesmo-assim',{'Registrar mesmo assim':'prot-registrar-valor'});
T('prot-sono',{'Início do sono':'prot-registrar-duracao','Fim do sono':'prot-registrar-duracao'});
T('prot-registrar-duracao',{'Só a duração':'prot-sono'});
T('prot-tela-permissao',{'Abrir ajustes':'prot-tela-resultado'});
T('prot-habito-opcoes',{'Adiar 15 min':'prot-destaques','Adiar 30 min':'prot-destaques','Dispensar':'prot-dispensar'});
T('prot-dispensar',{'Dispensar':'prot-destaques'});
T('prot-pomodoro',{'Configurar cronômetro':'prot-pomodoro-config','Iniciar':'prot-cronometro-andamento'});
T('prot-pomodoro-config',{'Salvar':'prot-pomodoro'});
T('prot-cronometro',{'Iniciar':'prot-cronometro-andamento'});
T('prot-cronometro-andamento',{'Pausar':'prot-cronometro','Registrar tempo':'prot-destaques','Descartar':'prot-cronometro-descartar'});
T('prot-cronometro-descartar',{'Descartar':'prot-destaques'});
T('prot-volume',{'200 mL':'','300 mL':'','500 mL':''});
T('prot-insights',{'Hoje':'prot-destaques','Resumo semanal':'prot-semanal','Meditação':'prot-sono'});
T('prot-semanal',{'Prévia de compartilhamento':'prot-semanal-previa'});
T('prot-semanal-previa',{'Copiar resumo':'<'});

/* ---------- Protocolos: biblioteca e detalhe ---------- */
em('prot-biblioteca prot-modelo-sobre prot-excluir-deslizar',{'Hidratação no treino longo':'combo/protocolo','Widget de Protocolos':'prot-widget-opcoes','Criar protocolo':'prot-criar-1','Hidratação':'prot-detalhe',
  'Rotina do sono':'prot-detalhe-encerrado','Alongamento':'prot-excluir-deslizar','Sono melhor':'prot-modelo-sobre','Recuperação':'montar-inicio'});
T('prot-biblioteca-vazia',{'Criar protocolo':'prot-criar-1','Crie seu primeiro protocolo':'prot-criar-1'});
T('prot-biblioteca-falha',{'Tentar novamente':'prot-biblioteca'});
T('prot-modelo-sobre',{'Continuar':'prot-modelo-geral'});
T('prot-excluir-deslizar',{'Excluir':'prot-biblioteca'});
T('prot-widget-opcoes',{'Adicionar widget':'prot-widget-android'});
T('prot-widget-android',{'Abrir hoje':'prot-destaques'});
T('prot-suplementacao',{'Adicionar suplementação':'prot-criar-1-suplemento','Creatina':'prot-checkin','Vitamina D':'prot-excluir-supl-definitivo'});
T('prot-suplementacao-vazia',{'Adicionar suplementação':'prot-criar-1-suplemento'});
em('prot-detalhe prot-excluir-definitivo prot-excluir-supl-definitivo',{'Mais':'prot-menu-mais','Editar':'montar-habitos','Registrar':'prot-checkin'});
T('prot-detalhe-encerrado',{'Mais':'prot-menu-mais','Adotar como meu':'prot-detalhe'});
T('prot-excluir-definitivo',{'Excluir':'prot-biblioteca'});
T('prot-excluir-supl-definitivo',{'Excluir':'prot-suplementacao'});
T('prot-checkin',{'Editar protocolo':'montar-habitos','Excluir protocolo':'prot-excluir-definitivo','Salvar registros':'prot-detalhe'});

/* ---------- Protocolos: assistentes de criação ---------- */
T('prot-criar-1',{'Água':'prot-criar-2','Suplementação':'prot-criar-1-suplemento','Sono':'prot-modelo-personalizado','Meditação':'prot-modelo-geral','Fechar':'<'});
T('prot-criar-1-suplemento',{'Continuar':'prot-criar-3'});
em('prot-criar-2 prot-outro-volume prot-descartar-rascunho',{'Tamanho do copo':'prot-outro-volume','Continuar':'prot-criar-3'});
T('prot-criar-2',{'Fechar':'prot-descartar-rascunho'});
T('prot-outro-volume',{'Confirmar':'<'});
T('prot-descartar-rascunho',{'Descartar':'prot-biblioteca','Continuar editando':'<'});
T('prot-criar-3',{'Por intervalo':'prot-criar-3-intervalo','Adicionar horário':'prot-editor-agua','Continuar':'prot-criar-4'});
T('prot-criar-3-intervalo',{'Horários específicos':'prot-criar-3','Continuar':'prot-criar-4'});
T('prot-criar-4',{'Criar protocolo':'prot-suplementacao'});
T('prot-editor-agua',{'Criar':'prot-biblioteca'});
T('prot-modelo-geral',{'23/12/2026':'prot-modelo-data','Semanal':'prot-modelo-personalizado','Continuar':'prot-modelo-etapas'});
T('prot-modelo-personalizado',{'Personalizado':'prot-modelo-geral','Continuar':'prot-modelo-etapas'});
em('prot-modelo-etapas prot-modelo-etapa-acoes',{'Intervalo':'prot-modelo-etapas-intervalo','Ações da etapa':'prot-modelo-etapa-acoes','Continuar':'prot-modelo-revisar'});
T('prot-modelo-etapas-intervalo',{'Horários':'prot-modelo-etapas','Adicionar horários do intervalo':'prot-modelo-etapas','Continuar':'prot-modelo-revisar'});
T('prot-modelo-etapa-acoes',{'Duplicar':'prot-modelo-etapas','Excluir':'prot-modelo-etapas'});
T('prot-modelo-revisar',{'Criar protocolo':'prot-biblioteca'});
T('prot-modelo-data',{'OK':'<'});

/* ---------- Montar protocolo ---------- */
T('montar-inicio',{'Criar do zero':'montar-detalhes','Criar com IA':'@ia','Rotina de sono':'montar-habitos','Hidratação':'montar-habitos','Manhã sem pressa':'montar-revisao-problemas',
  'Rotina da noite':'montar-revisao','Plano antigo':'montar-restaurar','Recuperação — Studio Norte':'montar-compartilhar'});
T('montar-inicio-falha',{'Tentar novamente':'montar-inicio'});
em('montar-detalhes montar-fase',{'Adicionar fase':'montar-fase','Adaptação':'montar-fase','Continuar':'montar-habitos','Salvar rascunho':'montar-inicio'});
T('montar-fase',{'Salvar':'<'});
em('montar-habitos montar-habito-menu montar-catalogo',{'Adicionar hábito':'montar-catalogo','Mais':'montar-habito-menu','Meditação':'montar-habito-editor','Água':'montar-habito-editor',
  'Descartar rascunho':'montar-inicio','Continuar':'montar-revisao','Salvar rascunho':'montar-inicio'});
T('montar-habito-menu',{'Duplicar':'montar-habitos','Mover para cima':'montar-habitos','Mover para baixo':'montar-habitos','Remover hábito':'montar-habitos'});
T('montar-catalogo',{'Meditação':'montar-habito-editor','Respiração':'montar-habito-editor','Água':'montar-habito-editor','Personalizado':'montar-habito-editor'});
T('montar-habito-editor',{'Avançado':'montar-encadear','Salvar':'montar-habitos'});
T('montar-encadear',{'Depois de concluir':'montar-encadear-dormir','Salvar':'montar-habito-editor','Sem dependência':'montar-habito-editor'});
T('montar-encadear-dormir',{'Depois de concluir':'montar-encadear','Salvar':'montar-habito-editor'});
T('montar-revisao',{'Salvar na biblioteca':'montar-compartilhar'});
T('montar-revisao-problemas',{'Editar':'montar-habito-editor','Tentar novamente':'montar-revisao','Salvar na biblioteca':'montar-compartilhar'});
T('montar-compartilhar',{'Studio Norte':'montar-adesao','Aplicar ao calendário':'montar-aplicar-data'});
T('montar-aplicar-data',{'OK':'montar-revisao-aplicado'});
em('montar-revisao-aplicado montar-encerrar-agenda montar-reagendar',{'Reagendar':'montar-reagendar','Encerrar agenda':'montar-encerrar-agenda','Editar':'montar-detalhes',
  'Duplicar':'montar-inicio','Arquivar protocolo':'montar-arquivar','Ver no calendário':'prot-destaques'});
T('montar-reagendar',{'Reagendar':'montar-revisao-aplicado'});
T('montar-encerrar-agenda',{'Encerrar agenda':'montar-inicio'});
T('montar-arquivar',{'Confirmar arquivamento':'montar-restaurar','Aplicar ao calendário':'montar-aplicar-data','Editar':'montar-detalhes'});
T('montar-restaurar',{'Restaurar protocolo':'montar-inicio','Duplicar':'montar-inicio'});

/* ---------- Saúde ---------- */
/* as três abas trocam no lugar (shell.js não empilha a troca) */
const HABAS='saude-resumo saude-conectar saude-acesso-negado saude-sem-medicoes saude-falha saude-indicador saude-fontes saude-historico saude-historico-exame saude-historico-sem-registro saude-historico-vazio';
em(HABAS,{'Novo registro de saúde':'saude-novo'});
em(HABAS.replace('saude-fontes','').split(' ').filter(x=>x&&!x.startsWith('saude-historico')).join(' '),{'Resumo':'','Histórico':'saude-historico','Fontes':'saude-fontes'});
em('saude-historico saude-historico-exame saude-historico-sem-registro saude-historico-vazio',{'Resumo':'saude-resumo','Histórico':'','Fontes':'saude-fontes'});
em('saude-resumo saude-indicador',{'Supino reto':'saude-exercicio','Agachamento':'saude-exercicio','Ver tudo':'saude-historico','Consulta de rotina':'saude-registro',
  'Peso: 64,2 kg':'saude-registro','FC em repouso':'saude-indicador','Passos':'saude-indicador','Peso':'saude-indicador'});
em('saude-historico saude-historico-exame',{'Responder anamnese':'@sau:Anamnese','Hemograma completo':'saude-registro','Ultrassom do ombro':'saude-registro','Todos':'saude-historico','Exame':'saude-historico-exame','Lesão':'saude-historico-sem-registro'});
T('saude-historico',{'Avaliação de novembro':'saude-registro','Cansaço no fim da tarde':'saude-registro','Alergia a amendoim':'saude-registro','Fisioterapia do ombro':'saude-registro'});
em('saude-historico-sem-registro',{'Responder anamnese':'@sau:Anamnese','Todos':'saude-historico','Exame':'saude-historico-exame','Adicionar registro':'saude-novo'});
T('saude-historico-vazio',{'Adicionar primeiro registro':'saude-novo'});
for(const t of ['Alergia','Avaliação física','Medidas do corpo','Cirurgias','Exame','Lesão','Outro','Sensação','Tratamentos'])T('saude-novo',{[t]:'@sau:Detalhes do registro'});
ROTA('@sau',{'Voltar à ficha de saúde':'<'});
T('saude-conectar',{'Conectar Apple Saúde':'saude-resumo'});
T('saude-acesso-negado',{'Revisar acesso':'saude-fontes'});
T('saude-sem-medicoes',{'Gerenciar fontes':'saude-fontes'});
T('saude-falha',{'Tentar novamente':'saude-resumo'});
T('saude-fontes',{'Resumo':'saude-resumo','Histórico':'saude-historico','Fontes':'','Apple Saúde':'saude-protocolos',
  'Health Connect':'saude-conectar','Apple Watch':'watch-hoje','Integrações':'saude-protocolos'});
T('saude-registro',{'Histórico de versões':'saude-versoes','Excluir registro':'saude-excluir-registro','Corrigir informação':'@sau:Detalhes do registro'});
T('saude-excluir-registro',{'Excluir':'saude-historico'});

/* ---------- Relatórios e formulários ---------- */
T('relatorios',{'Relatório mensal':'relatorio','Avaliação trimestral':'relatorio'});
T('formularios',{'Acompanhamento semanal':'form-inicio','Check-in de dezembro':'form-perguntas','Todos':'formularios-vazio'});
T('formularios-vazio',{'Pendentes':'formularios'});
T('form-inicio',{'Continuar':'form-perguntas','Ver devolutiva':'form-devolutiva','Salvar rascunho':'formularios'});
em('form-perguntas form-perguntas-erro',{'Continuar':'form-fotos-anexos','Salvar rascunho':'formularios','Voltar':'form-sair'});
T('form-sair',{'Salvar rascunho':'formularios','Sair sem salvar':'formularios','Continuar respondendo':'form-perguntas'});
T('form-sair-falha',{'Tentar novamente':'formularios','Continuar respondendo':'form-perguntas'});
T('form-fotos-anexos',{'Selecionar fotos de progresso':'form-fotos','Continuar':'form-revisar','Salvar rascunho':'formularios'});
em('form-fotos form-fotos-vazio',{'Salvar':'<'});
T('form-revisar',{'Enviar respostas':'form-enviado','Salvar rascunho':'formularios'});
T('form-enviado',{'Fechar':'formularios'});

/* ---------- Integrações ---------- */
T('saude-protocolos',{'Strava':'strava-erro','Polar':'polar-erro','Oura e WHOOP':'oura-whoop','Salvar e sincronizar':'saude-fontes'});
em('oura-whoop oura-whoop-vazio',{'Desconectar':'oura-whoop-desconectar','Consultar medições':'oura-whoop-vazio'});
T('oura-whoop-vazio',{'Consultar medições':'oura-whoop'});
T('oura-whoop-desconectar',{'Desconectar':'saude-protocolos'});

/* ---------- Apple Watch e Live Activity ---------- */
em('watch-hoje watch-sincronizando watch-revisar',{'Conexões':'watch-conexoes'});
em('watch-hoje watch-sincronizando',{'Treino livre':'watch-treino-livre','Biblioteca':'watch-biblioteca','Protocolos':'watch-protocolos'});
T('watch-hoje',{'Treino A':'watch-previa'});
T('watch-sincronizando',{'Ativar Saúde':'watch-conectar-saude'});
T('watch-erro',{'OK':'watch-revisar'});
T('watch-biblioteca',{'Treino A':'watch-previa','Treino B':'watch-previa','Rodagem leve':'watch-previa'});
T('watch-treino-livre',{'Corrida':'watch-metricas','Caminhada':'watch-metricas','Ciclismo':'watch-metricas','Musculação':'watch-etapa'});
T('watch-previa',{'Iniciar treino':'watch-conectar-saude'});
T('watch-protocolos',{'Marcar feito':'watch-protocolos','Ver mais':'@pro'});
T('watch-interrompido',{'Salvar parcial':'watch-concluido','Descartar':'watch-descartar'});
T('watch-descartar',{'Descartar treino':'watch-hoje'});
T('watch-revisar',{'Revisar treino':'watch-interrompido','Retomar':'watch-metricas'});
T('watch-conectar-saude',{'Tentar novamente':'watch-etapa','Continuar sem Saúde':'watch-metricas'});
/* Linhas e números do relógio são <div> nas telas: estes toques só valem quando tiverem role="button".
   Deslizar entre as páginas do treino vira toque no número principal. */
T('watch-metricas',{'Treino A':'watch-coracao'});
T('watch-coracao',{'BPM':'watch-voltas'});
T('watch-voltas',{'Distância da volta':'watch-volta-concluida'});
T('watch-volta-concluida',{'KM 3':'watch-etapa'});
T('watch-etapa',{'Concluir':'watch-descanso','ETAPA 3':'watch-progresso'});
T('watch-descanso',{'Retomar':'watch-etapa','Pular':'watch-controles'});
T('watch-progresso',{'PROGRESSO':'watch-controles'});
T('watch-controles',{'Etapa anterior':'watch-etapa','Próxima etapa':'watch-etapa','Pausar treino':'watch-espelho','Início':'watch-revisar','Encerrar':'watch-encerrar'});
T('watch-encerrar',{'Encerrar e salvar':'watch-concluido','Continuar treino':'watch-etapa'});
T('watch-concluido',{'Voltar ao início':'watch-hoje'});
T('watch-saude-indisponivel',{'Entendi':'watch-metricas'});
T('watch-acesso',{'Voltar':'watch-hoje'});
})();

ROTA('@pro',{'desempenho':'meufit/prot-insights','editar':'meufit/prot-destaques-escolher','adicionar hábito':'meufit/montar-inicio','explorar modelos':'meufit/prot-biblioteca','criar com ia':'@ia'});
