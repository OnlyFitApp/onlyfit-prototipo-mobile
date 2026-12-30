/* Toques da área mercado (mercado, mensagens e lugares). Formato em base.js. */
(()=>{
const A=i=>'mercado/'+i;
const alvo=d=>d===''||d==='<'||d[0]==='@'||d.includes('/')?d:A(d);
const R=(de,m)=>{const o={};for(const k in m)o[k]=alvo(m[k]);for(const i of de.split(' '))ROTA(i[0]==='@'||i==='mercado'?i:A(i),o)};
const COMPRAS='@merc:Minhas compras',CHK='@soc:Registrar check-in';

/* ---------- entradas pelo app ---------- */
R('@merc',{'tudo':'mercado-banner','produtos':'catalogo-fisico','carrinho':'carrinho','ver tudo':'destaques'});
R('@perf',{'mensagens*':'mensagens','enviar mensagem':'conversa','compartilhar perfil':'compartilhado-perfil','produtoskit*':'catalogo-fisico','post de estúdio horizonte*':'unidades-perfil'});
R('@pla',{'mensagens*':'mensagens'});
R('@my',{'notificações, 3 não lidas':'atualizacoes','adicionar localização›':'lugares-lista'});
R('@exp',{'post de estúdio passada*':'local'});
R('@cfg',{'notificações':'ativar-notificacoes','sou afiliado':'copro-lista'});

/* ---------- vitrine ---------- */
const VIT='mercado-banner mercado-banner-sem-destaque mercado-sem-banner mercado-sem-carrossel mercado-carregando mercado-erro mercado-ver-mais mais-vendidos categoria categoria-carregando categoria-erro categoria-vazia ordenar destaques destaques-carregando destaques-erro destaques-vazio';
R(VIT,{'filtrar':'ordenar','ver carrinho':'carrinho','tudo':'mercado-banner','treinos':'categoria','nutrição':'categoria-vazia','produtos':'catalogo-fisico'});
R(VIT.split(' ').filter(i=>i!=='mercado-ver-mais'&&i!=='mais-vendidos').join(' '),{'minhas compras':COMPRAS});
R('mercado-banner mercado-banner-sem-destaque',{'campanha 1 de 2':'negocio','campanha 2 de 2':'destaques'});
R('mercado-banner mercado-sem-banner',{'ver tudo':'destaques'});
R('mais-vendidos destaques',{'limpar':'mercado-banner'});
R('mercado-erro',{'tentar novamente':'mercado-banner'});
R('categoria-erro',{'tentar novamente':'categoria'});
R('destaques-erro',{'tentar novamente':'destaques'});
R('ordenar',{'ver resultados':'mais-vendidos','limpar':'mercado-banner'});
/* cartões de oferta */
R('mercado',{'plano de corrida 10 km':'checkout-escolher','whey baunilha 900 g':'produto','kit de elásticos':'produto-esgotado','hipertrofia em 8 semanas':'@ofe:Curso','protocolo de sono':'protocolos','primeiro triathlon':'gratis-obter','força em casa':'gratis-assinar'});
R('negocio negocio-sem-imagem',{'ver mais':'catalogo-fisico'});
R('negocio-erro',{'tentar novamente':'negocio'});
R('catalogo-fisico catalogo-fisico-carregando catalogo-fisico-vazio catalogo-fisico-erro',{'ver carrinho':'carrinho'});
R('catalogo-fisico',{'ver mais':''});
R('catalogo-fisico-erro',{'tentar novamente':'catalogo-fisico'});

/* ---------- produto, carrinho e pagamento ---------- */
R('produto produto-adicionado produto-esgotado',{'ver carrinho':'carrinho','ver mídia 1':'','ver mídia 2':'','ver mídia 3':'','4,8 · 26 avaliações':'avaliacoes-mais','quantidade':''});
R('produto',{'adicionar ao carrinho':'produto-adicionado'});
R('produto-adicionado',{'adicionar ao carrinho':'carrinho'});
R('produto-esgotado',{'esgotado':''});
R('produto-indisponivel produto-erro',{'tentar novamente':'produto'});
R('carrinho carrinho-vazio carrinho-carregando entrega-receber entrega-retirar revisar reservando loja-revisar reserva-indisponivel pagamento-nao-confirmado pedido-erro carrinho-cpf pago',{'meus pedidos':'pedidos'});
R('carrinho',{'remover produto':'carrinho-vazio','diminuir quantidade':'','aumentar quantidade':'','continuar':'entrega-receber'});
R('entrega-receber entrega-retirar',{'receber':'entrega-receber','retirar':'entrega-retirar','revisar pedido':'revisar'});
R('revisar',{'pagar r$ 327,70':'pagamento-salvo'});
R('pagamento-escolha pagamento-cartao pagamento-salvo pagamento-erro',{'pix':'pagamento-escolha','cartão':'pagamento-cartao'});
R('pagamento-salvo',{'usar outro cartão':'pagamento-cartao','copiar código pix':'reservando','pagar r$ 327,70':'pago-dialogo'});
R('pagamento-cartao',{'pagar r$ 327,70':'pagamento-erro','copiar código pix':'reservando'});
R('pagamento-escolha',{'pagar r$ 327,70':'pagamento-nao-confirmado','copiar código pix':'reservando'});
R('pagamento-erro',{'pagar r$ 327,70':'pago-dialogo'});
R('loja-revisar pedido-erro',{'tentar novamente':'reservando'});
R('carrinho-cpf',{'cadastre seu cpf para continuar.':'@cfg:Dados pessoais'});
R('pago-dialogo',{'ok':'pago'});
R('pago pago-dialogo',{'nota fiscal vinculada':'','br123456789br':'','atualizar':''});
R('pedidos',{'studio norte':'pago','arena sol':'pagamento-nao-confirmado','ver mais':''});
R('pedidos-erro',{'tentar novamente':'pedidos'});

/* ---------- minhas compras, consultoria e assinaturas ---------- */
R('compras-erro',{'tentar novamente':COMPRAS});
R('compras-parcial',{'plano de corrida 10 km':'@merc:Curso','consultoria mensal':'consultoria-cobrar','tentar novamente':COMPRAS});
R('compras-carregando compras-erro compras-parcial',{'filtrar':''});
R('cancelar-agora',{'cancelar renovação':'apple-pedido','cancelar agora':'cancelada-aviso','manter assinatura':'<'});
R('apple-pedido',{'cancelar renovação':'recomecar'});
R('recomecar',{'recomeçar a compra':'@ofe:Assinatura','cancelar renovação':''});
R('consultoria-atraso consultoria-indisponivel consultoria-cobrar',{'formulários':'','relatórios':'','encerrar consultoria':'consultoria-encerrada','falar com marina duarte':'conversa'});
R('consultoria-cobrar',{'cobrar':'consultoria-atraso'});
R('consultoria-encerrada',{'formulários':'','relatórios':''});
R('proposta proposta-erro',{'aceitar proposta':'consultoria-cobrar','recusar proposta':'proposta-recusar'});
R('proposta-recusar',{'recusar proposta':'consultoria-encerrada'});
R('protocolos protocolos-erro',{'rotina da noite':'onlyplay-carregando','hábitos':'protocolos-habitos'});
R('protocolos-habitos',{'rotina da noite':'onlyplay-carregando','hábitos':'protocolos','apagar as luzes':'','leitura':''});
R('onlyplay-erro',{'tentar novamente':'protocolos'});
R('compra-conteudos compra-conteudos-planilha',{'base 10 km':'combo/programa','ver a oferta':''});
R('compra-conteudos',{'plano de 1.900 kcal':'combo/dieta','hidratação no treino longo':'combo/protocolo','guia dos 10 km':'ofertas/pdf','receitas para antes do treino':'ofertas/pdf'});
R('compra-conteudos-planilha',{'planilha dos 10 km':'ofertas/planilha'});
R('compra-indisponivel',{'ver minhas compras':COMPRAS,'tentar novamente':COMPRAS});

/* ---------- avaliações ---------- */
R('avaliacoes-mais',{'ações da avaliação':'avaliacao-menu','carregar mais':'avaliacoes-mais-erro'});
R('avaliacao-menu',{'denunciar spam':'avaliacao-denuncia-ok','denunciar abuso':'avaliacao-denuncia-ok','denunciar fraude':'avaliacao-denuncia-ok','denunciar privacidade':'avaliacao-denuncia-ok','denunciar outro motivo':'avaliacao-denuncia-erro'});
R('avaliacao-denuncia-ok avaliacao-denuncia-erro',{'ações da avaliação':'avaliacao-menu-vendedor'});
R('avaliacao-menu-vendedor',{'responder':'avaliacao-responder','excluir resposta':'avaliacao-excluir-resposta'});
R('avaliacao-responder',{'enviar resposta':'avaliacao-responder-erro'});
R('avaliacao-responder-erro',{'enviar resposta':'avaliacoes-mais'});
R('avaliacao-excluir-resposta',{'excluir resposta':'avaliacoes-mais'});
R('avaliacoes-mais-erro',{'tentar novamente':'avaliacoes-mais'});
R('avaliacoes-erro',{'tentar novamente':'avaliacoes-mais'});

/* ---------- pós-compra e checkout ---------- */
R('confirmado-liberando',{'minhas compras':COMPRAS});
R('confirmado-erro',{'minhas compras':'compras-parcial'});
R('pix-gerado pix-copiado pix-gerando checkout-escolher checkout-falhou',{'pix':'pix-gerado','cartão':'checkout-escolher'});
R('checkout-escolher',{'usar outro cartão':'pix-gerado','copiar código pix':'pix-copiado','pagar r$ 89,00':'oferta-extra'});
R('pix-gerado',{'copiar código pix':'pix-copiado','pagar r$ 89,00':'checkout-falhou'});
R('pix-copiado',{'código copiado':'','pagar r$ 89,00':'confirmado-liberando'});
R('checkout-falhou',{'pagar r$ 89,00':'confirmado-erro','copiar código pix':'pix-copiado'});
R('checkout-erro checkout-moeda',{'tentar novamente':'checkout-escolher'});
R('oferta-extra',{'adicionar':'confirmado-liberando','agora não':'confirmado-liberando'});
R('gratis-obter',{'obter gratuitamente':'gratis-confirmando'});
R('gratis-assinar',{'assinar gratuitamente':'gratis-confirmando'});
R('gratis-confirmando',{'confirmando…':'confirmado-liberando'});
R('clube-assinado',{'assinado':'cancelar-agora'});
R('clube-erro',{'tentar novamente':'clube-assinado'});

/* ---------- cartões e atraso ---------- */
R('adicionar-cartao adicionar-cartao-erro',{'adicionar cartão':''});
R('adicionar-cartao',{'salvar cartão':'adicionar-cartao-erro'});
R('adicionar-cartao-erro',{'salvar cartão':'<'});
R('atraso-faixa atraso-enviado atraso-recusado',{'regularizar pagamento':'atraso-pix'});
R('atraso-pix',{'copiar código pix':'atraso-pix-copiado','cartão':'atraso-banco','pagar r$ 49,90':'atraso-recusado'});
R('atraso-pix-copiado',{'código copiado':'atraso-enviado','cartão':'atraso-banco','pagar r$ 49,90':'atraso-enviado'});
R('atraso-enviado',{'regularizar pagamento':'clube-assinado'});
R('atraso-recusado',{'trocar cartão':'adicionar-cartao'});

/* ---------- financeiro e coprodução ---------- */
R('periodo',{'7 dias':'perfil-inativo','30 dias':'perfil-inativo','personalizado':'periodo'});
R('periodo',{'aplicar':'perfil-inativo'});
R('receber-nao-configurado',{'novo negócio':'','ajuda e suporte':''});
R('perfil-inativo',{'studio norte':'sem-saldo','brl':'periodo'});
R('sem-saldo',{'studio norte':'receber-nao-configurado'});
R('copro-lista',{'método base forte':'copro-gestao','desafio 30 dias':'copro-convite'});
R('copro-lista copro-vazio',{'solicitar saque':'copro-carteira','venda · r$ 44,50':'','reembolso · r$ 44,50':''});
R('copro-lista copro-vazio copro-carteira',{'cancelar':'copro-cancelar'});
R('copro-gestao copro-encerrar',{'adicionar coprodutor':'copro-criar'});
R('copro-gestao',{'propor encerramento':'copro-encerrar'});
R('copro-encerrar',{'confirmar':'copro-gestao'});
R('copro-criar copro-buscar copro-vigencia copro-erro-aviso',{'remover':'copro-gestao','usuário profissional':'copro-buscar','vigência':'copro-vigencia','enviar proposta':'copro-pendente-dono'});
R('copro-buscar',{'marina duarte':'copro-criar','mariana alves':'copro-erro-aviso'});
R('copro-vigencia',{'início opcional':'copro-data','fim opcional':'copro-data'});
R('copro-data',{'confirmar':'copro-vigencia'});
R('copro-convite',{'revisar acordo':'copro-revisar','recusar convite':'copro-recusar'});
R('copro-revisar',{'li e aceito o acordo':'copro-aceito','recusar convite':'copro-recusar'});
R('copro-pendente-dono',{'lembrar convidados':'','cancelar':'copro-cancelar'});
R('copro-cancelar',{'confirmar':'copro-lista'});
R('copro-recusar',{'confirmar':'copro-lista'});
R('copro-carteira',{'confirmar':'copro-lista'});
R('copro-erro',{'tentar novamente':'copro-lista'});

/* ---------- lugares ---------- */
const MAPA='lugares lugares-lista lugares-cartao lugares-filtros lugares-ponto-filtro lugares-carregando lugares-vazio lugares-erro lugares-localizacao mapa-indisponivel lugares-desativado lugares-config-erro mapa-erro mapa-sem-permissao mapa-varios lugar-folha';
R('mercado',{'comunidades':'@exp:Comunidades','pessoas':'@exp:Pessoas','lugares':'lugares'});
R(MAPA,{'filtrar':'lugares-filtros'});
R('lugares lugares-cartao lugares-lista lugares-ponto-filtro mapa-sem-permissao',{'minhas sugestões':'historico','sugerir lugar':'sugerir','studio norte':'lugar-folha','arena sol':'lugares-cartao','parque das águas':'mapa-varios'});
R('lugares',{'minha localização':'mapa-sem-permissao'});
R('lugares-lista',{'minha localização':'lugares','ver mais':''});
R('lugares-filtros',{'aplicar filtros':'lugares-ponto-filtro','limpar':'lugares'});
R('mapa-sem-permissao',{'permitir localização nos ajustes':'lugares'});
R('lugares-erro lugares-config-erro',{'tentar novamente':'lugares'});
R('mapa-erro',{'tentar novamente':'lugares','ver lista':'lugares-lista'});
R('mapa-varios',{'studio norte':'lugar-folha','arena sol':'lugares-cartao'});
R('lugar-folha',{'ver página do local':'local'});
R('lugares-cartao',{'ver página do local ›':'local','studio norte':'lugar-folha'});
R('lugares-cartao lugar-folha',{'fazer check-in':CHK,'como chegar':'','rua das palmeiras, 120 · 350 m':'','seg a sex, 6h às 22h':''});
R('lugar-folha-erro',{'tentar novamente':'lugar-folha'});

/* sugerir lugar */
R('sugerir sugerir-parecidos',{'selecionar':'sugerir-categoria'});
const SUG='sugerir sugerir-parecidos sugerir-enderecos sugerir-mapa sugerir-sem-mapa sugerir-erro lugar-parecido';
R(SUG,{'nome do lugar':'sugerir-parecidos','endereço':'sugerir-enderecos','usar minha localização':'sugerir-sem-mapa','enviar sugestão':'lugar-publicado'});
R('sugerir',{'marcar ponto no mapa':'sugerir-mapa','enviar sugestão':'sugerir-erro'});
R('sugerir-categoria',{'academia':'sugerir-enderecos','arena':'sugerir-enderecos','box de crossfit':'sugerir-enderecos','estúdio de pilates':'sugerir-enderecos','parque':'sugerir-enderecos','piscina':'sugerir-enderecos','restaurante saudável':'sugerir-enderecos'});
R('sugerir-parecidos lugar-parecido',{'studio norte':'local'});
R('lugar-parecido',{'é outra unidade':''});
R('sugerir-enderecos',{'rua das palmeiras, 120 · campinas':'sugerir-mapa','rua das palmeiras, 1200 · campinas':'sugerir-sem-mapa'});
R('sugerir-mapa',{'minha localização':'','enviar sugestão':'lugar-revisao'});
R('sugerir-sem-mapa',{'enviar sugestão':'lugar-parecido'});
R('lugar-publicado',{'ver no mapa':'lugares-cartao','voltar aos lugares':'lugares'});
R('lugar-revisao',{'minhas sugestões':'historico','voltar aos lugares':'lugares'});
R('historico historico-denuncias historico-vazio historico-denuncias-vazio historico-erro',{'sugestões':'historico','denúncias':'historico-denuncias'});
R('historico',{'studio leste':'local','arena vento':'','box pedra':'','ver mais':''});
R('historico-denuncias',{'studio norte':'local','arena sol':'local'});
R('historico-erro',{'tentar novamente':'historico'});

/* página do local */
const LOC='local local-mapa-erro denunciar-lugar-ok denunciar-lugar-erro';
R(LOC+' local-estrutura',{'denunciar lugar':'denunciar-lugar','fazer check-in':CHK,'rua das palmeiras, 120 · 350 m':'lugares-cartao','seg a sex, 6h às 22h':'horario-ver'});
R(LOC,{'★ 4,7 (38) · ver avaliações':'local-avaliacoes','estrutura':'local-estrutura','como chegar':'local-mapa-erro','oficial':'publicacoes-oficial','social':'publicacoes-social'});
R('local-estrutura',{'estrutura':'local','como chegar':'galeria'});
R('local-erro',{'tentar novamente':'local'});
R('denunciar-lugar',{'duplicado':'denunciar-lugar-ok','lugar fechado':'denunciar-lugar-ok','endereço incorreto':'denunciar-lugar-ok','conteúdo impróprio':'denunciar-lugar-erro'});
R('local-avaliacoes local-avaliar-comentario local-avaliar-enviado local-avaliacao-moderacao local-avaliacoes-vazio local-avaliacoes-erro',{'adicionar comentário':'local-avaliar-comentario','estrelas 1*':'local-avaliar-comentario','estrelas 2*':'local-avaliar-comentario','estrelas 3*':'local-avaliar-comentario','estrelas 4*':'local-avaliar-comentario','estrelas 5*':'local-avaliar-comentario','enviar':'local-avaliar-enviado'});
R('local-avaliacoes local-avaliar-enviado local-avaliacao-moderacao',{'mais ações':'local-avaliacao-menu','mais recentes':''});
R('local-avaliar-comentario',{'mais ações':'local-avaliacao-menu-empresa'});
R('local-avaliacao-menu',{'denunciar':'local-avaliacao-denuncia'});
R('local-avaliacao-denuncia',{'enviar':'local-avaliacao-moderacao'});
R('local-avaliacao-menu-empresa',{'responder':'local-avaliacao-responder','solicitar remoção':'local-avaliacao-moderacao'});
R('local-avaliacao-responder',{'enviar':'local-avaliacoes'});
R('local-avaliacoes-erro',{'tentar novamente':'local-avaliacoes'});
R('horario-ver',{'editar horário':'horario-editar','como chegar':''});
R('horario-editar',{'salvar horário':'horario-erro'});
R('horario-erro',{'salvar horário':'horario-ver'});
R('reivindicar',{'reivindicar lugar':'reivindicar-form'});
R('reivindicar-form',{'enviar reivindicação':'reivindicar-erro'});
R('reivindicar-erro',{'enviar reivindicação':'reivindicar-revisao'});
R('publicacoes-oficial publicacoes-social publicacoes-empresa publicacoes-vazio publicacoes-erro galeria galeria-vazia retirar-marcacao-ok retirar-marcacao-erro',{'oficial':'publicacoes-oficial','social':'publicacoes-social'});
R('publicacoes-social',{'@brunolima · treino das 7h':'publicacao-indisponivel','ver mais':'publicacoes-empresa'});
R('publicacoes-empresa retirar-marcacao-erro',{'solicitar retirada de marcação':'retirar-marcacao'});
R('retirar-marcacao',{'enviar':'retirar-marcacao-ok'});
R('publicacoes-erro',{'tentar novamente':'publicacoes-oficial'});
R('galeria',{'fazer check-in':CHK,'como chegar':''});

/* negócio: locais, horários e unidades */
R('meus-locais',{'reivindicações da empresa':'reivindicacoes','studio norte centro':'editar-pagina','studio norte lago':'editar-pagina','presencial':'atendimento-escolha','sim':'atendimento-mapa','meus locais':''});
R('atendimento-escolha',{'online':'atendimento','presencial':'meus-locais','híbrido':'atendimento'});
R('atendimento',{'híbrido':'atendimento-escolha','configurar depois':'atendimento-mapa','salvar':'meus-locais'});
R('atendimento-mapa',{'configurar depois':'atendimento','sim':'meus-locais','não':'atendimento'});
R('editar-pagina editar-pagina-erro',{'★ 4,7 (38) · ver avaliações':'local-avaliacoes','horários para o filtro “aberto agora”':'horarios-semanais','editar horário':'horario-editar','ver página do local':'local','editar página oficial':''});
R('editar-pagina',{'salvar':'editar-pagina-salva','adicionar fotos':'editar-pagina-erro','remover':''});
R('editar-pagina-erro',{'salvar':'editar-pagina-salva'});
R('editar-pagina-salva',{'editar página oficial':'editar-pagina'});
R('horarios-semanais',{'06:00':'horarios-hora','08:00':'horarios-hora','22:00':'horarios-hora','14:00':'horarios-hora','excluir horário':'','adicionar horário':'','salvar horários':'horarios-enviado'});
R('horarios-hora',{'confirmar':'horarios-semanais'});
R('reivindicacoes',{'lugares':'unidades-busca','arena sol':'reivindicar-revisao','studio norte lago':'editar-pagina','box pedra':'reivindicar'});
R('unidades-busca',{'studio norte lago':'reivindicar','limpar':'unidades-busca-vazia','buscar ou reivindicar local':''});
R('unidades-busca-vazia',{'limpar':'unidades-busca'});
R('unidades-perfil',{'unidades':'unidades-perfil-folha'});
R('unidades-perfil-folha',{'studio norte centro':'local','studio norte lago':'local'});

/* ---------- embaixadores, atualizações e aquisição ---------- */
R('explorar-erro',{'tentar novamente':'@exp'});
R('explorar-carregando explorar-erro',{'conteúdo':'@exp:Conteúdo','desafios':'@exp:Desafios'});
R('rede-erro rede-pros-erro',{'tentar novamente':'rede-pros-vazio'});
R('atualizacoes atualizacoes-notificacoes notificacoes-vazio notificacoes-carregando notificacoes-erro notificacao-indisponivel notificacao-lida-depois ultrapassagem ultrapassagem-erro',{'mensagens':'atualizacoes','notificações':'atualizacoes-notificacoes'});
R('atualizacoes-notificacoes notificacoes-vazio notificacoes-carregando notificacoes-erro notificacao-indisponivel notificacao-lida-depois',{'notificações de ultrapassagem':'ultrapassagem'});
R('atualizacoes-notificacoes',{'rui matos convidou você para o time da empresa studio norte':'@cfg:Convite da empresa: Admin','bruno lima curtiu sua publicação':'notificacao-indisponivel','carla reis comentou':'notificacao-lida-depois','marina duarte é seu novo contrato':'proposta'});
R('ultrapassagem',{'notificações de ultrapassagem':'ultrapassagem-erro'});
R('ultrapassagem-erro',{'não foi possível concluir. tente novamente.':'atualizacoes-notificacoes'});
R('notificacoes-erro',{'tentar novamente':'atualizacoes-notificacoes'});
R('ativar-notificacoes',{'ativar notificações':'atualizacoes-notificacoes','agora não':'como-conheceu'});
R('como-conheceu',{'instagram':'como-conheceu-obrigado','indicação de amigo':'como-conheceu-obrigado','meu profissional':'como-conheceu-obrigado','busca na internet':'como-conheceu-obrigado','loja de apps':'como-conheceu-obrigado','outro':'como-conheceu-obrigado','pular':'@my'});

/* ---------- mensagens ---------- */
const CX='mensagens mensagens-filtro mensagens-busca-curta mensagens-carregando mensagens-vazio mensagens-filtro-vazio mensagens-erro mensagens-vinculos-erro mensagens-busca mensagens-busca-vazia mensagens-busca-erro';
R(CX,{'nova conversa':'nova-conversa','todas':'mensagens','meus profissionais':'mensagens-filtro','meus leads':'mensagens-filtro-vazio','minhas conexões':'mensagens-filtro-vazio'});
R('atualizacoes',{'todas':'mensagens','meus profissionais':'mensagens-filtro','meus leads':'mensagens-filtro-vazio','minhas conexões':'mensagens-filtro-vazio'});
R('atualizacoes mensagens mensagens-busca-curta',{'marina duarte':'conversa','bruno lima':'balao-imagem','studio norte':'conversa-somente-leitura'});
R('mensagens-filtro',{'marina duarte':'conversa'});
R('mensagens-busca',{'mar ina duarte':'conversa','bruno lima':'balao-imagem','studio norte':'conversa-somente-leitura'});
R('mensagens-busca-curta mensagens-busca mensagens-busca-vazia mensagens-busca-erro',{'limpar':'mensagens'});
R('mensagens-erro mensagens-vinculos-erro mensagens-busca-erro',{'tentar de novo':'mensagens'});
R('nova-conversa nova-conversa-pessoas nova-conversa-vazio nova-conversa-erro',{'seguindo':'nova-conversa','pessoas':'nova-conversa-pessoas'});
R('nova-conversa',{'marina duarte':'balao-texto','studio norte':'conversa-vazia','carregar mais':''});
R('nova-conversa-erro',{'tentar novamente':'nova-conversa'});
const PAPO='conversa conversa-vazia balao-texto balao-imagem balao-video compartilhado-perfil compartilhado-comunidade compartilhado-comunidade-fechada compartilhado-indisponivel voz voz-tocando';
R(PAPO,{'anexar mídia':'compositor-anexo','gravar áudio':'microfone-negado'});
R('conversa-erro',{'tentar de novo':'conversa'});
R('balao-anexo-indisponivel',{'anexo indisponível. tentar novamente':'balao-imagem'});
R('microfone-negado',{'gravar áudio':'voz','anexar mídia':'compositor-anexo'});
R('voz',{'reproduzir':'voz-tocando'});
R('voz-tocando',{'pausar':'voz'});
R('compositor-texto',{'anexar mídia':'compositor-anexo','enviar':'conversa'});
R('compositor-anexo',{'remover anexo':'compositor-texto','enviar':'compositor-enviando'});
R('compositor-enviando',{'enviar':'compositor-falha'});
R('compositor-falha',{'tentar de novo':'balao-imagem','cancelar':'conversa'});
R('menu-mensagem',{'excluir':'<','denunciar conteúdo':'<','bloquear usuário':'bloquear'});
R('bloquear',{'bloquear':'mensagens'});
})();
