/* Toques da área combo (proposta). Formato em base.js. */
(()=>{
const d=v=>!v||v==='<'||v.startsWith('@')||v.includes('/')?v:'combo/'+v;
const T=(ids,m)=>ids.split(' ').forEach(i=>ROTA('combo/'+i,Object.fromEntries(Object.entries(m).map(([k,v])=>[k,d(v)]))));
const ABAS={'Detalhes':'dados','Entrega':'itens','Preço':'preco','Página de venda':'venda'};
T('tipo',{'Consultoria':'','Produto avulso':'ofertas/criar-avulso','Combo':'dados','Cursos e conteúdos':'ofertas/criar-bloqueados','Comunidade e Desafios':''});
T('dados',{'Criar':'vazio'});
T('vazio itens preco',ABAS);
T('vazio itens falta',{'Adicionar ao combo':'adicionar'});
T('adicionar',{'Treino':'escolher','Programa de treino':'escolher','Dieta':'escolher','Protocolo':'escolher','Curso':'escolher','Arquivo':'ofertas/aula-enviar'});
T('escolher',{'Adicionar 1 item':'itens'});
T('escolher-vazio',{'Criar programa':'ofertas/programa-novo'});
T('escolher-erro',{'Tentar novamente':'escolher'});
T('itens',{'Circuito de base':'remover','Base 10 km':'remover','Plano de 1.900 kcal':'remover','Hidratação no treino longo':'remover','Corrida do zero':'remover','Guia de aquecimento':'remover','Salvar entrega':'preco'});
T('remover',{'Remover':'itens'});
T('preco',{'Salvar preço':'pronto'});
T('pronto',{'Publicar oferta':'venda'});
T('venda venda-ja-tem',{'Comprar · R$ 149,00':'usar'});
T('compras',{'Preparação 10 km':'usar'});
T('usar usar-calendario usar-preparando usar-erro',{'Circuito de base':'ofertas/entregue-treino','Plano de 1.900 kcal':'ofertas/entregue-dieta','Hidratação no treino longo':'ofertas/entregue-protocolo','Corrida do zero':'ofertas/transcricao','Guia de aquecimento':'ofertas/pdf'});
T('usar usar-calendario',{'Base 10 km':'ofertas/entregue-programa'});
T('usar',{'Adicionar ao meu calendário':'usar-calendario'});
T('usar-erro',{'Tentar novamente':'usar-preparando'});
})();
