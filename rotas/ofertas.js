/* Toques da área ofertas. Formato em base.js. */
(()=>{
/* "de" e destino sem barra são desta área; T aceita várias telas separadas por espaço. */
const d=v=>!v||v==='<'||v.startsWith('@')||v.includes('/')?v:'ofertas/'+v;
const map=m=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,d(v)]));
const T=(ids,m)=>ids.split(' ').forEach(i=>ROTA('ofertas/'+i,map(m)));

/* ---------- Entradas pelas telas principais ---------- */
ROTA('@cfg',map({
  'Only Play':'only-play',
  'Nova oferta':'combo/tipo',
  'Categorias':'categorias',
  'Editar Clube':'preco-clube',
  'Comunidade':'clube-comunidade',
  'Ver como assinante':'previa','Ver como visitante':'previa',
  'Biblioteca de treinos':'biblioteca',
  'Biblioteca de protocolos':'protocolos-selecionar',
  'Cupons da oferta':'cupons',
  'Adicionar capa':'capa-vazia','Adicionar material':'materiais','Adicionar aula':'aula-passo-aula','Alterar preço':'preco'
}));
for(const a of ['@merc','@ofe'])ROTA(a,map({
  'Acessar conteúdo':'entrega-compra',
  'Combo10 km completo*':'combo/usar', // a linha não tem <b>: vale o texto inteiro
  'Abrir curso':'hub','Abrir Clube':'hub','Continuar curso':'transcricao','Ler e-book':'pdf',
  'Abrir treino':'entregue-treino','Abrir programa':'entregue-programa','Abrir dieta':'entregue-dieta',
  'Concluir pagamento':'pagamento-pendente'
}));

/* ---------- Criar oferta ---------- */
T('criar-avulso',{'Treinos e protocolos':'criar-tipos','Dieta avulsa':'dieta'});
T('criar-tipos',{'Treino avulso':'categoria-campo','Programa de treinos':'categoria-campo','Protocolo':'protocolo'});
T('criar-bloqueados',{'Curso':'curso-sem'});
T('criar-erro',{'Tentar novamente':'criar-avulso'});
T('capa-recorte',{'Confirmar capa':'capa-preenchida'});
T('categorias',{'Corrida':'categoria-nome','Força':'categoria-nome','Nutrição':'categoria-nome','Nova categoria*':'','Adicionar':'categoria-nome'});
T('categoria-nome',{'Salvar':'<'});
T('categoria-campo',{'Sem categoria':'categoria-escolha','Criar':'detalhes'});
T('categoria-escolha',{'Sem categoria':'<','Corrida':'<','Força':'<','E-books e planilhas':'<'});

/* ---------- Gerenciar oferta ---------- */
ROTA('ofertas',map({'Detalhes':'detalhes','Entrega':'materiais','Preço':'preco','Página de venda':'video-plano','Consultoria':'cfg-consultoria','Mais ações':'mais-acoes'}));
T('mais-acoes encerrar-clientes encerrar-compra',{'Complementos':'complementos','Afiliados':'negocios/afiliados-linha','Coprodução':'negocios/time-entrega'});
T('mais-acoes',{'Encerrar':'encerrar','Salvar limites':'limites'});
T('encerrar',{'Encerrar':'encerrar-clientes'});
T('encerrar-clientes',{'Encerrar':'encerrar-compra'});
T('detalhes',{'Trocar capa':'capa-recorte','Salvar detalhes':'publicar-pendencias','Descrição*':'nao-salvo'});
T('nao-salvo',{'Salvar detalhes':'publicar-pendencias','Ir para Salvar detalhes':'publicar-pendencias','Descartar alterações':'descartar','Publicar oferta':'importacao-pendente'});
T('descartar',{'Descartar alterações':'detalhes','Continuar editando':'<'});
T('importacao-pendente',{'Revisar conteúdo':'negocios/revisar-treino','Publicar só com arquivos':'link'});
T('publicar-pendencias',{'Capa':'capa-vazia','Detalhes e preço':'preco','Materiais':'materiais','Ir para os materiais':'materiais','Ir para o curso':'curso-sem','Publicar oferta':''});
T('capa-vazia',{'Adicionar capa':'capa-recorte'});
T('capa-preenchida',{'Trocar capa':'capa-recorte'});
T('nao-encontrada',{'Voltar ao negócio':'negocios/painel-ofertas-aba'});

T('preco',{'mensal':'preco-periodo','Salvar preço':'cotacao','Preço base*':'cotacao'});
T('preco-periodo',{'mensal':'<','a cada 2 meses':'<','trimestral':'<','semestral':'<','anual':'<'});
T('preco-clube',{'Salvar valor mensal':'video-plano'});
T('cotacao',{'mensal':'preco-periodo','Salvar preço':'apple-precos'});
T('cotacao-erro',{'Tentar novamente':'cotacao'});
T('previsao',{'Salvar preço':'<'});
T('previsao-indisponivel',{'Tentar novamente':'previsao'});
T('apple-precos',{'Brasil · BRL':'apple-pais','Automático':'apple-manual','Salvar preços Apple':'video-plano'});
T('apple-manual',{'Brasil · BRL':'apple-pais','Definir valor':'apple-precos','Usar R$ 379,90 na App Store':'teto-loja','Salvar preços Apple':'video-plano'});
T('apple-pais',{'Brasil · BRL':'<','Portugal · EUR':'<','Estados Unidos · USD':'<'});
T('apple-erro',{'Tentar novamente':'apple-precos'});
T('teto-loja',{'Salvar preço':'video-plano'});

T('modalidade-presencial modalidade-online',{'Salvar modalidade':'detalhes'});
T('modalidade-presencial',{'Online':'modalidade-online','Sem data':'modalidade-data','12/01/2027':'modalidade-data'});
T('modalidade-online',{'Presencial':'modalidade-presencial','Híbrido':'modalidade-presencial'});
T('modalidade-data',{'OK':'<'});

T('limites limites-encerradas limites-esgotado limites-invalido',{'Data*':'seletor-data','Horário*':'seletor-hora','Salvar limites':'mais-acoes'});
T('limites-erro',{'Tentar de novo':'limites'});
T('seletor-data seletor-hora',{'OK':'<'});

/* ---------- Entrega ---------- */
T('materiais',{'Adicionar à entrega':'entrega-adicionar','Salvar entrega':'entrega-previa'});
T('entrega-adicionar',{'Arquivo':'aula-enviar','Treino individual':'entrega-conteudos','Programa de treino':'entrega-conteudos','Dieta':'dieta','Protocolo':'protocolos-selecionar'});
T('entrega-conteudos',{'Adicionar à entrega':'<','Ver mais':''});
T('entrega-conteudos-erro',{'Tentar novamente':'entrega-conteudos'});
T('entrega-previa',{'Ver prévia':'previa','Salvar entrega':'video-plano'});
T('protocolos-selecionar',{'Salvar':'<'});
T('protocolos-erro',{'Tentar novamente':'protocolos-selecionar'});
T('entrega-desafio',{'Novo desafio':'@ofe'});
T('entrega-consultoria',{'Clientes':'negocios/painel-clientes','Prazo de resposta':'negocios/prazo-resposta'});
T('cfg-consultoria',{'Clientes':'negocios/painel-clientes','Prazo de resposta':'negocios/prazo-resposta','Salvar configuração':'modalidade-online'});
T('cfg-assinatura',{'Turma Norte':'clube-comunidade','Salvar configuração':'video-plano'});
T('curso-sem',{'Montar conteúdo':'curso-estrutura'});
T('curso-estrutura curso-preparando',{'Editar conteúdo':'cursos'});
T('curso-erro',{'Tentar novamente':'curso-estrutura','Montar conteúdo':'curso-novo'});
T('dieta',{'Adicionar alimento':'dieta-busca','Salvar plano alimentar':'video-plano'});
T('dieta-busca',{'Aveia em flocos':'dieta','Farelo de aveia':'dieta','Limpar':'dieta','Salvar plano alimentar':'video-plano'});
T('dieta-busca-erro',{'Tentar novamente':'dieta-busca'});
T('treino-erro',{'Tentar novamente':'materiais'});
T('dieta-erro',{'Tentar novamente':'dieta'});
T('protocolo',{'Usar protocolo existente':'protocolo-existente','Salvar':'video-plano','Excluir':'protocolo-descartar'});
T('protocolo-bloqueado',{'Usar protocolo existente':'protocolo-existente'});
T('protocolo-descartar',{'Descartar':'protocolo'});
T('protocolo-existente',{'Rotina de sono':'protocolo-bloqueado','Mobilidade diária':'protocolo'});
T('protocolo-existente-erro',{'Tentar novamente':'protocolo-existente'});

/* ---------- Biblioteca e programas ---------- */
T('biblioteca biblioteca-vazia biblioteca-carregando',{'Programas de treinos':'programas','Novo treino':'treino-novo'});
T('biblioteca',{'Circuito de base':'treino-editar','Intervalado 8x400':'treino-editar','Força de pernas':'biblioteca-menu','Ver mais':''});
T('biblioteca-erro',{'Tentar novamente':'biblioteca'});
T('biblioteca-menu',{'Duplicar treino':'treino-duplicar'});
T('treino-duplicar',{'Duplicar':'treino-editar'});
T('treino-novo treino-editar',{'Salvar treino':'biblioteca','Adicionar exercício':''});
T('programas programas-vazio programas-erro',{'Novo programa de treino':'programa-novo'});
T('programas',{'Base 10 km':'programa-editar','Força para corredores':'programa-editar'});
T('programas-erro',{'Tentar novamente':'programas'});
T('programa-novo programa-editar',{'Adicionar treino neste dia':'programa-escolher','Intervalado 8x400':'programa-dia-menu','Salvar':'programas'});
T('programa-dia-menu',{'Mover treino':'programa-mover','Remover':'programa-editar','Mover para cima':'<','Mover para baixo':'<'});
T('programa-mover',{'Quinta':'programa-editar'});
T('programa-escolher',{'Caminhada ativa':'<','Mobilidade de quadril':'<','Circuito de base':'<','Intervalado 8x400':'<'});

/* ---------- Curso ---------- */
T('cursos',{'Corrida do zero':'apresentacao','Força em casa':'revisao-falta','Turma 2025':'revisao-publicado','Novo curso':'curso-novo'});
T('cursos-vazio',{'Criar curso':'curso-novo'});
T('curso-novo',{'Salvar':'apresentacao'});
ROTA('ofertas',map({'Aulas':'aulas-modulos','Apresentação':'apresentacao','Revisão':'revisao'}));
T('aulas-modulos',{'Renomear módulo':'modulo-renomear','Remover':'modulo-remover'});
T('modulo-novo',{'Salvar':'aula-passo-aula'});
T('modulo-renomear',{'Salvar':'<'});
T('modulo-remover aula-remover',{'Remover':'<'});
T('apresentacao',{'Salvar alterações':'modulo-novo','Usar a capa da oferta':'capa-curso'});
T('capa-curso',{'Usar a capa da oferta':'capa-curso-vazia'});
T('capa-curso-vazia',{'Adicionar capa':'capa-curso-pendente'});
T('capa-curso-pendente',{'Salvar capa':'apresentacao','Trocar capa':'capa-recorte'});
T('revisao',{'Publicar':'curso-vincular'});
T('revisao-falta',{'Aula sem conteúdo: Aquecimento':'aula-passo-aula','Pelo menos uma aula':'aula-passo-aula','Módulo sem aulas: Ganhando ritmo':'modulo-novo'});
T('revisao-publicado',{'Como começar':'aula-passo-aula','Aquecimento':'aula-remover'});
T('curso-vincular',{'Vincular à oferta':'curso-publicado'});
T('curso-vincular-erro',{'Vincular à oferta':'curso-publicado'});
T('curso-publicado',{'Voltar para a oferta':'publicar-pendencias'});
/* Nova aula em passos: Aula, Mídia, Complementos, Revisão */
ROTA('ofertas',map({'Mídia':'download-linha','Complementos':'aula-complementos'}));
T('aula-passo-aula',{'Continuar':'download-linha'});
T('aula-enviar',{'PDF':'download-linha','Imagem':'download-linha','Áudio':'download-linha','Link':'aula-link'});
T('aula-link',{'Salvar':'<'});
T('download-linha',{'planilha.pdf':'download-folha','Enviar arquivo':'aula-enviar','Continuar':'aula-complementos'});
T('download-folha',{'Após um prazo':'download-prazo','Imediatamente':'download-folha','Salvar':'<'});
T('download-prazo',{'Imediatamente':'download-folha','Salvar':'<'});
T('download-leitura download-obrigatorio',{'Salvar':'<'});
T('arquivo-formato arquivo-grande arquivo-falha',{'Enviar arquivo':'aula-enviar','Continuar':'aula-complementos'});
T('aula-complementos',{'Treino':'aula-item','Programa de treinos':'aula-item','Protocolo':'aula-item','Dieta':'aula-item','Exercício':'aula-item','Na hora':'aula-liberar','Nenhum':'aula-prerequisito','Como no curso':'aula-comentarios','Transcrição':'','Continuar':'quiz-editor'});
T('aula-liberar',{'1 dia':'<','3 dias':'<','7 dias':'<','14 dias':'<','21 dias':'<','30 dias':'<','60 dias':'<','90 dias':'<','Na hora':'<'});
T('aula-prerequisito',{'Nenhum':'<','Como começar':'<','Aquecimento':'<'});
T('aula-comentarios',{'Como no curso':'<','Ligados':'<','Desligados':'<'});
T('aula-item',{'Circuito de base':'<'});
T('aula-item-erro',{'Tentar novamente':'aula-item'});
T('quiz-editor',{'Continuar':'aula-revisao','Remover':'quiz-editor-vazio'});
T('quiz-editor-vazio',{'Nova pergunta':'quiz-editor','Continuar':'aula-revisao'});
T('aula-revisao',{'Salvar aula':'revisao'});

/* ---------- Página de venda ---------- */
T('video-plano',{'Publicar':'link','Editar página':'guia-1'});
T('video-limite',{'Publicar':'link','Editar página':'configurar'});
T('previa',{'Comprar · R$ 89,00':'app-store'});
T('configurar',{'Escolher imagem de capa':'capa-recorte','Salvar':'previa','Recarregar':'configurar'});
T('configurar-erro',{'Salvar':'configurar','Recarregar':'configurar'});
T('guia-1',{'Editar dados da oferta':'detalhes','Continuar':'guia-2'});
T('guia-2',{'Continuar':'guia-3'});
T('guia-3',{'Continuar':'guia-secao'});
T('guia-secao',{'Continuar':'guia-4'});
T('guia-4',{'Pronto':'editor'});
const EDITORES='editor editor-conflito editor-campos editor-offline editor-inativa';
T(EDITORES,{'Fechar editor':'editor-sair','Ver como visitante':'previa','Mais ações':'editor-menu','Publicar':'video-limite','Adicionar bloco':'bloco-adicionar','Tema':'tema','Modelos':'ia','Versões':'versoes','Planilha semanal':'painel-conteudo','Aulas de técnica':'painel-conteudo'});
T('editor-conflito',{'Recarregar':'editor'});
T('editor-campos',{'Ver':'configurar-erro'});
T('editor-offline editor-erro',{'Tentar de novo':'editor'});
T('editor-menu',{'Despublicar página':'despublicar'});
T('despublicar',{'Despublicar página':'video-plano'});
T('editor-sair',{'Ficar':'<','Sair assim':'video-plano'});
T('bloco-adicionar bloco-mais',{'Capa':'campo-imagem','O que você recebe':'painel-conteudo','Para quem é':'campo-imagem-cheio','Depoimentos':'depoimento-adicionar','Perguntas frequentes':'pergunta-adicionar','Garantia':'painel-estilo'});
T('bloco-adicionar',{'Mais blocos':'bloco-mais'});
T('bloco-mais',{'Quem vai te treinar':'campo-imagem-cheio','Preço':'painel-conteudo','Informações legais':'painel-conteudo','Cupom':'conv-cupom','Contador':'conv-contador','Escassez':'conv-contador','Order bump':'conv-extra','Upsell':'conv-extra','Capa em vídeo':'mov-capa','Sequência de quadros':'mov-quadros','História fixa':'mov-passos','Vídeo na rolagem':'mov-capa','Camadas em paralaxe':'mov-camadas'});
T('fundo',{'Trocar':'campo-imagem-enviando','Limpar':'campo-imagem'});
T('tema',{'Escura':'fundo','Clara':'fundo'});
T('versoes',{'Versão 3':'<','Versão 2':'<'});
T('versoes-erro',{'Tentar de novo':'versoes'});
T('versoes-restaurar-erro',{'Versão 3':'versoes'});
const PAINEIS='painel-conteudo painel-estilo bloco-apagar depoimento-adicionar pergunta-adicionar campo-imagem campo-imagem-cheio campo-imagem-enviando campo-imagem-erro mov-capa mov-quadros mov-passos mov-camadas conv-contador conv-extra conv-cupom';
T(PAINEIS,{'Conteúdo':'painel-conteudo','Estilo':'painel-estilo','Apagar':'bloco-apagar','Pronto':'editor','Duplicar':'<','Esconder':'<'});
T('painel-conteudo',{'Adicionar bloco aqui':'bloco-adicionar'});
T('bloco-apagar',{'Apagar':'editor'});
T('depoimento-adicionar',{'Adicionar depoimento':'','Escolher':'campo-imagem-enviando'});
T('campo-imagem campo-imagem-erro',{'Escolher':'campo-imagem-cheio'});
T('campo-imagem-cheio',{'Trocar':'campo-imagem-enviando','Limpar':'campo-imagem'});
T('mov-capa',{'Trocar':'campo-imagem-enviando','Escolher':'campo-imagem'});
T('ia ia-curta',{'Gerar páginas':'ia-opcoes'});
T('ia-erro',{'Tentar de novo':'ia-opcoes'});
T('ia',{'Descreva o que você vende*':'ia-curta'});
T('ia-opcoes',{'Usar esta':'editor'});
T('link link-sem-visitas',{'Editar endereço':'link-editar'});
T('link',{'Instagram':'','WhatsApp':''});
T('link-editar link-em-uso',{'OK':'link'});
T('link-erro',{'Tentar de novo':'link'});

/* ---------- Cupons e complementos ---------- */
T('cupons',{'NORTE10':'cupom-editar','VOLTA20':'cupom-editar','VERAO':'cupom-editar','OUTONO':'cupom-editar','Carregar mais':'','Novo cupom':'cupom-novo'});
T('cupons-vazio',{'Novo cupom':'cupom-novo'});
T('cupons-erro',{'Tentar de novo':'cupons'});
T('cupom-novo',{'Valor fixo':'cupom-opcoes','Criar cupom':'cupons'});
T('cupom-opcoes',{'Percentual':'cupom-novo','Criar cupom':'cupons'});
T('cupom-invalido',{'Criar cupom':'cupons'});
T('cupom-editar cupom-usos-erro',{'Salvar':'cupons'});
T('complementos-entrada',{'Complementos':'complementos'});
T('complementos',{'Adicionar':'bump-novo','Guia de nutrição':'bump-novo','Aulas de mobilidade':'upsell-novo'});
T('complementos-vazio',{'Adicionar':'bump-novo'});
T('complementos-erro',{'Tentar de novo':'complementos'});
T('bump-novo upsell-novo bump-sem-oferta',{'Salvar':'complementos'});

/* ---------- Comprar ---------- */
T('pagar-erro',{'Tentar novamente':'pagar-consultando'});
T('oferta-erro loja-erro consentimento-falta',{'Tentar novamente':'previa'});
T('pagamento-pendente',{'Ir para pagamento':'app-store'});
T('renovar renovar-retomar',{'Renovar acesso':'app-store'});
T('gratis',{'Obter gratuitamente':'entrega-compra'});
T('app-store',{'Comprar pela App Store*':'oferta-extra'});
T('presencial no-clube contador escassez esgotado depoimentos',{'Comprar · R$ 89,00':'app-store'});
T('oferta-extra',{'Quero também':'oferta-extra-adicionar','Agora não':'entrega-compra'});
T('oferta-extra-adicionar',{'Adicionar':'entrega-compra','Agora não':'entrega-compra'});
T('mov-video',{'Começar':'previa'});

/* ---------- Only Play ---------- */
T('only-play',{'Aulas favoritas':'favoritas','Studio Norte':'hub','Rafael Moura':'hub','Ver mais':'em-alta'});
T('em-alta',{'Corrida do zero':'transcricao','Força em casa':'transcricao','Primeiros 5 km':'conheca','Studio Norte':'hub','Rafael Moura':'hub'});
T('hub hub-sem-resultado',{'Concluídos':'hub-sem-resultado','Acesso encerrado':'acesso-expirado','Em andamento':'hub'});
T('hub',{'Filtrar':'hub-filtro','Corrida do zero':'transcricao','Força em casa':'transcricao','Mobilidade diária':'transcricao','Como respirar':'transcricao','Ver mais':'conheca'});
T('hub-filtro',{'Todos':'<','Cursos':'<','Vídeos':'<','Artigos':'<'});
T('conheca',{'Corrida do zero':'transcricao','Consultoria Performance':'previa','Plano Corrida 10 km':'previa','Ver mais':''});
T('conheca-erro',{'Tentar novamente':'conheca'});
T('hub-erro',{'Tentar novamente':'only-play'});
T('hub-sem-resultado',{'Limpar filtros':'hub'});
T('hub-acesso acesso-expirado',{'Ver minhas compras':'ver-compras'});
T('ver-compras',{'Ver minhas compras':'@merc:Minhas compras','Corrida do zero':'transcricao'});

/* ---------- Curso e materiais ---------- */
const AULA='transcricao transcricao-indisponivel comentario-responder comentario-editar comentarios-carregando comentarios-erro quiz-cartao aula-material-aluno';
T(AULA,{'Sobre':'quiz-cartao','Materiais':'aula-material-aluno','Comentários':'comentario-responder','Transcrição':'transcricao'});
T('transcricao',{'Pinça no vídeo':'aula-pinca'});
T('aula-pinca',{'Soltar':'<'});
T('video-indisponivel',{'Tentar de novo':'transcricao'});
T('comentario-responder comentario-editar',{'Mais ações':'comentario-menu','Enviar':'comentario-responder'});
T('comentario-menu',{'Responder':'comentario-responder','Editar comentário':'comentario-editar','Excluir comentário':'comentario-excluir','Remover como moderador':'comentario-excluir','Denunciar comentário':'comentario-denunciar'});
T('comentario-excluir comentario-denunciar',{'Confirmar':'comentario-responder'});
T('comentarios-erro',{'Tentar novamente':'comentario-responder'});
T('quiz-cartao',{'Responder de novo':'quiz-pergunta'});
T('quiz-pergunta',{'Próxima':'quiz-aprovado','Correr no máximo':'quiz-reprovado'});
T('sem-conexao',{'Tentar novamente':'transcricao'});
T('favoritas',{'Como começar':'transcricao','Agachamento sem dor':'video-indisponivel'});
T('favoritas-erro',{'Tentar novamente':'favoritas'});
T('pdf-erro',{'Tentar novamente':'pdf'});
T('planilha-erro',{'Tentar novamente':'planilha'});
T('texto-erro',{'Tentar novamente':'texto'});
T('materiais-compra',{'guia-aquecimento.pdf':'pdf','planilha-10km.xlsx':'planilha'});
T('entrega-compra',{'guia-aquecimento.pdf':'materiais-compra','Base 10 km':'entrega-calendario','Treino intervalado':'entregue-treino'});
T('entrega-preparando',{'guia-aquecimento.pdf':'pdf','Tentar novamente':'entrega-calendario'});
T('entrega-calendario',{'guia-aquecimento.pdf':'pdf','Adicionar ao meu calendário':'entrega-preparando','Ver na Biblioteca':'entregue-programa','Treino intervalado':'entregue-treino'});
T('entregue-treino entregue-erro',{'Adicionar à biblioteca':'entregue-adicionado'});
T('entregue-programa',{'Na sua biblioteca · Abrir':'entregue-exercicio'});
T('entregue-dieta entregue-protocolo',{'Adicionar à biblioteca':'entregue-adicionado'});
T('entregue-indisponivel',{'Tentar novamente':'entrega-compra'});
})();
