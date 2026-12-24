/* Mapa dos toques do app único.
   ROTA(de, {'rótulo do que se toca': destino})
   de:      'area/id' (uma tela), 'area' (todas as telas da área), '@chave' (área do app.html, ex.: '@merc') ou '*'.
   rótulo:  aria-label do elemento, ou o 1º <b> dele, ou o texto dele. Sem diferença de maiúscula. Final '*' = começa com.
   destino: 'area/id', '@chave', '@chave:Nome do estado' (botão do app.html), '<' (volta) ou '' (não faz nada). */
const ROTAS={};
const ROTA=(de,m)=>{const t=ROTAS[de]=ROTAS[de]||{};for(const k in m)t[k.toLowerCase()]=m[k]};
ROTA('*',{'Voltar':'<','Fechar':'<','Cancelar':'<','Agora não':'<'});
