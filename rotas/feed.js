/* Toques da área feed. Formato em base.js. */
{
const F=id=>'feed/'+id, em=(ids,m)=>ids.split(' ').forEach(id=>ROTA(F(id),m));

/* ---------- entradas pelo app.html ---------- */
ROTA('@my',{'Criar':F('criar-menu'),'Criar story':F('camera-controles'),'Comentários':F('comentarios'),'Compartilhar':F('compartilhar'),'Mais opções':F('post-opcoes-outro'),'Perfil de *':'@perf:Perfil de outra pessoa'});
ROTA('@exp',{'Post de*':F('explorar-feed')});
ROTA('@perf',{'Post de*':F('perfil-feed')});
ROTA('@cfg',{'Adicionar aula':F('aula-nova'),'Adicionar capa':F('curso-capa-oferta'),'Adicionar material':F('aula-material-tipo')});

/* ---------- feed, stories e post ---------- */
ROTA('feed',{'Filtrar por grupo de afinidade':F('filtro-carregando'),'Aplicar (Tudo)':'@my:Feed','Notificações':F('publicacao-aberta'),'Criar post':F('criar-menu'),
  '128':F('curtidas'),'14':F('comentarios'),'send':F('compartilhar'),'more':F('post-opcoes-outro'),'Curtir':'','Comentar':F('comentarios'),'Opções':F('story-opcoes-outro')});
em('filtro-carregando filtro-erro',{'Explorar':'@exp'});
ROTA(F('filtro-erro'),{'Tentar carregar novamente':F('filtro-carregando')});
ROTA(F('feed-vazio'),{'Explorar':'@exp'});
ROTA(F('feed-erro'),{'Tentar novamente':'@my:Feed'});
em('publicacao-aberta perfil-feed explorar-feed',{'more':F('post-opcoes')});
ROTA(F('publicacao-aberta'),{'Voltar às notificações':'<'});
ROTA(F('perfil-feed'),{'Voltar ao perfil':'<'});
ROTA(F('explorar-feed'),{'Voltar ao Explorar':'<'});
ROTA(F('perfil-feed-erro'),{'Tentar novamente':F('perfil-feed')});
ROTA(F('clube-post-entrar'),{'Entrar para o Clube ›':'@merc:Assinatura'});
ROTA(F('clube-post-ver'),{'Ver o Clube':'@merc:Assinatura'});
ROTA(F('oferta-faixa'),{'Fechar oferta':'@my:Feed'});
em('oferta-rapida oferta-fisica',{'Ver oferta e comprar':'@ofe:Curso'});
ROTA(F('estudo-indisponivel'),{'Tentar novamente':F('estudo-ia')});
ROTA(F('tela-cheia'),{'Sair da tela cheia':'<','Desativar som':''});
ROTA(F('tela-cheia-erro'),{'Tentar novamente':F('tela-cheia'),'Sair da tela cheia':'<'});
em('zoom-pinca interface-oculta',{'Mostrar controles':'<','Adicionar comentário…':F('comentarios')});
ROTA(F('interface-oculta-sem-comentarios'),{'Mostrar controles':'<'});
ROTA(F('player-erro'),{'Tentar novamente':F('player-progresso')});
ROTA(F('player-repetir'),{'Repetir':F('player-progresso')});
em('story-pausado aviso-falha aviso-story-estudio',{'Opções':F('story-opcoes'),'more':F('story-opcoes')});
ROTA(F('story-erro-midia'),{'Tentar novamente':F('story-pausado')});

/* comentários, curtidas e envio */
ROTA('feed',{'Responder':F('comentario-responder'),'Editar':F('comentario-editar'),'Excluir':F('comentario-excluir'),'Denunciar':F('comentario-denuncia-enviada'),
  'Curtir comentário':F('comentario-curtido'),'Remover curtida do comentário':F('comentarios'),'Não gostei do comentário':'','Enviar comentário':F('comentarios'),'Salvar edição':F('comentarios')});
ROTA(F('comentarios-erro'),{'Tentar novamente':F('comentarios')});
em('comentario-excluir comentario-excluir-respostas',{'Excluir':F('comentarios')});
ROTA(F('curtidas'),{'Rafael Moura':'@perf:Perfil de outra pessoa','Studio Norte':'@perf:Perfil da empresa','Bruno Teles':'@perf:Perfil de outra pessoa','Ver mais':''});
ROTA(F('curtidas-erro'),{'Tentar novamente':F('curtidas')});
ROTA(F('compartilhar'),{'Compartilhar fora do OnlyFit':F('aviso-compartilhada'),'Enviar (2)':F('aviso-enviado'),'Rafael Moura':'','Bruno Teles':'','Lia Prado':'','Carregar mais':''});
ROTA(F('compartilhar-erro'),{'Tentar novamente':F('compartilhar')});

/* opções, denúncia e avisos */
ROTA(F('post-opcoes'),{'Ocultar interface':F('interface-oculta'),'Alterar texto':F('post-alterar-texto'),'Alterar capa':F('post-capa'),'Desativar comentários':'<','Excluir publicação':F('post-excluir')});
ROTA(F('post-opcoes-outro'),{'Ocultar interface':F('interface-oculta'),'Denunciar publicação':F('aviso-denuncia'),'Bloquear @marinaduarte':F('post-bloquear')});
ROTA(F('post-bloquear'),{'Bloquear':'@my:Feed'});
ROTA(F('post-alterar-texto'),{'Salvar':F('publicacao-aberta')});
ROTA(F('post-excluir'),{'Excluir':F('publicacao-excluida')});
em('post-capa post-capa-galeria post-capa-erro',{'Do vídeo':F('post-capa'),'Da galeria':F('post-capa-galeria'),'Vídeo 1':'','Vídeo 2':'','Salvar capa':F('aviso-capa')});
ROTA(F('story-opcoes'),{'Alterar texto':F('story-alterar-texto'),'Desativar comentários':'<','Tornar um feed':F('publico'),'Excluir publicação':F('story-excluir')});
ROTA(F('story-opcoes-outro'),{'Denunciar story':F('aviso-denuncia'),'Bloquear @rafamoura':F('story-bloquear')});
ROTA(F('story-bloquear'),{'Bloquear':'@my:Feed'});
ROTA(F('story-alterar-texto'),{'Salvar':F('story-pausado')});
ROTA(F('story-excluir'),{'Excluir':F('story-excluido')});

/* ---------- criar: câmera ---------- */
ROTA(F('criar-menu'),{'Criar post':F('camera-com-rascunhos'),'Compartilhar atividade':F('atividade-lista')});
ROTA('feed',{'Temporizador':F('camera-temporizador'),'Duração':F('camera-duracao'),'Filtro':F('camera-filtros'),'Virar câmera':F('camera-controles'),'Flash':'','Recolher':'',
  'Abrir galeria':F('enquadramento'),'Tirar foto':F('enquadramento')});
ROTA(F('camera-controles'),{'Tirar foto':F('story-publico')});
ROTA(F('camera-temporizador'),{'Tirar foto':F('camera-contagem')});
ROTA(F('camera-duracao'),{'Tirar foto':F('camera-gravando'),'Abrir galeria':F('video-longo-camera')});
ROTA(F('camera-gravando'),{'Parar gravação':F('cortar-video')});
ROTA(F('camera-filtros'),{'Limpar':F('camera-controles')});
ROTA(F('camera-com-rascunhos'),{'Rascunhos (2)':F('rascunhos')});
em('camera-indisponivel camera-sem-permissao',{'Tentar novamente':F('camera-controles')});
ROTA(F('rascunhos'),{'Selecionar':F('rascunhos-selecionar'),'disponível por mais*':F('enquadramento'),'Continuar editando':F('enquadramento'),'Excluir rascunho':F('rascunho-excluir'),'Excluir todos':F('camera-controles')});
ROTA(F('rascunhos-selecionar'),{'Excluir 1 rascunho':F('rascunhos'),'disponível por mais*':''});
ROTA(F('rascunho-excluir'),{'Excluir':F('rascunhos')});
ROTA(F('video-nao-verificado'),{'OK':'<'});
ROTA(F('video-longo-camera'),{'Editar vídeo':F('cortar-video'),'Escolher outro':F('camera-controles')});
ROTA(F('story-publico'),{'Todos':F('story-pausado'),'Só assinantes do Clube':F('story-publicando')});
ROTA(F('story-falhou'),{'Tentar de novo':F('story-publicando'),'Descartar':F('camera-controles')});

/* ---------- criar: edição ---------- */
ROTA('feed',{'Avançar':F('capa-video'),'Quadro':F('enquadramento'),'Texto':F('texto-descartar'),'Menção':F('marcar-pessoas'),'Imagem':'','Link':F('link-escolher'),'Cortar':F('cortar-video'),'Concluir':F('enquadramento')});
ROTA(F('texto-descartar'),{'Concluir':F('enquadramento'),'Descartar':F('enquadramento'),'Continuar':'<'});
ROTA(F('enquadramento'),{'Preencher tela':'','Mídia inteira':F('volume')});
ROTA(F('cortar-video'),{'Concluir corte':F('capa-video'),'Reproduzir trecho':''});
ROTA(F('cortar-video-erro'),{'Concluir corte':F('capa-video')});
em('capa-video capa-galeria',{'Do vídeo':F('capa-video'),'Da galeria':F('capa-galeria')});
ROTA(F('capa-video'),{'Avançar':F('publico')});
ROTA(F('capa-galeria'),{'Avançar':F('capa-ajustar')});
ROTA(F('capa-ajustar'),{'Voltar':F('capa-conclua'),'Salvar':F('publico')});
ROTA(F('capa-conclua'),{'Usar capa':F('publico'),'Continuar editando':F('capa-ajustar'),'Descartar alterações':F('capa-video')});
ROTA(F('marcar-pessoas'),{'Rafael Moura':F('enquadramento'),'Rafaela Dias':F('enquadramento')});
ROTA(F('marcar-erro'),{'Rafael Moura':F('enquadramento')});
ROTA(F('marcar-erro'),{'Tentar de novo':F('marcar-pessoas')});
/* o botão Link passa pelas listas: oferta, desafio, comunidade e endereço */
ROTA(F('link-escolher'),{'Link':F('link-escolher-desafio'),'Sem oferta':F('enquadramento'),'Corrida do zero aos 10 km':F('enquadramento'),'Consultoria de corrida':F('enquadramento')});
ROTA(F('link-escolher-desafio'),{'Link':F('link-escolher-comunidade'),'30 dias em movimento':F('enquadramento'),'Desafio dos 100 km':F('enquadramento')});
ROTA(F('link-escolher-comunidade'),{'Link':F('link-verificar'),'Corredores da manhã':F('enquadramento')});
ROTA(F('link-escolher-erro'),{'Tentar novamente':F('link-escolher')});
ROTA(F('link-verificar'),{'Verificar link':F('link-verificado'),'Domínios permitidos':''});
ROTA(F('link-verificado'),{'Explicar o estudo com IA':F('link-estudo-revisar')});
ROTA(F('link-estudo-revisar'),{'Aprovar explicação':F('link-estudo-aprovado'),'Descartar explicação':F('link-verificado')});
ROTA(F('link-estudo-aprovado'),{'Editar explicação':F('link-estudo-revisar'),'Descartar explicação':F('link-verificado')});

/* ---------- publicar ---------- */
em('aba-story aba-lives publico publico-clube video-longo-publicar aviso-previa aviso-capa-myfit aviso-duracao',
  {'Feed':F('publico'),'Story':F('aba-story'),'My Fit':F('aviso-capa-myfit'),'Lives':F('aba-lives')});
ROTA(F('aba-story'),{'Publicar':F('story-pausado')});
ROTA(F('aba-lives'),{'Começar agora':'','Agendar':''});
em('publico publico-clube aviso-previa',{'Público':F('publico'),'Clube':F('publico-clube')});
em('publico publico-clube aviso-previa aviso-capa-myfit aviso-duracao video-longo-publicar',{'Atividade':F('atividade-lista')});
ROTA(F('publico'),{'Publicar':'@my:Feed'});
ROTA(F('publico-clube'),{'Publicar':F('aviso-previa'),'5 s':'','10 s':'','15 s':''});
em('aviso-previa aviso-capa-myfit aviso-duracao',{'Publicar':'@my:Feed'});
ROTA(F('aviso-publicar-erro'),{'Tentar novamente':'@my:Feed'});
ROTA(F('video-longo-publicar'),{'Editar vídeo':F('cortar-video')});
em('faixa-nao-confirmada faixa-recuperada-falhou',{'Tentar de novo':'@my:Feed','Descartar':'@my:Feed'});
ROTA(F('faixa-resposta-pendente'),{'Concluir resposta':'@my:Feed'});

/* ---------- compartilhar atividade ---------- */
ROTA(F('atividade-lista'),{'Recentes':'','Anteriores':F('atividade-vazio'),'Corrida no parque':F('arte-modelo'),'Força: inferiores':F('arte-destaques'),'Pedal matinal':F('arte-modelo')});
ROTA(F('atividade-vazio'),{'Recentes':F('atividade-lista')});
ROTA(F('atividade-erro'),{'Tentar novamente':F('atividade-lista')});
ROTA('feed',{'Modelo':F('arte-modelo'),'Ajustes':F('arte-ajustes'),'Fundo':F('arte-fundo'),'Essencial':F('arte-modelo'),'Percurso':F('arte-percurso'),'Conquista':F('arte-destaques'),
  'Salvar':F('arte-salva'),'Compartilhar':F('compartilhar'),'Usar no Estúdio':F('publico'),'Remover atividade':F('atividade-lista'),'Prévia em tela cheia':''});
/* na arte, Compartilhar pede Foto ou Vídeo (o do feed abre o envio da publicação) */
em('arte-modelo arte-percurso arte-ajustes arte-fundo arte-destaques arte-preparando arte-salva',{'Compartilhar':F('arte-foto-video')});
ROTA(F('arte-foto-video'),{'Foto':F('arte-salva'),'Vídeo':F('arte-preparando')});
ROTA(F('arte-preparando'),{'Cancelar':F('arte-modelo')});
ROTA(F('arte-erro'),{'Tentar novamente':F('arte-modelo')});

/* ---------- montar curso ---------- */
em('cursos-lista curso-novo curso-novo-invalido',{'Novo curso':F('curso-novo'),'Corrida do zero aos 10 km':F('curso-aulas'),'Mobilidade para quem senta muito':F('curso-aulas'),'Força básica em casa':F('curso-capa-vazia')});
ROTA(F('cursos-vazio'),{'Criar curso':F('curso-novo')});
ROTA(F('cursos-oferta'),{'Corrida do zero aos 10 km':F('curso-apresentacao')});
ROTA(F('cursos-erro'),{'Tentar novamente':F('cursos-lista')});
em('curso-novo curso-novo-invalido',{'Salvar':F('curso-aulas')});
ROTA('feed',{'Aulas':F('curso-aulas'),'Apresentação':F('curso-apresentacao'),'Revisão':F('curso-revisao-falta'),'Trocar capa':F('curso-capa-oferta'),'Adicionar capa':F('curso-capa-oferta')});
ROTA(F('curso-aulas'),{'Voltar':F('cursos-lista'),'Menu':F('modulo-menu'),'Como começar':F('aula-editar'),'Aquecimento':F('aula-menu'),'Planilha de ritmo':F('aula-editar'),'Adicionar aula':F('aula-nova'),'Novo módulo':F('modulo-novo')});
em('modulo-novo modulo-renomear',{'Salvar':F('curso-aulas')});
ROTA(F('modulo-menu'),{'Renomear módulo':F('modulo-renomear'),'Remover':F('modulo-remover')});
ROTA(F('aula-menu'),{'Subir':F('curso-aulas'),'Descer':F('curso-aulas'),'Remover':F('aula-remover')});
em('modulo-remover aula-remover',{'Remover':F('curso-aulas')});
em('curso-apresentacao curso-salvo curso-capa-vazia curso-apresentacao-alterada',{'Sequência obrigatória':F('curso-apresentacao-alterada'),'Incluído no Clube':F('curso-apresentacao-alterada'),'Comentários':F('curso-apresentacao-alterada')});
ROTA(F('curso-apresentacao-alterada'),{'Voltar':F('curso-descartar'),'Salvar alterações':F('curso-salvo')});
ROTA(F('curso-descartar'),{'Descartar alterações':F('curso-apresentacao'),'Continuar editando':'<','Salvar alterações':F('curso-salvo')});
ROTA(F('curso-capa-oferta'),{'Usar a capa da oferta':'','Salvar capa':F('curso-salvo')});
ROTA(F('curso-revisao-falta'),{'Falta completar':F('curso-revisao-pronto'),'Pelo menos uma aula':F('aula-nova'),'Módulo sem aulas: Semana 3':F('curso-aulas'),'Aula sem conteúdo: Alongamento':F('aula-editar'),'Como começar':F('aula-editar'),'Aquecimento':F('aula-editar'),'Publicar':''});
ROTA(F('curso-revisao-pronto'),{'Como começar':F('aula-editar'),'Aquecimento':F('aula-editar'),'Publicar':F('curso-vincular-oferta')});
em('curso-vincular-oferta curso-vincular-falhou',{'Vincular à oferta':F('curso-voltar-oferta')});
ROTA(F('curso-voltar-oferta'),{'Voltar para a oferta':F('cursos-oferta')});

/* ---------- montar aula ---------- */
em('aula-nova aula-editar',{'Continuar':F('aula-midia')});
const mid='aula-midia aula-midia-enviando aula-midia-video aula-material-tipo envio-erro-rede envio-erro envio-formato envio-grande envio-vazio envio-recusado';
ROTA('feed',{'Enviar vídeo':F('aula-midia-enviando')});
em(mid,{'Enviar arquivo':F('aula-material-tipo'),'Continuar':F('aula-complementos'),'Vertical':'','Horizontal':''});
ROTA(F('aula-midia-enviando'),{'Continuar':F('aula-midia-video')});
ROTA(F('aula-midia-video'),{'Trocar vídeo':F('aula-midia-enviando'),'Remover como-comecar.mp4':F('aula-midia'),'Planilha de ritmo':F('material-download'),'Download*':F('material-download'),'Remover Planilha de ritmo':F('aula-midia')});
ROTA(F('aula-material-tipo'),{'Arquivo':F('aula-midia-video'),'PDF':F('aula-midia-video'),'Imagem':F('aula-midia-video'),'Áudio':F('aula-midia-video'),'Link':F('aula-material-link')});
ROTA(F('aula-material-link'),{'Salvar':F('aula-midia-video')});
em('material-download material-download-prazo material-download-prazo-invalido',{'Imediatamente':F('material-download'),'Após um prazo':F('material-download-prazo'),'Permitir download':F('material-leitura'),'Salvar':F('aula-midia-video')});
ROTA(F('material-leitura'),{'Permitir download':F('material-download'),'Salvar':F('aula-midia-video')});
em('aula-complementos aula-escolher-vazio aula-escolher-carregando',{'Treino':F('aula-escolher'),'Programa de treinos':F('aula-escolher'),'Protocolo':F('aula-escolher'),'Dieta':F('aula-escolher'),'Exercício':F('aula-escolher'),'Continuar':F('aula-revisao')});
ROTA(F('aula-escolher'),{'Força: inferiores':F('aula-complementos'),'Força: superiores':F('aula-complementos'),'Corrida intervalada':F('aula-complementos')});
ROTA(F('aula-escolher-erro'),{'Tentar novamente':F('aula-escolher')});
ROTA('feed',{'Nova pergunta':F('aula-quiz')});
em('aula-revisao aula-ajustes',{'Liberar após':F('aula-liberar'),'Pré-requisito':F('aula-prerequisito'),'Comentários':F('aula-comentarios'),'Transcrição':'','Salvar aula':F('curso-aulas')});
ROTA(F('aula-liberar'),{'Na hora':F('aula-ajustes'),'1 dia':F('aula-ajustes'),'3 dias':F('aula-ajustes'),'7 dias':F('aula-ajustes'),'14 dias':F('aula-ajustes'),'21 dias':F('aula-ajustes'),'30 dias':F('aula-ajustes'),'60 dias':F('aula-ajustes'),'90 dias':F('aula-ajustes')});
ROTA(F('aula-prerequisito'),{'Nenhum':F('aula-ajustes'),'Aquecimento':F('aula-ajustes'),'Planilha de ritmo':F('aula-ajustes')});
ROTA(F('aula-comentarios'),{'Como no curso':F('aula-ajustes'),'Ligados':F('aula-ajustes'),'Desligados':F('aula-ajustes')});
ROTA(F('aula-quiz'),{'Nova pergunta':'','Nova opção':'','Salvar aula':F('curso-aulas')});
}
