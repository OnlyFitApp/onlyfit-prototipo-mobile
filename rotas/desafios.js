/* Toques da área desafios (desafios, comunidades, clube e planos). Formato em base.js. */
(()=>{
const A=i=>'desafios/'+i;
/* destino sem barra é uma tela desta área */
const alvo=d=>d===''||d==='<'||d[0]==='@'||d.includes('/')?d:A(d);
const R=(de,m)=>{const o={};for(const k in m)o[k]=alvo(m[k]);for(const i of de.split(' '))ROTA(i[0]==='@'||i==='desafios'?i:A(i),o)};
const DES='@soc:Desafios',COM='@soc:Comunidades',PUB='@soc:Publicar no mural',CHK='@soc:Registrar check-in';

/* ---------- entradas pelo app ---------- */
R('@soc',{'começa em 3 dias*':'cor-criar','resultado provisório*':'des-provisorio-contestar','começa hoje*':'des-assinar','rascunho*':'dia-publicar',
  'encerrado*':'des-campeao','desafio cancelado*':'des-nao-encontrado','criar comunidade':'@ncm:Nova comunidade: identidade','mais opções':'com-mais-acoes','denunciar':'chk-denunciar'});
R('@ncm',{'continuar':'com-acesso-gratis','salvar':'com-editar-pausar'});
R('@exp',{'em andamento30 dias*':'des-limite-hoje','começa em 4 dias*':'des-assinar','em andamento21 dias*':'des-hist-atualizando','em andamentoprato*':'des-nascimento',
  'começa em 2 dias*':'des-lotado','em andamentomobilidade*':'des-hist-permissao','começa hoje10 km*':'cor-ao-vivo','em andamentoprimeira*':'rec-indisponivel',
  'criar uma comunidade':'@ncm:Nova comunidade: identidade','340 membros*':'com-visitante-entrar','182 membros*':'com-visitante-clube','517 membros*':'com-visitante-solicitar',
  '264 membros*':'com-visitante-convite','96 membros*':'com-visitante-renovar','71 membros*':'com-visitante-paga'});
R('@nd',{'com vencedores*':'cri-premios','hábitos saudáveis':'dia-editor','início (hoje)':'cri-checkin-manual'});
R('@pla',{'comprar tokens adicionais':'tok-cartao-pix'});
R('@cfg',{'meus clubes':'clu-meus-encerrado','perfil profissional':'dono-sem-clube'});
R('@perf',{'clubeclube*':'clu-compra'});

/* ---------- lista de desafios ---------- */
R('des-criados-vazio des-carregando des-erro',{'participando':DES,'criados por você':'des-criados-vazio','descobrir':'@soc:Desafios: Descobrir','filtrar':'@soc:Desafios: Descobrir'});
R('des-erro',{'tentar novamente':DES});
R('des-criados-vazio',{'criar desafio':'@nd:Modelo'});

/* ---------- detalhe do desafio: abas, check-ins e menus ---------- */
const DET='des-campeao des-provisorio-contestar des-contestacao-analise des-contestacao-analisada des-contestacao-enviada des-menu-sair des-menu-encerrar des-menu-excluir des-lotado des-limite-hoje des-assinar des-nascimento des-duvidas des-duvidas-vazio des-duvidas-carregando des-duvidas-erro des-perguntar des-responder des-premiacao des-hist-atualizando des-hist-permissao des-hist-parcial chk-validar-mural rec-indisponivel rec-ja-vista rec-removida cor-criar cor-agendada cor-ao-vivo cor-encerrada-cartao dia-painel-autorizar dia-painel-resultado';
R(DET,{'mural':'des-hist-atualizando','ranking':'des-campeao','regras':'des-duvidas','mais ações':'des-menu-sair'});
const COM_CHECKIN='des-campeao des-menu-sair des-menu-encerrar des-menu-excluir des-duvidas des-duvidas-vazio des-duvidas-carregando des-duvidas-erro des-perguntar des-responder des-premiacao des-hist-atualizando des-hist-permissao des-hist-parcial chk-validar-mural rec-indisponivel rec-ja-vista rec-removida cor-criar cor-agendada cor-ao-vivo cor-encerrada-cartao';
R(COM_CHECKIN,{'fazer check-in':CHK});
const COM_LINHAS='des-menu-sair des-menu-encerrar des-menu-excluir des-hist-atualizando des-hist-permissao des-hist-parcial rec-indisponivel rec-ja-vista rec-removida dia-painel-autorizar dia-painel-resultado';
R(COM_LINHAS,{'rafael moura':'chk-contou-em','bianca prado':'chk-validar'});
R('cor-criar des-premiacao',{'mais ações':'des-menu-encerrar'});
R('des-lotado',{'mais ações':'des-menu-excluir','desafio lotado':''});
R('des-campeao',{'regras':'des-premiacao','rafael moura':'des-admin-remover'});
R('des-premiacao',{'ver premiação':''});
R('des-provisorio-contestar des-contestar-folha des-contestacao-analise des-contestacao-analisada des-contestacao-enviada',{'ranking':'des-contestacao-analise','rafael moura':'','marina duarte':'','bianca prado':''});
R('des-contestacao-analise',{'ranking':'des-contestacao-analisada'});
R('des-provisorio-contestar',{'contestar':'des-contestar-folha'});
R('des-contestar-folha',{'enviar contestação':'des-contestacao-enviada'});
R('des-menu-sair',{'sair do desafio':'des-sair-confirmar'});
R('des-sair-confirmar',{'sair do desafio':DES});
R('des-menu-encerrar',{'editar desafio':'@nd:Editar: alguém já entrou','encerrar agora':'des-encerrar-confirmar','cancelar desafio':'des-menu-excluir'});
R('des-encerrar-confirmar',{'encerrar agora':'des-provisorio-contestar'});
R('des-menu-excluir',{'editar desafio':'@nd:Editar: alguém já entrou','excluir desafio':'des-excluir-confirmar'});
R('des-excluir-confirmar',{'excluir desafio':'des-criados-vazio'});
R('des-assinar',{'assinar para participar':'@pla:Usuário, planos Premium'});
R('des-nascimento',{'participar':'','salvar e participar':'des-hist-atualizando'});
R('des-limite-hoje',{'limite de hoje atingido':'des-treinos'});
R('des-treinos',{'compartilhar no mural':'des-hist-atualizando','ciclismo':'des-treinos-vazio','ver mais':''});
R('des-treinos-erro',{'tentar novamente':'des-treinos'});
R('des-duvidas des-duvidas-vazio',{'fazer uma pergunta':'des-perguntar'});
R('des-duvidas',{'responder':'des-responder','ver mais perguntas':'','regras':'des-premiacao'});
R('des-duvidas-erro',{'tentar novamente':'des-duvidas'});
R('des-perguntar',{'enviar pergunta':'des-duvidas'});
R('des-responder',{'publicar resposta':'des-duvidas'});
R('des-abrir-erro',{'tentar novamente':'des-hist-atualizando'});
R('des-admin-remover',{'tirar da administração':'<'});

/* ---------- check-in ---------- */
R('chk-registros-erro',{'tentar novamente':CHK,'fazer check-in':CHK});
R('chk-pinca',{'soltar':'<'});
R('chk-validar',{'pinça na foto':'chk-pinca','mais ações':'chk-denunciar','recusar':'des-hist-atualizando','validar':'chk-validar-mural'});
R('chk-validar-mural',{'bianca prado':'chk-validar','recusar':'des-hist-atualizando','validar':'des-hist-atualizando'});
R('chk-denunciar',{'enviar':'chk-denuncia-enviada'});
R('chk-contou-em',{'30 dias em movimento':'des-hist-atualizando','desafio do bairro':'des-hist-atualizando'});

/* ---------- pontuação diária ---------- */
R('cri-premios cri-premios-imagem',{'sem vencedores*':'cri-distancia','continuar':'@nd:Participantes','escolher imagem do prêmio':'cri-premios-imagem'});
R('cri-distancia',{'com vencedores':'cri-premios','continuar':'@nd:Participantes'});
R('cri-checkin-manual',{'continuar':'@nd:Classificação'});
R('dia-editor',{'água':'dia-regra-meta','sono':'dia-regra-faixas','adicionar regra diária':'dia-regra-meta','continuar':'dia-publicar'});
R('dia-regra-meta dia-regra-faixas',{'salvar':'dia-editor'});
R('dia-publicar',{'publicar desafio':'dia-painel-autorizar','mais ações':'des-menu-excluir'});
R('dia-painel-autorizar dia-painel-resultado',{'pontuação diária':'dia-painel-resultado','água':'','sono':''});
R('dia-painel-autorizar',{'autorizar o cálculo de pontos':'dia-consentimento'});
R('dia-painel-resultado',{'atualizar meus pontos':'','retirar autorização':'dia-revogar'});
R('dia-consentimento',{'autorizar e continuar':'dia-painel-resultado','beber água*':'dia-sem-protocolo'});
R('dia-sem-protocolo',{'autorizar e continuar':'dia-painel-resultado'});
R('dia-revogar',{'retirar autorização':'dia-painel-autorizar'});

/* ---------- corrida ao vivo ---------- */
R('cor-criar',{'criar competição ao vivo':'cor-data'});
R('cor-agendada',{'ver competição':'cor-entrar'});
R('cor-ao-vivo',{'ver competição':'cor-andamento'});
R('cor-encerrada-cartao',{'ver resultado':'cor-resultado'});
R('cor-data',{'1':'cor-data-invalida','continuar':'cor-hora'});
R('cor-hora',{'continuar':'cor-distancia'});
R('cor-distancia',{'5 km':'cor-agendada','10 km':'cor-agendada','21 km':'cor-agendada','42 km':'cor-agendada'});
R('cor-entrar',{'participar da corrida':'cor-gps-permissao'});
R('cor-entrar cor-verificando cor-entrar-erro cor-gps-permissao',{'só assistir →':'cor-espectador'});
R('cor-gps-permissao',{'abrir ajustes do celular':'cor-verificando','cancelar':'cor-entrar-erro'});
R('cor-verificando',{'verificando localização…':'cor-sala'});
R('cor-entrar-erro',{'verificar novamente':'cor-verificando','abrir ajustes do celular':''});
R('cor-sala',{'você':'cor-sala-admin','bianca prado':'cor-sala-bloqueada','sair da corrida':'cor-sair'});
R('cor-sala-admin',{'dar largada':'cor-confirmar-largada','sair da corrida':'cor-sair'});
R('cor-sala-bloqueada',{'dar largada':'cor-confirmar-largada'});
R('cor-confirmar-largada',{'confirmar':'cor-andamento'});
R('cor-andamento cor-sinal cor-gps-interrompido cor-gps-desligado',{'sair da corrida':'cor-sair'});
R('cor-gps-interrompido cor-gps-desligado',{'reconectar gps':'cor-andamento'});
R('cor-sair',{'confirmar':'cor-resultado'});
R('cor-encerrar',{'encerrar prova':'','confirmar':'cor-resultado'});
R('cor-resultado cor-salva',{'compartilhar resultado':'cor-salva','rever a disputa':'cor-andamento'});

/* ---------- comunidades ---------- */
const PAG='com-mais-acoes com-notificacoes com-sair com-excluir-publicacao com-remover-publicacao com-excluir com-presenca com-presenca-bloqueada com-presenca-vazio com-somente-leitura com-secao-erro com-material-cartao com-atividade-indisponivel';
R(PAG,{'mais ações':'com-mais-acoes','mural':'com-material-cartao','agenda':'com-presenca-bloqueada','mídias':'com-acervo-midia'});
R('com-mais-acoes',{'acervo':'com-acervo','membros':'com-pedidos','regras':'com-regras','notificações':'com-notificacoes','configurar comunidade':'com-editar-pausar','sair da comunidade':'com-sair','excluir comunidade':'com-excluir','marina duarte':'com-cancelar-evento'});
R('com-notificacoes',{'tudo':'<','só importantes':'<','silenciada':'<'});
R('com-material-cartao',{'mural':'com-atividade-indisponivel','marina duarte':'com-excluir-publicacao','planilha de treino 10 km':'com-acervo'});
R('com-atividade-indisponivel',{'rafael moura':'com-remover-publicacao','atividade indisponível':''});
R('com-somente-leitura',{'marina duarte':'com-foto-cheia'});
R('com-excluir-publicacao com-remover-publicacao',{'confirmar':'com-material-cartao'});
R('com-sair',{'confirmar':COM});
R('com-excluir',{'excluir comunidade':'com-criadas-vazio'});
R('com-cancelar-evento',{'cancelar evento':'com-presenca','mais ações':'com-presenca','rafael moura':''});
R('com-presenca com-presenca-bloqueada',{'rafael moura':'','bianca prado':''});
R('com-presenca',{'diego sales':''});
R('com-secao-erro',{'tentar novamente':'com-material-cartao'});
R('com-criadas-vazio',{'participando':COM,'descobrir':'@soc:Comunidades: Descobrir','filtrar':'@soc:Comunidades: Descobrir','nova comunidade':'@ncm:Nova comunidade: identidade'});
R('com-pedidos',{'recusar':'com-ranking','aprovar':'com-ranking','marina duarte':'com-remover-membro','diego sales':'','carla nunes':''});
R('com-ranking com-ranking-vazio',{'marina duarte':'com-remover-membro'});
R('com-remover-membro',{'remover membro':'com-ranking'});
/* acervo */
R('com-acervo com-acervo-menu com-arquivos-vazio',{'biblioteca':'com-acervo','vídeos e imagens':'com-acervo-midia','material':'com-publicar-material','todos':'com-acervo','documentos':'com-arquivos-vazio','áudios':'com-arquivos-vazio','filtrar':''});
R('com-acervo com-acervo-menu',{'mais ações':'com-acervo-menu','abrir':'','baixar':''});
R('com-acervo-menu',{'excluir':'com-arquivos-vazio','denunciar':'com-acervo'});
R('com-acervo-midia',{'biblioteca':'com-acervo','material':'com-publicar-material','técnica de passada':'com-video-cheio','curtir':'','baixar':''});
R('com-midia-vazio',{'biblioteca':'com-acervo'});
R('com-acervo-sem-resultado',{'limpar':'com-acervo','biblioteca':'com-acervo','vídeos e imagens':'com-acervo-midia'});
/* publicar */
R('com-publicar-material com-publicar-material-arquivo',{'material':'','evento':'@soc:Publicar evento, só equipe','treino':'@soc:Publicar treino','enquete':'@soc:Publicar enquete','texto ou foto':PUB});
R('com-publicar-material',{'escolher arquivo':'com-publicar-material-arquivo'});
R('com-publicar-material-arquivo',{'publicar':'com-material-cartao'});
/* visitante */
R('com-visitante-entrar',{'entrar':'com-material-cartao'});
R('com-visitante-solicitar',{'solicitar entrada':'com-visitante-enviada'});
R('com-visitante-enviada',{'solicitação enviada':''});
R('com-visitante-paga',{'entrar · r$ 24,90/mês':'@ofe:Pagamento'});
R('com-visitante-renovar',{'renovar acesso':'@ofe:Pagamento'});
R('com-visitante-clube',{'assinar clube':'clu-compra'});
R('com-visitante-convite',{'somente por convite':''});
R('com-visitante-pausada',{'entradas pausadas':''});
R('com-visitante-entrar com-visitante-solicitar com-visitante-enviada com-visitante-paga com-visitante-renovar com-visitante-clube com-visitante-convite com-visitante-pausada',{'respeite o ritmo de cada pessoa.':'com-regras','marina duarte':'','mais ações':''}
);
/* criar e editar */
R('com-acesso-gratis com-acesso-mensal com-acesso-unica',{'gratuita':'com-acesso-gratis','paga':'com-acesso-mensal','continuar':'com-participacao'});
R('com-acesso-mensal com-acesso-unica',{'mensal':'com-acesso-mensal','compra única':'com-acesso-unica'});
R('com-participacao',{'continuar':'com-revisao'});
R('com-revisao',{'publicar comunidade':'@soc:Dentro da comunidade'});
R('com-editar-pausar',{'excluir comunidade':'com-excluir','salvar':'com-somente-leitura','pausar novas entradas':'com-visitante-pausada'});

/* ---------- clube: assinante e visitante ---------- */
R('clu-ver-visitante',{'assinar · r$ 39,90/mês':'clu-compra'});
R('clu-erro',{'tentar novamente':'clu-inicio'});
R('clu-compra clu-compra-detalhes clu-compra-erro',{'assinar clube':'clu-compra-pagamento'});
R('clu-compra',{'ver detalhes':'clu-compra-detalhes'});
R('clu-compra-erro',{'tentar novamente':'clu-compra','ver detalhes':'clu-compra-detalhes'});
R('clu-compra-pagamento',{'copiar código pix':'clu-compra-confirmando','usar outro cartão':'clu-compra-erro','assinar por r$ 39,90':'clu-boas-vindas'});
R('clu-compra-iphone',{'comprar com a apple*':'clu-compra-confirmando','cartão*':'clu-compra-iphone-aviso','ver detalhes':''});
R('clu-compra-iphone-aviso',{'continuar':'clu-compra-iphone-cartao','saiba mais':''});
R('clu-compra-iphone-cartao',{'usar outro cartão':'clu-compra-erro','assinar por r$ 39,90':'clu-boas-vindas'});
R('clu-boas-vindas',{'ver o conteúdo':'clu-conteudo','abrir a comunidade':'clu-comunidade','abrir a biblioteca':'clu-biblioteca'});
R('desafios',{'início':'clu-inicio','conteúdo':'clu-conteudo','biblioteca':'clu-biblioteca','comunidade':'clu-comunidade','assistente':'clu-assistente-aviso','lives':'clu-lives'});
R('clu-inicio',{'clube studio norte':'clu-pagamento-pendente'});
R('clu-ver-assinante',{'mobilidade antes do agachamento':'dono-desempenho'});
R('clu-pagamento-pendente',{'atualizar pagamento':'mercado/atraso-faixa'});
R('clu-comunidade',{'abrir comunidade':'com-material-cartao','comunidade studio norte':'clu-comunidade-entrar'});
R('clu-comunidade-entrar',{'entrar de novo':'clu-comunidade'});
R('clu-biblioteca',{'adicionar ao meu fit':'clu-biblioteca-adicionado','abrir no meu fit':'@my:My Fit'});
R('clu-biblioteca-adicionado',{'abrir no meu fit':'@my:My Fit'});
R('clu-assistente-aviso',{'entendi e quero continuar':'clu-assistente'});
R('clu-assistente clu-denunciar-resposta clu-historico clu-historico-vazio',{'histórico':'clu-historico','nova conversa':'','ver o que a ia lê':''});
R('clu-assistente',{'denunciar resposta':'clu-denunciar-resposta','enviar':'clu-assistente-limite'});
R('clu-denunciar-resposta',{'enviar denúncia':'clu-assistente'});
R('clu-historico',{'como aqueço antes do agachamento?':'clu-assistente','quantas séries no supino?':'clu-assistente-limite'});
R('clu-story-caixinha',{'perguntar':'clu-story-perguntar'});
R('clu-story-perguntar',{'enviar':'dono-perguntas'});
R('clu-meus-encerrado',{'clube studio norte':'clu-encerrado'});

/* ---------- clube: dono ---------- */
R('dono-sem-clube',{'criar clube':'dono-basico'});
R('dono-basico',{'continuar':'dono-beneficios'});
R('dono-beneficios',{'continuar':'dono-biblioteca-passo'});
R('dono-biblioteca-passo',{'continuar':'dono-revisao'});
R('dono-revisao',{'editar':'dono-basico','publicar clube':'dono-publicado'});
R('dono-publicado',{'fazer o primeiro post exclusivo':'dono-studio-interacao','compartilhar meu clube':'','fechar':'dono-rascunho'});
R('dono-rascunho dono-pausado dono-arquivar',{'editar clube':'dono-basico','biblioteca':'dono-biblioteca','assistente':'dono-termo','comunidade':'com-material-cartao','assinantes':'dono-assinantes','ver como assinante':'clu-ver-assinante','ver como visitante':'clu-ver-visitante','arquivar clube':'dono-arquivar'});
R('dono-rascunho',{'publicar clube':'dono-revisao'});
R('dono-pausado',{'retomar novas assinaturas':'dono-rascunho'});
R('dono-arquivar',{'pausar novas assinaturas':'dono-pausado'});
R('dono-biblioteca dono-biblioteca-vazia dono-biblioteca-passo',{'cursos e ebooks':'','treinos':'','programas':'','protocolos':'','dietas':''});
R('dono-biblioteca',{'protocolos':'dono-biblioteca-vazia'});
R('dono-biblioteca-vazia',{'cursos e ebooks':'dono-biblioteca'});
R('dono-termo',{'aceitar e continuar':'dono-assistente','ler o termo completo':''});
R('dono-assistente dono-assistente-vazio',{'adicionar fonte':'dono-fonte-adicionar','testar o assistente':'dono-assistente-testar','salvar':''});
R('dono-assistente',{'guia-aquecimento.pdf':'dono-assistente-fonte-menu','regras do estúdio':'dono-assistente-fonte-menu','curso base de força':''});
R('dono-assistente-fonte-menu',{'reprocessar':'dono-assistente','remover':'dono-fonte-remover'});
R('dono-fonte-remover',{'remover':'dono-assistente-vazio'});
R('dono-fonte-adicionar',{'curso ou ebook da biblioteca':'dono-fonte-curso','arquivo pdf, docx ou txt':'dono-assistente','texto livre':'dono-fonte-texto'});
R('dono-fonte-curso',{'base de força':'dono-assistente','guia de nutrição':'dono-assistente'});
R('dono-fonte-texto',{'adicionar':'dono-assistente'});
R('dono-studio-interacao',{'caixinha':'dono-editor-caixinha','enquete':'dono-editor-enquete'});
R('dono-editor-enquete',{'concluir':'dono-studio-escolhida'});
R('dono-editor-caixinha',{'concluir':'clu-story-caixinha'});
R('dono-studio-escolhida',{'editar':'dono-editor-enquete','remover':'dono-studio-interacao','qual treino amanhã?':'clu-story-enquete'});
R('dono-perguntas',{'responder':'dono-studio-interacao','desfazer':''});

/* ---------- planos ---------- */
R('pla-erro',{'tentar novamente':'@pla:Usuário, planos Premium'});
R('pla-meu-erro',{'tentar novamente':'@pla:Meu plano'});
R('pla-aguardando',{'fechar':'pla-pendente'});
R('pla-confirmar-troca',{'confirmar troca':'pla-aguardando'});
R('pla-sem-plano',{'ver os planos':'@pla:Usuário, planos Premium'});
R('pla-pendente',{'regularizar pagamento':'pla-aguardando'});
R('pla-pendente pla-cancelado pla-beneficios',{'benefícios':'pla-beneficios','trocar de plano':'pla-confirmar-troca','comprovantes e condições':''});
R('pla-beneficios',{'comprar tokens adicionais':'tok-cartao-pix','benefícios':''});
R('pla-pendente',{'comprar tokens adicionais':'tok-plano-sem','comprovantes e condições':'pla-cancelado'});
R('pla-cancelado',{'comprar tokens adicionais':'tok-sem-plano'});
R('tok-sem-plano',{'ver os planos':'pla-sem-plano'});
R('tok-plano-sem',{'ver os planos':'@pla:Usuário, planos Premium'});
R('tok-erro',{'tentar novamente':'tok-cartao-pix'});
R('tok-cartao-pix',{'50.000 tokens':'','150.000 tokens':'','comprar por r$ 14,90':'pla-aguardando'});
})();
