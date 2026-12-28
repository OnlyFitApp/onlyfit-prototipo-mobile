/* Toques da área negocios. Formato em base.js. */
(()=>{
/* "de" e destino sem barra são desta área; T aceita várias telas separadas por espaço. */
const d=v=>!v||v==='<'||v.startsWith('@')||v.includes('/')?v:'negocios/'+v;
const map=m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,d(v)]));
const T=(ids,m)=>ids.split(' ').forEach(i=>ROTA('negocios/'+i,map(m)));
const MEUS='@cfg:Meus negócios',FIN='@cfg:Financeiro';

/* ---------- Entradas pelas telas principais ---------- */
ROTA('@cfg',map({
  /* meus negócios: o negócio abre o painel do dono aprovado */
  'Reis Treinamento':'visao-geral','Reis Online':'publicacao-rascunho','Estúdio Passada':'visao-geral','Novo negócio':'novo-negocio',
  'Conta profissional':'ativar-antes','CPF':'cpf','Modalidade':'prof-especialidades',
  /* negócio e equipe (botões sem ação no app.html) */
  'Pedidos para enviar':'pedidos','Pedidos':'pedidos',
  'Responder Sofia Neves':'tarefa-nova','Renovar plano de Joana Vidal':'tarefa-preenchida','Tarefas':'painel-agenda',
  'Consultoria de força':'complementos-entrada','Joana Vidal':'membro','Histórico da equipe':'historico-equipe',
  'Formulário de acompanhamento':'formularios','Dados do negócio':'editar-negocio','Integrações':'erp-lista',
  'Ferramentas do Business':'ferramentas','Prazos e lembretes':'lembretes',
  'Assinantes':'painel-clientes','Contato':'contatos','Protocolo':'ativar-protocolo','Dieta':'ativar-dieta','Editar':'ativar-dieta'
}));
ROTA('@emp',map({'Negócios':'visao-geral','Time da empresa':'equipe'}));

/* ---------- Negócios ---------- */
const ABAS='neg-carregando neg-erro neg-vazio neg-indisponivel neg-permissao-erro';
T(ABAS,{'Próprios':MEUS,'De terceiros':'@cfg:Negócios de terceiros'});
T('neg-erro neg-permissao-erro',{'Tentar novamente':MEUS});
T('neg-vazio',{'Novo negócio':'novo-negocio'});
T('neg-permissao-erro',{'Studio Norte':'visao-geral'});

const NOVO='novo-negocio novo-negocio-vazio novo-negocio-erros novo-negocio-documento novo-negocio-contrato';
T(NOVO,{'Treinamento':'novo-negocio-nicho','🇵🇹 Portugal':'pais-negocio'});
T('novo-negocio novo-negocio-vazio novo-negocio-erros novo-negocio-documento',{'Ler contrato em PDF':'ofertas/pdf'});
T('novo-negocio',{'Adicionar logo *':'novo-negocio-documento','Li e aceito o contrato de negócios.':'novo-negocio-vazio','Criar negócio':'publicacao-rascunho','Nome do negócio *':'novo-negocio-erros'});
T('novo-negocio-vazio',{'Li e aceito o contrato de negócios.':'novo-negocio'});
T('novo-negocio-erros',{'Criar negócio':'publicacao-rascunho'});
T('novo-negocio-documento',{'Cadastrar':'cpf','Criar negócio':'publicacao-rascunho'});
T('novo-negocio-contrato',{'Tentar novamente':'novo-negocio'});
T('novo-negocio-nicho',{'Nutrição':'<','Saúde':'<','Moda fitness':'<','Suplementos':'<','Treinamento':'<'});
T('pais-negocio',{'Criar negócio':'publicacao-rascunho'});

T('editar-negocio editar-negocio-sem-imagem editar-negocio-erro',{'Salvar':'negocio-atualizado','WhatsApp do negócio':'whatsapp-desconectado'});
T('editar-negocio',{'Trocar imagem':'editar-negocio-sem-imagem'});
T('editar-negocio-sem-imagem',{'Adicionar imagem':'ofertas/capa-recorte'});
T('negocio-atualizado',{'Opções do negócio':'opcoes-negocio','WhatsApp do negócio':'whatsapp-desconectado','Salvar':''});
T('opcoes-negocio',{'Pausar negócio':'pausar-negocio','Arquivar negócio':'arquivar-negocio','Excluir negócio':'excluir-negocio'});
T('opcoes-negocio-arquivado',{'Restaurar negócio':'restaurar-negocio','Excluir negócio':'excluir-negocio'});
T('pausar-negocio',{'Pausar negócio':'publicacao-pausado'});
T('arquivar-negocio',{'Arquivar negócio':'publicacao-arquivado'});
T('restaurar-negocio',{'Restaurar negócio':'publicacao-publicado'});
T('excluir-negocio',{'Excluir negócio':MEUS});
T('espaco-erro',{'Voltar aos negócios':MEUS});
T('perfil-negocio-erro',{'Tentar novamente':'publicacao-publicado'});
T('perfil-negocio-indisponivel',{'Voltar ao início':'@my'});

/* ---------- Painel do dono ---------- */
const PUB='publicacao-rascunho publicacao-verificado publicacao-pausado publicacao-publicado publicacao-arquivado publicacao-suspenso publicacao-nao-dono publicacao-erro';
const INICIO='visao-geral visao-geral-periodo visao-geral-carregando visao-geral-erro visao-geral-sem-receita '+PUB;
const PAINEL=INICIO+' painel-clientes painel-leads painel-ficha painel-agenda painel-ofertas-aba painel-ofertas-vazio painel-ofertas-apoio painel-mais anuncios-oferta anuncios-oferta-vazio';
/* barra de topo e barra de baixo do painel */
T(PAINEL,{'Área profissional':'trocar-area','Perfil':'@perf','Início':'visao-geral','Ofertas':'painel-ofertas-aba','Mais':'painel-mais'});
T(PAINEL.split(' ').filter(i=>i!=='painel-ofertas-apoio').join(' '),{'Clientes':'painel-clientes'});
T(PAINEL.split(' ').filter(i=>i!=='painel-ofertas-apoio'&&i!=='painel-ficha').join(' '),{'Agenda':'painel-agenda'});
T(INICIO,{'Dezembro':'visao-geral','Últimos 7 dias':'visao-geral-periodo','Últimos 30 dias':'visao-geral'});
T('visao-geral visao-geral-periodo visao-geral-carregando visao-geral-erro visao-geral-sem-receita',{'Enviar ajuste de treino':'revisao','Primeiros contatos pendentes':'painel-leads','Revisar treino':'painel-ficha'});
T('trocar-area',{'Área pessoal':'@perf','Área profissional':'<'});
T('visao-geral-erro visao-geral-sem-receita',{'Tentar novamente':'visao-geral'});
T('publicacao-rascunho publicacao-verificado publicacao-erro',{'Publicar negócio':'publicacao-publicado'});
T('publicacao-pausado',{'Reativar negócio':'publicacao-publicado'});
T('publicacao-arquivado',{'Negócio arquivado':'opcoes-negocio-arquivado'});
T('publicacao-rascunho',{'Negócio em rascunho':'editar-negocio'});
T('publicacao-publicado',{'Ativa':'editar-negocio'});

T('painel-clientes painel-leads',{'Leads':'painel-leads','Todas as ofertas':'painel-ofertas'});
T('painel-clientes',{'4':'painel-agenda','2':'revisoes','3':'contatos','Caio Prado':'painel-ficha','Ana Beltrão':'painel-ficha'});
T('painel-ofertas',{'Consultoria de força':'<','Consultoria de corrida':'<','Todas as ofertas':'<'});
T('painel-leads',{'Contatos':'contatos','Bianca Torres':'contato-detalhe','Diego Ramos':'contato-detalhe'});
T('painel-ficha',{'Acompanhamento':'revisao','Formulários':'formularios-enviar-lista','Respostas aos formulários':'respostas','Fotos de progresso':'fotos','Relatórios de evolução':'relatorio-aluno','Agenda':'tarefa-nova','Planos de ação':'planos','Revisões':'revisoes','Contrato e prazos':'contrato','Notas internas':'notas','Consultoria de força':'vendas'});
T('painel-agenda',{'Revisões':'revisoes-agenda','Ligar para Caio Prado':'tarefa-preenchida'});
T('painel-ofertas-aba painel-ofertas-vazio',{'Criar Clube':'ofertas/preco-clube'});
T('painel-ofertas-aba',{'Nova oferta':'ofertas/criar-avulso','Consultoria de força':'ofertas/entrega-consultoria','Programa de 12 semanas':'ofertas/detalhes','Plano de corrida':'ofertas/publicar-pendencias'});
T('painel-ofertas-vazio',{'Nova oferta':'ofertas/criar-bloqueados'});
T('painel-ofertas-apoio',{'Consultoria de força':'ofertas/detalhes','Programa de 12 semanas':'ofertas/detalhes','Plano de corrida':'ofertas/detalhes'});
T('painel-mais',{'Vendas':'vendas','Financeiro':FIN,'Cupons da oferta':'cupons','Biblioteca de treinos':'importar-cartao','Biblioteca de protocolos':'ofertas/protocolos-selecionar','Formulário de acompanhamento':'formularios','Dados do negócio':'editar-negocio','Equipe':'equipe','Integrações':'erp-lista','Ferramentas do Business':'ferramentas','Prazos e lembretes':'lembretes'});

/* ---------- Equipe ---------- */
T('equipe',{'Marina Duarte':'membro','Rafael Moura':'membro','Convidar para a equipe':'convidar-equipe','Histórico da equipe':'historico-equipe'});
T('convidar-equipe',{'Enviar convite':'equipe'});
T('membro',{'Salvar':'equipe','Remover da equipe':'equipe'});
T('membro-salvando membro-erro',{'Salvar':'equipe','Remover da equipe':'equipe'});
T('historico-equipe',{'Paula Seixas · Entrou como o dono':'faixa-dono','Rafael Moura · Publicou um post':'membro'});
T('historico-erro',{'Tentar novamente':'historico-equipe'});
T('faixa-dono',{'Sair':'acesso-encerrado'});

/* ---------- Tarefas ---------- */
T('tarefa-nova',{'Título*':'tarefa-preenchida'});
T('tarefa-preenchida tarefa-erro',{'Salvar':'painel-agenda','Prazo':'tarefa-data'});
T('tarefa-data',{'Confirmar':'tarefa-hora'});
T('tarefa-hora',{'Confirmar':'tarefa-preenchida'});

/* ---------- Contatos ---------- */
const LISTA='contatos contatos-carregando contatos-vazio contatos-erro contatos-sem-acesso';
T(LISTA,{'Arquivados':'contatos-arquivados','Importar planilha':'importar-conferencia','Novo contato':'contato-novo'});
T('contatos',{'Bianca Torres':'contato-detalhe','Diego Ramos':'contato-detalhe'});
T('contatos-erro',{'Tentar novamente':'contatos'});
T('contatos-arquivados',{'Ativos':'contatos','Gustavo Leme':'contato-restaurar','Carregar mais':''});
T('contato-novo',{'Nome':'contato-novo-preenchido','E-mail':'contato-novo-preenchido'});
T('contato-novo-preenchido',{'Salvar':'contato-detalhe'});
T('importar-conferencia',{'Oferta vinculada':'importar-oferta','Importar planilha':'importar-concluido'});
T('importar-oferta',{'Importar apenas contatos':'importar-conferencia','Consultoria de força':'importar-proposta','Consultoria de corrida':'importar-proposta'});
T('importar-proposta',{'Oferta vinculada':'importar-oferta','Importar planilha':'importar-progresso'});
T('importar-progresso',{'Bianca Torres':'importar-concluido'});
T('importar-falha',{'Tentar novamente':'importar-progresso'});
T('importar-concluido',{'Confirmar':'contatos'});
const DET='contato-detalhe contato-detalhe-historico contato-detalhe-compra contato-detalhe-cliente';
T(DET,{'Atualizar contato':'contato-atualizar','Arquivar':'contato-arquivar','Compartilhar oferta':'ofertas/link'});
T('contato-detalhe contato-detalhe-compra contato-detalhe-cliente',{'Histórico comercial':'contato-detalhe-historico'});
T('contato-detalhe-historico',{'Histórico comercial':'contato-detalhe'});
T('contato-detalhe-compra',{'Confirmar conversão':'confirmar-conversao'});
T('contato-detalhe-cliente',{'Nova negociação':'nova-negociacao'});
T('contato-detalhe-erro',{'Tentar novamente':'contato-detalhe'});
T('contato-atualizar',{'Contato feito':'contato-etapa','Próximo contato':'contato-data','Salvar':'contato-detalhe-compra'});
T('contato-etapa',{'Proposta enviada':'contato-proposta-sem-oferta','Novo contato':'contato-atualizar','Contato feito':'contato-atualizar','Encerrado':'contato-atualizar'});
T('contato-data',{'Confirmar':'contato-hora'});
T('contato-hora',{'Confirmar':'contato-atualizar'});
T('contato-proposta-sem-oferta',{'Salvar':'contato-detalhe'});
T('contato-conflito',{'Atualizar informações':'contato-atualizar'});
T('contato-arquivar',{'Arquivar':'contatos-arquivados'});
T('contato-restaurar',{'Restaurar':'contatos'});
T('confirmar-conversao',{'Confirmar conversão':'contato-detalhe-cliente'});
T('nova-negociacao',{'Confirmar':'contato-detalhe'});

/* ---------- Formulários ---------- */
T('formularios formularios-carregando formularios-vazio formularios-erro',{'Criar':'formulario-novo'});
T('formularios',{'Anamnese inicial':'formulario-editar','Check-in semanal':'formulario-editar-check'});
T('formularios-erro',{'Tentar novamente':'formularios'});
T('formularios-enviar-lista',{'Envios recorrentes':'recorrentes','Anamnese inicial':'formulario-enviar','Check-in semanal':'formulario-enviar'});
T('formulario-enviar',{'Enviar':'respostas','Programar envio recorrente':'recorrencia-programar'});
T('formulario-enviar-erro',{'Enviar':'respostas','Tentar novamente':'formulario-enviar','Programar envio recorrente':'recorrencia-programar'});
T('formulario-novo',{'Anamnese':'formulario-finalidade','Nova pergunta':'pergunta-nova','Salvar rascunho':'formulario-editar'});
T('formulario-editar formulario-editar-check',{'Nova pergunta':'pergunta-nova','Publicar':'formularios-enviar-lista','Salvar rascunho':'formularios'});
T('formulario-finalidade',{'Acompanhamento':'formulario-editar-check','Anamnese':'<'});
T('pergunta-nova',{'Texto*':'pergunta-tipo','Concluir':'<'});
T('pergunta-tipo',{'Texto livre':'<','Sim ou não':'<','Escolha única':'pergunta-opcoes','Múltipla escolha':'pergunta-opcoes','Escala':'pergunta-escala','Escolher data':'<','Número':'<','Avaliação por item':'<'});
T('pergunta-opcoes pergunta-escala',{'Concluir':'formulario-editar-check'});
T('respostas',{'Check-in semanal':'resposta','Anamnese inicial':'resposta-anexos','Carregar mais':''});
T('respostas-erro',{'Tentar novamente':'respostas'});
T('resposta',{'Abrir revisão':'revisao-abrir','Revisar':'devolutiva-escrever','Como foi sua semana?':'comparar-fechado','Observações':'resposta-fotos'});
T('resposta-erro',{'Tentar novamente':'resposta'});
T('resposta-anexos resposta-anexo-erro',{'exame-dezembro.pdf':'ofertas/pdf','refeicao.jpg':'ofertas/imagem'});
T('resposta-fotos',{'Frente':'fotos','Lado esquerdo':'fotos'});
T('devolutiva-escrever',{'Enviar devolutiva':'devolutiva-confirmar'});
T('devolutiva-confirmar',{'Enviar devolutiva':'devolutiva-enviada'});
T('comparar-fechado',{'Comparar respostas':'comparar'});
T('comparar comparar-fotos comparar-incompativel',{'Resposta anterior':'comparar-anterior'});
T('comparar',{'Frente':'comparar-fotos'});
T('comparar-anterior',{'15/12/2026':'comparar','08/12/2026':'comparar','01/12/2026':'comparar'});
T('comparar-erro',{'Tentar novamente':'comparar'});
T('recorrentes',{'Check-in semanal':'recorrencia-cancelar'});
T('recorrentes-erro',{'Tentar novamente':'recorrentes'});
T('recorrencia-cancelar',{'Cancelar recorrência':'recorrentes'});
T('recorrencia-programar',{'Primeiro envio*':'recorrencia-data','Prazo para responder (horas)*':'prazo-resposta','Salvar alterações':'recorrentes'});
T('recorrencia-data',{'Confirmar':'recorrencia-hora'});
T('recorrencia-hora',{'Confirmar':'recorrencia-programar'});
T('recorrencia-erro',{'Tentar novamente':'recorrencia-programar','Salvar alterações':'recorrentes'});
T('prazo-resposta prazo-resposta-conflito',{'Salvar':'<','Restaurar prazo herdado':'prazo-resposta'});
T('prazo-resposta-erro prazo-resposta-conflito',{'Tentar novamente':'prazo-resposta'});

/* ---------- Planos de ação ---------- */
T('planos planos-vazio planos-carregando planos-erro',{'Novo plano de ação':'plano-novo'});
T('planos',{'Voltar a correr 5 km':'plano','Dormir 7 horas':'plano'});
T('planos-erro',{'Tentar novamente':'planos'});
T('plano plano-erro',{'Compartilhar':'plano-compartilhar','Prazo':'plano-revisoes'});
T('plano-compartilhar',{'Compartilhar':'plano-compartilhado'});
T('plano-compartilhado',{'Revisões do plano':'plano-revisoes'});
T('plano-novo',{'Título':'plano-novo-preenchido'});
T('plano-novo-preenchido plano-novo-erro',{'Prazo':'plano-data','Salvar alterações':'plano'});
T('plano-data',{'Confirmar':'plano-novo-preenchido'});
T('plano-revisoes plano-revisoes-vazio',{'Registrar revisão':'plano-revisao-nova'});
T('plano-revisoes-erro',{'Tentar novamente':'plano-revisoes'});
T('plano-revisao-nova plano-revisao-erro',{'Salvar':'plano-revisoes'});

/* ---------- Revisões ---------- */
T('revisoes revisoes-concluidas revisoes-vazio revisoes-carregando revisoes-erro',{'Em aberto':'revisoes','Concluídas':'revisoes-concluidas','Abrir revisão':'revisao-abrir'});
T('revisoes',{'Treino':'revisao','Dieta':'revisao','Protocolo':'revisao'});
T('revisoes-concluidas',{'Treino':'revisao-concluida'});
T('revisoes-erro',{'Tentar novamente':'revisoes'});
T('revisao revisao-carregando revisao-erro revisao-falha revisao-concluida',{'Caio Prado':'painel-ficha','Formulário de acompanhamento':'resposta'});
T('revisao revisao-falha',{'Responsável':'revisao-responsavel','Responsável atribuído':'revisao-responsavel','Entregar revisão':'revisao-entregar','Abrir revisão':'revisao-abrir'});
T('revisao-concluida',{'Reabrir pedido':'revisao-reabrir','Abrir revisão':'revisao-abrir'});
T('revisao-erro',{'Tentar novamente':'revisao'});
T('revisao-responsavel',{'Eu':'<','Rafael Moura':'<','Paula Seixas':'<'});
T('revisao-entregar',{'Força A/B · 8 semanas':'revisao-entregar-data','Pernas e glúteos':'revisao-entregar-data','Retorno progressivo':'revisao-entregar-data'});
T('revisao-entregar-data',{'Confirmar':'revisao-concluida'});
T('revisao-abrir revisao-abrir-erro',{'Prazo':'revisao-abrir-data','Abrir revisão':'revisoes','Check-in semanal':'resposta'});
T('revisao-abrir-data',{'Confirmar':'revisao-abrir-hora'});
T('revisao-abrir-hora',{'Confirmar':'revisao-abrir'});
T('revisoes-agenda revisoes-agenda-vazio revisoes-agenda-carregando revisoes-agenda-erro',{'quinta-feira, 24 de dezembro de 2026':'revisoes-agenda-dia'});
T('revisoes-agenda',{'Caio Prado':'revisao','Ana Beltrão':'revisao','Bianca Torres':'revisao'});
T('revisoes-agenda-dia',{'Confirmar':'revisoes-agenda'});
T('revisoes-agenda-erro',{'Tentar novamente':'revisoes-agenda'});
T('revisao-reabrir revisao-reabrir-erro',{'Reabrir pedido':'revisoes'});

/* ---------- Contrato e parcelas ---------- */
const CONTR='contrato contrato-atraso contrato-encerrado pausa-secao renovacao-pendente renovacao-aceita renovacao-recusada renovacao-confirmada';
T(CONTR,{'Prazo de resposta':'prazo-resposta','Parcelas externas':'parcelas'});
T('contrato',{'Acompanhamento ativo':'pausar','Propor renovação':'renovacao-propor'});
T('contrato-atraso',{'Pagamento pendente':'parcelas'});
T('contrato-erro',{'Tentar novamente':'contrato'});
T('pausa-secao',{'Acompanhamento pausado':'retomar','Propor renovação':'renovacao-propor'});
T('pausar pausar-erro',{'Pausar até':'pausar-data','Confirmar':'pausa-secao'});
T('pausar-data',{'24':'pausar'});
T('retomar',{'Confirmar':'contrato'});
T('renovacao-propor',{'Confirmar':'renovacao-pendente'});
T('renovacao-erro',{'Confirmar':'renovacao-pendente'});
T('renovacao-pendente',{'Proposta de renovação':'renovacao-aceita'});
T('renovacao-aceita',{'Proposta de renovação':'renovacao-confirmada'});
T('renovacao-recusada',{'Propor renovação':'renovacao-propor'});
T('parcelas',{'Parcela 1 de 3':'parcela-recebida','Parcela 2 de 3':'parcela-pendente','Parcela 0':'parcela-revertida','Registrar parcela':'parcela-nova'});
T('parcelas-vazio parcelas-carregando',{'Registrar parcela':'parcela-nova'});
T('parcelas-erro parcela-detalhe-erro',{'Tentar novamente':'parcelas'});
T('parcela-pendente',{'Registrar recebimento':'parcela-receber'});
T('parcela-recebida',{'Reverter registro':'parcela-reverter'});
T('parcela-nova parcela-form-erro',{'Vencimento':'parcela-data','Confirmar':'parcelas'});
T('parcela-data',{'24':'parcela-nova'});
T('parcela-receber',{'Confirmar':'parcela-recebida'});
T('parcela-reverter',{'Confirmar':'parcela-revertida'});

/* ---------- Notas, fotos e lembretes ---------- */
T('notas notas-vazio',{'Adicionar nota':'nota-nova'});
T('nota-nova nota-erro',{'Salvar':'notas'});
T('notas-erro',{'Tentar novamente':'notas'});
T('fotos-erro',{'Tentar novamente':'fotos'});
T('lembretes-erro',{'Tentar novamente':'lembretes'});
T('lembretes-mudou',{'Tentar novamente':'lembretes'});

/* ---------- Atendimentos ---------- */
T('ativar-dieta ativar-protocolo',{'Confirmar':'<'});
T('time-entrega',{'Rafael Moura':'atender-acesso','Paula Seixas':'atender-acesso','Convidar para atender':'atender-convidar'});
T('atender-convidar',{'Convidar para atender':'time-entrega'});
T('atender-acesso',{'Salvar':'time-entrega','Remover do time':'time-entrega'});

/* ---------- Vendas e pedidos ---------- */
const VEND='vendas vendas-periodo vendas-filtro-situacao vendas-vazio vendas-carregando vendas-erro';
T(VEND,{'Filtrar':'vendas-filtros','Todas':'vendas','Pendente':'vendas-filtro-situacao','Confirmado':'vendas-filtro-situacao','Falhou':'vendas-filtro-situacao','Cancelado':'vendas-filtro-situacao','Estornado':'vendas-filtro-situacao'});
T('vendas vendas-periodo',{'Consultoria de força':'venda-entrega','Kit elásticos':'venda-entrega-fisica','Plano de 8 semanas':'venda-entrega-sem'});
T('vendas-filtro-situacao',{'Kit elásticos':'venda-entrega-fisica'});
T('vendas-periodo',{'Limpar':'vendas','01/12/2026 – 23/12/2026':'vendas-escolher-periodo'});
T('vendas-erro',{'Tentar novamente':'vendas'});
T('vendas-filtros',{'Todas as ofertas':'vendas-filtro-oferta','Período':'vendas-escolher-periodo'});
T('vendas-filtro-oferta',{'Consultoria de força':'vendas','Kit elásticos':'vendas','Plano de 8 semanas':'vendas','Todas as ofertas':'vendas'});
T('vendas-escolher-periodo',{'Salvar':'vendas-periodo'});
T('venda-entrega venda-entrega-recuperada venda-entrega-falha',{'Reprocessar':'venda-entrega-reprocessando'});
T('venda-entrega-reprocessando',{'Carregando':'venda-entrega-recuperada'});
T('venda-entrega-erro',{'Tentar novamente':'venda-entrega'});
T('venda-entrega-fisica',{'Expedição':'expedicao-enviar-vazio'});
T('pedidos',{'Kit elásticos · ×1':'expedicao-enviar-vazio','Garrafa térmica · ×2':'expedicao-entregar','Corda de pular · ×1':'expedicao-retirada-preparar','Ver mais':''});
T('pedidos-erro',{'Tentar novamente':'pedidos'});
T('expedicao-enviar-vazio',{'Código de rastreio*':'expedicao-enviar'});
T('expedicao-enviar expedicao-falha',{'Marcar como enviado':'expedicao-entregar'});
T('expedicao-entregar',{'Marcar como entregue':'pedidos'});
T('expedicao-retirada-preparar',{'Iniciar preparação':'expedicao-retirada'});
T('expedicao-retirada',{'Marcar pronto para retirada':'pedidos'});
T('expedicao-erro',{'Tentar novamente':'expedicao-enviar-vazio'});

/* ---------- Perfil profissional e ativação ---------- */
T('cpf cpf-erro nif',{'Salvar':'<'});
T('ativar-antes',{'Documentos profissionais':'ofertas/pdf','CPF':'cpf','Continuar':'ativar-vertical'});
T('ativar-vertical ativar-falha',{'Continuar':'ativar-pais'});
T('ativar-pais',{'🇵🇹':'nif','🇪🇸':'ativar-pais-indisponivel','Continuar':'ativar-conselho'});
T('ativar-pais-indisponivel',{'🇧🇷':'ativar-pais'});
T('ativar-conselho',{'Continuar':'ativar-embaixador'});
T('ativar-embaixador',{'Helena Prates':'ativar-sem-associado','Rafael Moura':'ativar-vinculo','Continuar':'ativar-negocio'});
T('ativar-sem-associado',{'Continuar':'ativar-negocio'});
T('ativar-vinculo',{'Continuar':'ativar-vinculo-pendente'});
T('ativar-vinculo-pendente ativar-vinculo-invalido',{'Verificar vínculo':'ativar-negocio'});
T('ativar-negocio',{'Criar negócio':'novo-negocio','Criar produto':'produto-editar','Concluir':'visao-geral'});
T('ativar-erro',{'Tentar novamente':'ativar-antes'});
T('prof-falha',{'Tentar novamente':'prof-especialidades'});

/* ---------- Produtos ---------- */
T('produtos',{'Kit elásticos':'produto-editar','Garrafa térmica':'produto-galeria-vazia','Importar do ERP':'erp-lista'});
T('produtos-vazio',{'Importar do ERP':'erp-lista'});
T('produtos-erro',{'Tentar novamente':'produtos'});
const PROD='produto-editar produto-galeria produto-galeria-vazia produto-entrega produto-entrega-vazia produto-invalido produto-negocio-nao-publicado produto-salvando produto-verificar-publicacao produto-verificar-alteracao produto-salvo';
T(PROD,{'Produto':'produto-editar','Galeria':'produto-galeria','Entrega':'produto-entrega','Mais ações':'produto-mais'});
T('produto-editar produto-invalido',{'Continuar':'produto-galeria','Preço (R$)*':'ofertas/previsao'});
T('produto-galeria produto-galeria-vazia',{'Adicionar foto':'ofertas/capa-recorte','Continuar':'produto-entrega'});
T('produto-entrega produto-negocio-nao-publicado produto-salvando produto-salvo',{'Adicionar estado':'produto-frete'});
T('produto-entrega produto-entrega-vazia produto-salvo',{'Colocar à venda':'produto-confirmar-venda','Salvar rascunho':'produto-salvo'});
T('produto-negocio-nao-publicado',{'Gerenciar negócio':'publicacao-rascunho'});
T('produto-verificar-publicacao',{'Verificar publicação':'produtos'});
T('produto-verificar-alteracao',{'Verificar alteração':'produto-salvo'});
T('produto-erro',{'Tentar novamente':'produto-editar'});
T('produto-mais',{'Pausar':'produto-pausar','Arquivar':'produto-arquivar'});
T('produto-pausar',{'Pausar':'produtos'});
T('produto-arquivar',{'Arquivar':'produtos'});
T('produto-restaurar',{'Restaurar':'produtos'});
T('produto-frete',{'SC':'produto-frete-estado'});
T('produto-frete produto-frete-erro',{'Salvar produto':'produto-salvo'});
T('produto-frete-estado',{'SC':'<','AC':'<','AL':'<','AM':'<','BA':'<','CE':'<','DF':'<'});
T('produto-confirmar-venda',{'Colocar à venda':'produtos'});

/* ---------- Importar conteúdo com IA ---------- */
T('importar-cartao',{'Converter com IA':'importar-origem'});
T('importar-fila importar-salvo importar-erro',{'Converter com IA':'importar-origem'});
T('importar-enviando',{'Converter com IA':'importar-fila'});
T('importar-fila',{'treino-12-semanas.pdf':'revisar-programa','dieta-caio.xlsx':'revisar-dieta','protocolo.pdf':'revisar-protocolo','forca-iniciante.pdf':'revisar-treino','Revisar conteúdo':'revisar-treino'});
T('importar-origem importar-origem-erro',{'Arquivo de origem':'importar-origem-arquivo','Programa de treino':'importar-origem-tipo'});
T('importar-origem-arquivo importar-origem-oferta',{'Converter com IA':'importar-enviando','Programa de treino':'importar-origem-tipo'});
T('importar-origem-tipo',{'Treino':'<','Programa de treino':'<','Dieta':'<','Protocolo':'<'});
T('revisar-treino revisar-dieta revisar-protocolo revisar-erro revisar-salvando',{'Salvar na biblioteca':'ofertas/biblioteca'});
T('revisar-programa',{'Selecione':'revisar-escolher','Salvar e incluir na oferta':'ofertas/materiais'});
T('revisar-escolher',{'Segunda':'<','Terça':'<','Quarta':'<','Quinta':'<','Sexta':'<','Sábado':'<','Domingo':'<'});

/* ---------- Integrações ---------- */
T('erp-lista',{'Bling':'erp-desconectado'});
T('erp-lista-carregando erp-lista-sem-acesso',{'Bling':''});
T('erp-lista-erro',{'Tentar novamente':'erp-lista'});
T('erp-lista-desconectado',{'Bling':'erp-desconectado'});
T('erp-lista-reconectar',{'Bling':'erp-reconectar'});
T('erp-desconectado',{'Conectar Bling':'erp-autorizando'});
T('erp-autorizando',{'Verificar conexão':'erp-conectado','Conectar Bling':''});
T('erp-reconectar',{'Reconectar':'erp-conectado','Desconectar':'erp-desconectar'});
T('erp-erro',{'Tentar novamente':'erp-conectado'});
T('erp-catalogo-carregando erp-catalogo-vazio erp-busca-vazia erp-catalogo-erro erp-indisponivel',{'Desconectar':'erp-desconectar'});
T('erp-busca-vazia erp-catalogo-erro',{'Atualizar catálogo':'erp-catalogo-carregando'});
T('erp-busca-vazia',{'Limpar':'erp-conectado'});
const ERP='erp-conectado erp-selecao erp-salvo erp-limite';
T(ERP,{'Editar produto':'produto-editar','Criar produto':'produto-editar','Desconectar':'erp-desconectar','Atualizar catálogo':'erp-catalogo-carregando'});
T('erp-conectado',{'Vendas no Bling':'bling-canal'});
T('erp-conectado erp-salvo',{'Selecionar Kit elásticos':'erp-selecao','Selecionar Garrafa térmica':'erp-selecao','Selecionar Luva de treino':'erp-selecao'});
T('erp-selecao',{'Selecionar Kit elásticos':'erp-tipo','Selecionar Luva de treino':'erp-limite','Salvar seleção':'erp-salvo','Descartar':'erp-descartar'});
T('erp-limite',{'Selecionar Luva de treino':'erp-selecao'});
T('erp-tipo',{'Produtos físicos':'erp-selecao','Suplementos':'erp-selecao'});
T('erp-descartar',{'Descartar':'erp-conectado'});
T('erp-desconectar',{'Desconectar':'erp-desconectado'});
T('bling-canal',{'Continuar':'bling-pedido','Pedido':'bling-pedido','Recebimento':'bling-recebimento'});
T('bling-pedido',{'Continuar':'bling-recebimento','Canal de venda':'bling-canal','Recebimento':'bling-recebimento'});
T('bling-recebimento bling-ativas bling-salva bling-reconectar',{'Canal de venda':'bling-canal','Pedido':'bling-pedido','Salvar configuração':'bling-salva'});
T('bling-ativas bling-salva',{'Desativar vendas':'bling-recebimento'});
T('bling-reconectar',{'Reconectar':'erp-reconectar'});
T('bling-erro',{'Tentar novamente':'bling-canal'});

/* ---------- Cupons ---------- */
T('cupons cupons-vazio cupons-carregando cupons-erro',{'Novo cupom':'cupom-novo'});
T('cupons',{'VERAO20':'cupom-editar','BEMVINDO':'cupom-editar','OUTUBRO':'cupom-editar','PRIMEIRO':'cupom-editar','TESTE':'cupom-editar','Carregar mais':''});
T('cupons-erro',{'Tentar de novo':'cupons'});
const CNOVO='cupom-novo cupom-fixo cupom-recorrente cupom-erros cupom-erro';
T(CNOVO,{'Criar cupom':'cupons','23/12/2026 · 09:00':'cupom-data','31/01/2027 · 23:59':'cupom-data'});
T('cupom-novo',{'Valor fixo':'cupom-fixo'});
T('cupom-fixo',{'Percentual':'cupom-novo','Consultoria de força':'cupom-recorrente'});
T('cupom-data',{'Confirmar':'cupom-hora'});
T('cupom-hora',{'Confirmar':'cupom-novo'});
T('cupom-editar cupom-simulando cupom-simulacao-erro',{'Salvar':'cupons'});

/* ---------- Complementos ---------- */
T('complementos-entrada',{'Cupons da oferta':'cupons','Complementos':'complementos','Afiliados':'afiliados-programa'});
T('complementos complementos-indisponivel',{'Adicionar':'bump-novo','Plano de 8 semanas':'bump-novo','Kit elásticos':'upsell-novo'});
T('complementos-vazio',{'Adicionar':'bump-novo'});
T('complementos-erro',{'Tentar de novo':'complementos'});
T('bump-novo upsell-novo bump-erros bump-sem-oferta bump-carregando',{'Salvar':'complementos'});

/* ---------- Afiliados ---------- */
T('afiliados-linha',{'Afiliados':'afiliados-programa'});
const PROG='afiliados-programa afiliados-programa-salvo';
T(PROG+' afiliados-desligado afiliados-fixo afiliados-programa-erro',{'Salvar':'afiliados-programa-salvo'});
T(PROG,{'Afiliados':'afiliados','Resultados':'resultados','Nova meta':'meta-nova','Meta de verão':'meta-editar','Valor fixo':'afiliados-fixo'});
T('afiliados-programa-salvo',{'Meta antiga':'metas'});
T('afiliados-fixo',{'% da sua parte':'afiliados-programa'});
const AFIL='afiliados afiliados-pedidos afiliados-vazio afiliados-carregando afiliados-erro';
T(AFIL,{'Todos':'afiliados','Pedidos':'afiliados-pedidos'});
T('afiliados',{'Lia Fontes':'afiliado-acoes-pedido','Otto Vidal':'afiliado-acoes-ativo','Nina Paz':'afiliado-acoes-suspenso','Aprovar':'afiliados','Recusar':'afiliados','Ver mais':''});
T('afiliados-pedidos',{'Aprovar todos':'afiliados','Aprovar':'afiliados','Recusar':'afiliados','Igor Lins':'afiliado-bloqueado'});
T('afiliados-erro',{'Tentar novamente':'afiliados'});
T('afiliado-acoes-ativo',{'Suspender':'afiliado-acoes-suspenso','Comissão própria':'comissao-propria','Encerrar':'afiliacao-encerrar'});
T('afiliado-acoes-suspenso',{'Reativar':'afiliados','Comissão própria':'comissao-propria','Encerrar':'afiliacao-encerrar'});
T('comissao-propria comissao-propria-erro',{'Salvar':'afiliados'});
T('comissao-propria',{'Voltar ao padrão':'afiliados'});
T('afiliacao-encerrar',{'Encerrar':'afiliados'});
T('resultados-erro',{'Tentar novamente':'resultados'});
T('metas',{'Nova meta':'meta-nova','Meta de verão':'meta-editar','Meta antiga':'meta-editar'});
T('meta-nova meta-erro',{'Salvar':'<'});
T('meta-editar',{'Salvar':'<','Remover':'metas'});

/* ---------- Ferramentas do Business ---------- */
T('ferramentas',{'IA profissional':'ia','Automações':'automacoes','WhatsApp do negócio':'whatsapp-desconectado','Anúncios no descanso':'anuncios','Relatórios de evolução':'relatorios'});
T('bus-erro',{'Tentar novamente':'ferramentas'});
T('bus-sem-plano ia-bloqueada',{'Ver os planos':'@pla'});
T('bus-limite',{'Aluno sem treinar':'automacao-ativar','Formulário não respondido':'automacao-formulario'});
T('bus-selo',{'Editar':'automacao-editar','Histórico':'automacao-historico','Desativar':'automacoes-pausadas'});
T('ia',{'Enviar':'ia-pensando'});
T('ia-pensando',{'Enviar':'ia-conversa'});
T('ia-conversa',{'Enviar':'ia-proposta'});
T('ia-proposta',{'Confirmar (2)':'ia-aplicada','Cancelar':'ia-cancelada'});
T('ia-aplicada',{'Desfazer':'ia-desfeita'});
T('ia-desfeita ia-recusada',{'Enviar':'ia-pensando'});
T('ia-cancelada',{'Enviar':'ia-nutricao'});
T('ia-nutricao',{'Declaração nutricional':'nutricional'});
T('automacoes automacoes-pausadas',{'Editar':'automacao-editar','Histórico':'automacao-historico','Formulário não respondido':'automacao-formulario'});
T('automacoes',{'Desativar':'automacoes-vazio'});
T('automacoes-pausadas',{'Desativar':'automacoes-todos-usados'});
T('automacoes-vazio',{'Aluno sem treinar':'automacao-ativar','Formulário não respondido':'automacao-formulario','Histórico':'automacao-historico-vazio'});
T('automacoes-todos-usados',{'Editar':'automacao-editar','Histórico':'automacao-historico'});
T('automacao-ativar',{'Ativar automação':'automacoes','Início':'automacao-horario'});
T('automacao-editar automacao-formulario',{'Salvar':'automacoes'});
T('automacao-erro',{'Ativar automação':'automacoes'});
T('automacao-horario',{'Confirmar':'<'});
T('whatsapp-desconectado',{'Código':'whatsapp-codigo','Conectar':'whatsapp-qr'});
T('whatsapp-codigo',{'QR code':'whatsapp-desconectado','Conectar':'whatsapp-pareamento'});
T('whatsapp-reconectar',{'Reconectar':'whatsapp-conectado','Código':'whatsapp-codigo'});
T('whatsapp-qr whatsapp-pareamento',{'Conectando':'whatsapp-conectado','Tentar novamente':'whatsapp-desconectado'});
T('whatsapp-conectado',{'Desconectar':'whatsapp-reconectar'});
T('relatorios',{'Caio Prado':'relatorio-aluno','Ana Beltrão':'relatorio-aluno'});
T('relatorio-aluno relatorio-compartilhando',{'Gerar PDF':'relatorio-gerando','Ver':'ofertas/pdf'});
T('relatorio-aluno',{'Compartilhar com o aluno':'relatorio-compartilhando'});
T('relatorio-gerando',{'Ver':'ofertas/pdf'});
T('inspiram inspiram-ilimitado',{'Franquia renova em':'meu-business','Post':'inspiram-selecionado'});
T('inspiram-selecionado inspiram-limite',{'Incluir nos conteúdos que inspiram':'inspiram'});
T('inspiram',{'Treino de ombro sem dor':'inspiram-limite'});
T('meu-business meu-business-desligado',{'Meus negócios':MEUS,'Conteúdos que inspiram':'inspiram','Declaração nutricional':'nutricional'});
T('meu-business-desligado',{'Ativar conta profissional':'ativar-antes'});
T('nutricional',{'Declarar':'nutricional-preenchida','Conselho (ex.: CRN)':'nutricional-preenchida'});
T('nutricional-preenchida nutricional-erro',{'Declarar':'nutricional-vigente'});
T('nutricional-vigente nutricional-revogada',{'Atualizar registro':'nutricional-preenchida'});
T('anuncios anuncios-pausados anuncios-vazio',{'Nova campanha':'anuncios-oferta'});
T('anuncios',{'Encerrar':'anuncios-pausados','Plano de 8 semanas':'patrocinado'});
T('anuncios-oferta',{'Consultoria de força':'anuncios','Programa de 12 semanas':'anuncios','Plano de corrida':'anuncios'});
})();
