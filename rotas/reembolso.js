/* Toques da área reembolso (desistência e contestação). Formato em base.js. */
(()=>{
const R=(de,m)=>{const o={};for(const k in m){const d=m[k];o[k]=d===''||d==='<'||d[0]==='@'||d.includes('/')?d:'reembolso/'+d}for(const i of de.split(' '))ROTA(i[0]==='@'?i:'reembolso/'+i,o)};
const L='@merc:Minhas compras';
R('@merc',{'desistir da compra':'compra'});
R('compra fisico euro-servico',{'desistir da compra*':'desistir'});
R('compra compra-contestar euro-digital euro-servico fisico loja desistencia-analise consultoria-analise contestacao-analise aprovada reembolsada devolucao-atrasada contestacao-rejeitada desistencia-rejeitada fisico-aprovado',{'ver a oferta':''});
R('desistir desistir-erro',{'confirmar desistência':'desistencia-analise','voltar':'compra'});
R('desistir-enviando',{'voltar':'compra'});
R('combo premium',{'confirmar desistência':'desistencia-analise'});
R('consultoria',{'confirmar desistência':'consultoria-analise'});
R('desistencia-analise consultoria-analise',{'manter a compra':'desistencia-manter'});
R('desistencia-manter',{'manter a compra':'compra'});
R('compra-contestar euro-digital',{'contestar compra':'contestar'});
R('contestar',{'não consigo acessar':'contestar-preenchido','conteúdo diferente do anunciado':'contestar-preenchido','o profissional não entregou':'contestar-preenchido','cobrança em dobro':'contestar-preenchido','não reconheço esta compra':'contestar-preenchido','outro motivo':'contestar-preenchido'});
R('contestar-preenchido contestar-erro',{'enviar contestação':'contestacao-analise'});
R('contestacao-analise',{'retirar contestação':'contestacao-retirar'});
R('contestacao-retirar',{'retirar contestação':'compra-contestar'});
R('devolucao-atrasada contestacao-rejeitada desistencia-rejeitada',{'falar com o suporte':''});
R('fisico-aprovado',{'combinar envio com loja trilha norte':'mercado/conversa'});
R('loja',{'pedir reembolso à apple':''});
R('euro-aceite',{'quero acesso agora*':'euro-aceite-marcado'});
R('euro-aceite-marcado',{'quero acesso agora*':'euro-aceite','pagar € 12,00':'euro-digital'});
R('lista',{'guia dos 10 km':'desistencia-analise','força em 8 semanas':'contestacao-analise','combo hyrox completo':'combo','protocolo de sono':'reembolsada','filtrar':''});
R('avisos',{'compra reembolsada':'reembolsada','desistência aprovada':'aprovada','contestação não aprovada':'contestacao-rejeitada','contestação em análise':'contestacao-analise','desistência em análise':'desistencia-analise','mensagens':'mercado/atualizacoes'});
})();
