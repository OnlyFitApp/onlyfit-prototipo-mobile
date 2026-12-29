/* Toques da área treino. Formato em base.js. */
(()=>{
const T=(de,m)=>{const d=v=>v===''||v==='<'||v[0]==='@'||v.includes('/')?v:'treino/'+v;for(const k in m)m[k]=d(m[k]);ROTA(de[0]==='@'?de:'treino/'+de,m)};
const em=(ids,m)=>ids.split(' ').forEach(id=>T(id,{...m}));

/* Entradas pelas telas principais */
ROTA('@my',{'Iniciar treino':'treino/corrida','Retomar treino':'treino/retomar-treino','Ver treino':'@cal:Ficha do treino','Acessar biblioteca':'treino/adquiridos','Música':'treino/musicas'});
ROTA('@cal',{'Iniciar atividade':'treino/atividade-modalidade','Registrar atividade':'treino/registrar','Registrar atividade realizada':'treino/registrar',
  'Marcar Corrida leve 45 min':'treino/treino-feito','Corrida leve 45 min':'treino/corrida','Marcar Força A: pernas':'treino/treino-feito',
  'Força C: corpo todo':'treino/revisar','Marcar Força C: corpo todo':'treino/revisar-incompleto','Mobilidade de quadril':'treino/mobilidade',
  'Adquiridos':'treino/adquiridos','Consultorias':'treino/consultorias','Meus treinos':'treino/meus-treinos','Opções de *':'treino/treino-menu'});
ROTA('@ia',{'Abrir Biblioteca':'treino/meus-treinos','Ver treino':'@cal:Ficha do treino'});
ROTA('@cfg',{'Biblioteca de treinos':'treino/meus-treinos','Biblioteca':'treino/adquiridos','Programa de treino':'treino/programa'});
ROTA('@nd',{'Capa':'treino/capa-origem'});

/* ---------- Iniciar e registrar atividade ---------- */
em('atividade-modalidade atividade-falha atividade-retomar',{'Musculação':'@cal:Musculação','Corrida':'corrida','Caminhada':'caminhada','Natação':'natacao','Ciclismo':'pedal',
  'CrossFit':'crossfit','HYROX':'hyrox','HIIT':'hiit','Lutas':'lutas','Mobilidade':'mobilidade','Funcional':'funcional','Yoga':'yoga','Pilates':'pilates','Outro':'outro'});
T('atividade-modalidade',{'Iniciar atividade':'atividade-retomar'});
T('atividade-falha',{'Iniciar atividade':'corrida'});
T('atividade-retomar',{'Retomar treino':'descanso'});
T('atividade-erro-lista',{'Tentar novamente':'atividade-modalidade'});

em('registrar registrar-corrida registrar-erro',{'Tipo':'registrar-tipo','Treino correspondente (opcional)':'registrar-treino','Data':'registrar-data','Horário de início (opcional)':'registrar-hora','Registrar':'treino-feito-aviso'});
T('registrar-tipo',{'Corrida':'registrar-corrida','Musculação':'registrar'});
T('registrar-treino',{'Nenhum treino':'registrar','Força A: pernas':'registrar','Corrida leve':'registrar-corrida'});
T('registrar-data',{'OK':'registrar','Cancelar':'<'});
T('registrar-hora',{'OK':'registrar'});
T('treino-feito',{'Mais detalhes':'treino-feito-detalhes','Salvar':'treino-feito-aviso','Data':'registrar-data'});
T('treino-feito-detalhes',{'Mais detalhes':'treino-feito','Salvar':'treino-feito-aviso','Tipo':'registrar-tipo','Horário de início (opcional)':'registrar-hora','Data':'registrar-data'});
T('treino-feito-aviso',{'Adicionar detalhes do treino':'treino-feito-detalhes'});

/* ---------- Biblioteca ---------- */
ROTA('treino',{'Gratuitos':'@cal:Biblioteca','Adquiridos':'treino/adquiridos','Consultorias':'treino/consultorias','Meus treinos':'treino/meus-treinos'});
T('adquiridos-combo-treino',{'10 km completo':'adquiridos','Circuito de base':'adquiridos-combo','Agachamento livre':'combo/exercicio','Base 10 km':'combo/programa'});
T('adquiridos-combo',{'10 km completo':'adquiridos','Circuito de base':'adquiridos-combo-treino','Base 10 km':'combo/programa','Opções de Circuito de base':'treino-menu','Opções de Base 10 km':'treino-menu'});
em('adquiridos adquiridos-aberto adquiridos-indisponivel',{'10 km completo':'adquiridos-combo','Força em casa com halteres':'adquiridos-aberto','Condicionamento total':'adquiridos-indisponivel','Primeiros 5 km':'corrida','Base de força em 8 semanas':'programa'});
T('adquiridos-aberto',{'Força em casa com halteres':'adquiridos','Força em casa A':'@cal:Ficha do treino','Força em casa B':'@cal:Ficha com blocos','Opções de Força em casa A':'treino-menu','Opções de Força em casa B':'treino-menu'});
em('consultorias responsavel',{'Consultoria de força':'consultoria-aberta','Assessoria de corrida':'consultoria-sem-treino','Consultoria funcional':'responsavel','Ver histórico':'@cal'});
T('consultoria-aberta',{'Consultoria de força':'responsavel','Força A: pernas':'retomar-treino','Força B: costas e ombros':'@cal:Ficha do treino','Opções de Força A: pernas':'treino-menu','Opções de Força B: costas e ombros':'treino-menu'});
T('consultoria-sem-treino',{'Consultoria de força':'consultorias'});
em('meus-treinos treino-excluir',{'Criar novo treino':'@tre','Peito e tríceps':'meus-treinos-aberto','Corrida intervalada':'zonas','Circuito de sábado':'treino-deslizar-editar'});
em('limite-gratis limite-premium limite-acima',{'Peito e tríceps':'meus-treinos-aberto','Corrida intervalada':'zonas','Circuito de sábado':'treino-deslizar-editar'});
T('meus-treinos-aberto',{'Criar novo treino':'@tre'});
T('meus-treinos-aberto',{'Peito e tríceps':'treino-menu'});
T('treino-menu',{'Duplicar':'meus-treinos','Adicionar para hoje':'@cal','Adicionar ao calendário':'@tre:Agenda vazia','Editar treino':'grupo-lista','Excluir':'treino-excluir'});
T('treino-deslizar-editar',{'Corrida intervalada':'treino-deslizar-excluir','Criar novo treino':'@tre'});
T('treino-deslizar-excluir',{'Corrida intervalada':'zonas','Criar novo treino':'@tre'});
T('treino-excluir',{'Excluir':'meus-treinos'});
T('vazio-adquiridos',{'Explorar treinos':'@exp'});
T('vazio-consultorias',{'Encontrar profissionais':'@exp'});
T('vazio-meus',{'Criar meu primeiro treino':'@tre'});
T('biblioteca-erro',{'Tentar novamente':'meus-treinos'});

/* ---------- Programas ---------- */
em('programa programa-sem-calendario',{'Adicionar ao meu calendário':'programa-data','Personalizar programa':'programa-personalizar',
  'Agachamento e empurrar':'programa-sem-calendario','Terra e puxar':'programa-sem-calendario','Corpo inteiro':'programa-sem-calendario'});
T('programa-data',{'OK':'programa-aplicado','Hoje':'programa-aplicado'});
em('programa-aplicado programa-analytics-erro',{'Personalizar programa':'programa-personalizar','Alterar data inicial':'programa-alterar-data','Remover aplicação':'programa-remover',
  'Agachamento e empurrar':'sessao-personalizar','Terra e puxar':'sessao-personalizar','Corpo inteiro':'sessao-personalizar'});
T('programa-analytics-erro',{'Tentar novamente':'programa-aplicado'});
T('programa-erro',{'Tentar novamente':'programa'});
T('programa-personalizar',{'Salvar':'<'});
T('programa-alterar-data',{'OK':'programa-aplicado'});
T('programa-remover',{'Remover':'programa'});
em('sessao-personalizar sessao-data',{'Salvar':'programa-aplicado'});
T('sessao-personalizar',{'04/01/2027':'sessao-data'});
T('sessao-data',{'OK':'<'});
T('sessao-erro',{'Tentar novamente':'sessao-personalizar'});

/* ---------- Criar e editar treino ---------- */
em('grupo-lista grupo-menu grupo-editar',{'Agrupar exercícios':'grupo-tipo','Opções do grupo':'grupo-menu','Continuar':'@tre:Revisão'});
T('grupo-lista',{'Adicionar exercício':'@tre:Adicionar exercício','Supino reto':'exercicio-menu','Remada curvada':'exercicio-menu','Desenvolvimento com halteres':'exercicio-menu','Rosca martelo':'exercicio-menu'});
T('grupo-tipo',{'Bi-set':'grupo-criar','Superset':'grupo-por-exercicio','Tri-set':'grupo-reduzir','Circuito':'grupo-limite'});
em('grupo-criar grupo-por-exercicio grupo-reduzir grupo-limite',{'Criar grupo':'grupo-lista','Por exercício':'grupo-por-exercicio','Entre voltas':'grupo-criar'});
T('grupo-editar',{'Salvar grupo':'grupo-lista','Desagrupar exercícios':'grupo-lista'});
T('grupo-menu',{'Editar grupo':'grupo-editar','Mover grupo acima':'grupo-lista','Mover grupo abaixo':'grupo-lista'});
em('zonas zonas-vazio zonas-erro',{'Salvar':'<'});
T('zonas',{'Pace absoluto':'zonas-indicador'});
T('zonas-vazio',{'Não informado':'zonas-indicador','Adicionar zona':'zonas'});
T('zonas-indicador',{'Não informado':'zonas-vazio','Pace absoluto':'zonas','Velocidade absoluta':'zonas','Frequência cardíaca absoluta':'zonas','Outro':'zonas'});
T('exercicio-menu',{'Editar exercício':'exercicio-editar','Excluir exercício':'exercicio-excluir'});
T('exercicio-excluir',{'Excluir exercício':'grupo-lista'});
em('exercicio-editar exercicio-editar-link exercicio-editar-enviando exercicio-editar-erro exercicio-editar-conflito',{'Salvar':'grupo-lista'});
T('exercicio-editar',{'Trocar':'exercicio-editar-enviando','Remover':'exercicio-editar-link','Adicionar':'exercicio-editar-link'});
T('exercicio-erro',{'Tentar novamente':'exercicio-editar'});

/* ---------- Ficha, finalização e treino feito ---------- */
T('ficha-menu',{'Descartar execução':'@cal:Musculação: descartar','Retomar treino':'descanso','Mostrar menu':'<'});
em('exercicio-detalhes exercicio-detalhes-series',{'Retomar treino':'descanso'});
T('exercicio-detalhes',{'Cadência':'exercicio-detalhes-series'});
T('retomar-treino',{'Retomar treino':'descanso'});
T('retomar-erro',{'Tentar novamente':'retomar-treino'});
T('status',{'Concluído':'revisar','Parcial':'revisar-incompleto','Não realizado':'vinculo'});
em('como-foi como-foi-invalido',{'Continuar':'revisar'});
T('como-foi-editar',{'Salvar alterações':'revisar'});
em('revisar revisar-incompleto',{'Refazer treino':'refazer','Ver exercícios':'@cal:Treino feito: exercícios','Compartilhar atividade':'@soc','Tempo':'duracao'});
T('revisar',{'Execução':'como-foi-editar','Excluir':'excluir-feito'});
T('revisar-incompleto',{'Execução':'status','Excluir':'excluir-refeito'});
T('refazer',{'Refazer treino':'descanso'});
T('duracao',{'Salvar alterações':'revisar'});
T('duracao-invalida',{'Salvar alterações':'revisar'});
T('vinculo',{'Força A: pernas':'revisar','Corrida leve':'vinculo-sem-treino'});
T('excluir-feito',{'Excluir':'@cal'});
T('excluir-refeito',{'Excluir':'@cal'});

/* ---------- Execução ---------- */
T('reabrir',{'Reabrir':'descanso','Levantamento terra':'exercicio-detalhes','Opções do treino':'ficha-menu'});
T('descanso',{'Série 1':'reabrir','Série 2':'reabrir','Série 3':'reabrir','Levantamento terra':'exercicio-detalhes','Opções do treino':'ficha-menu','Pular descanso':'@cal:Musculação','Voltar':'descanso-flutuante'});
T('descanso-flutuante',{'Força A: pernas':'descanso-retomar','Ocultar lembrete deste treino':'<'});
T('descanso-retomar',{'Ocultar lembrete deste treino':'<'});

const players='corrida corrida-gps corrida-orientacoes corrida-automatica caminhada pedal natacao hiit funcional crossfit hyrox yoga pilates mobilidade lutas outro campos-realizado';
em(players,{'Opções do treino':'player-menu','Encerrar treino':'como-foi'});
em('caminhada pedal natacao hiit funcional crossfit hyrox yoga pilates mobilidade lutas outro',{'Concluir etapa':'como-foi'});
T('corrida',{'Concluir etapa':'campos-realizado','Etapa anterior':'corrida-gps','Recuperação':'recuperacao'});
T('corrida-gps',{'Medir com GPS':'corrida','Concluir etapa':'campos-realizado','Recuperação':'recuperacao'});
T('corrida-orientacoes',{'Concluir etapa':'campos-realizado','Recuperação':'recuperacao'});
T('campos-realizado',{'Próxima etapa':'recuperacao','Recuperação':'recuperacao'});
T('corrida-automatica',{'Ver etapas':'etapas'});
T('caminhada',{'Medir com GPS':'corrida'});
em('recuperacao recuperacao-pausada',{'Opções do treino':'player-menu','Encerrar treino':'como-foi','Encerrar recuperação':'corrida','Pular descanso':'corrida','Etapa anterior':'recuperacao-pausada'});
T('recuperacao-pausada',{'Etapa anterior':'corrida'});
T('player-menu',{'Ver etapas':'etapas','Orientações da etapa':'corrida-orientacoes','Descartar execução':'@cal:Musculação: descartar'});
T('player-menu-lista',{'Voltar ao modo guiado':'corrida','Orientações da etapa':'orientacoes','Descartar execução':'@cal:Musculação: descartar'});
em('etapas etapa-detalhe etapa-detalhe-atual',{'Opções do treino':'player-menu-lista','Encerrar treino':'como-foi','Finalizar · 1/5':'como-foi'});
T('etapas',{'Aquecimento':'etapa-detalhe-atual','Tiro de 400 m':'etapa-detalhe','Tiro de 400 m (2)':'etapa-detalhe','Recuperação':'recuperacao','Volta à calma':'corrida-automatica'});
T('etapa-detalhe',{'Iniciar etapa':'corrida'});

/* ---------- Publicação e música ---------- */
T('capa-origem',{'Tirar foto':'camera-negada','Da galeria':'<'});
em('musicas musicas-tocando musicas-falha-tocar',{'Usar':'editor'});
T('musicas',{'Ouvir':'musicas-tocando'});
T('musicas-tocando',{'Pausar':'musicas','Usar':'editor-fotos'});
T('musicas-erro',{'Tentar novamente':'musicas'});
T('musicas-vazio',{'Limpar':'musicas'});
em('editor editor-fotos editor-sem-som editor-pausado trecho',{'OK':'credito-feed','Cancelar':'<','Volume':'volume','Trocar':'musicas','Remover':'<'});
T('editor-fotos',{'Volume':'volume-fotos'});
em('credito-feed creditos creditos-ia',{'Créditos da música':'creditos'});
T('creditos',{'Abrir fonte':'creditos-ia'});
})();
