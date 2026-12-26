/* Toques da área conta. Formato em base.js. */
{
const C=id=>'conta/'+id, em=(ids,m)=>ids.split(' ').forEach(id=>ROTA(C(id),m));
const MENU_EMP='@emp:Menu no modo empresa';

/* ---------- entradas pelo app.html ---------- */
ROTA('@cfg',{'Sair da conta':C('tipo-conta'),'Revisar':C('documentos-vigentes'),'Entrar como @estudiopassada':MENU_EMP});
ROTA('@emp',{'Continuar com e-mail':C('login-email'),'Criar conta':C('cad-idioma'),'Continuar':'@emp:E-mail não confirmado',
  'Brasil':C('emp-dados-registro'),'Portugal':C('emp-docs-pt-codigo'),'Montar o time':C('time'),'Perfil da empresa':C('perfil-empresa-analise'),
  'Editar perfil':C('perfil-empresa'),'Financeiro':C('saque-painel'),'Privacidade e termos':C('termos-contratos'),'Preferências':'@cfg:Preferências'});
ROTA('@perf',{'4800 Seguidores':C('seguidores'),'2700 Seguidores':C('seguidores'),'920 Seguidores':C('seguidores'),
  '312 Seguindo':C('seguindo-vazio'),'184 Seguindo':C('seguindo-vazio'),'41 Seguindo':C('seguindo-vazio'),'Mais ações':C('publico-acoes')});
ROTA('@merc',{'Termos da autorização':C('dados-termos')});

/* ---------- entrada e login ---------- */
ROTA('conta',{'Entrar':C('login-email'),'Criar conta':C('cad-idioma'),'Esqueci minha senha':C('link-conta-social'),'Voltar para o login':C('login-email'),'Ir para o login':C('login-email'),'Mostrar senha':''});
ROTA(C('tipo-conta'),{'Perfil pessoal':C('cad-idioma'),'Conta empresarial':'@emp:Entrar ou cadastrar','Continuar com e-mail':C('login-email'),'Criar conta':''});
em('login-email login-erro aviso-email-confirmado aviso-concluir-perfil aviso-entrar-senha aviso-nao-encontrado aviso-excluido aviso-descartado login-mfa',{'Entrar':'@my'});
ROTA(C('aviso-senha-alterada'),{'Entrar':C('login-mfa')});
ROTA(C('aviso-concluir-perfil'),{'Entrar':C('onb-salvo')});
ROTA(C('login-institucional'),{'Acesso institucional':'@my'});
/* o toque em reenviar faz o papel do link recebido por e-mail */
ROTA(C('link-conta-social'),{'Reenviar em 52 s':C('senha-nova')});
em('acesso-erro acesso-sem-conexao',{'Tentar novamente':C('login-email'),'Sair':C('tipo-conta')});
ROTA(C('acesso-menor'),{'Sair':C('tipo-conta')});

/* ---------- cadastro pessoal ---------- */
ROTA(C('cad-idioma'),{'Português':'','English':'','Continuar':C('cad-nome-disponivel')});
em('cad-nome-disponivel cad-nome-indisponivel',{'Continuar':C('cad-sobre')});
em('cad-sobre cad-nascimento cad-pais',{'Data de nascimento':C('cad-nascimento'),'País onde você mora*':C('cad-pais'),'Continuar':C('cad-contato')});
ROTA(C('cad-nascimento'),{'OK':C('cad-sobre')});
ROTA(C('cad-pais'),Object.fromEntries(['🇧🇷','🇵🇹','🇺🇸','🇦🇷','🇨🇱','🇿🇦','🇦🇹','🇩🇰'].map(b=>[b+'*',C('cad-sobre')])));
ROTA(C('cad-contato'),{'Continuar':C('cad-senha')});
ROTA(C('cad-senha'),{'Continuar':C('cad-termos')});
ROTA(C('cad-termos'),{'Criar conta':C('email-confirmar')});
ROTA(C('cad-termos-erro'),{'Tentar novamente':C('cad-termos'),'Criar conta':C('cad-termos')});
ROTA('conta',{'Abrir meu e-mail':C('aviso-email-confirmado'),'Já confirmei meu e-mail':C('espera'),'Reenviar link':C('email-reenviado'),'Corrigir e-mail':C('cad-corrigir'),'Menos um sócio':'','Enviar comprovante':''});
em('email-confirmar email-digitar email-link-expirado email-sem-app email-reenviado',{'Sair':C('tipo-conta')});
em('cad-corrigir cad-excluir',{'Salvar e reenviar':C('email-reenviado'),'Excluir cadastro e começar de novo':C('cad-excluir')});
ROTA(C('cad-excluir'),{'Excluir':C('aviso-descartado')});
ROTA(C('senha-nova'),{'Salvar nova senha':C('aviso-senha-alterada')});
em('espera espera-erro',{'Entrar com o código':C('onb-salvo'),'Sair':C('tipo-conta')});
ROTA(C('onb-erro'),{'Tentar novamente':C('onb-salvo'),'Sair':C('onb-sair')});
ROTA(C('onb-salvo'),{'Começar':C('perfil-sem-publicacoes'),'Sair':C('onb-sair')});
ROTA(C('onb-sair'),{'Sair':C('tipo-conta'),'Continuar cadastro':C('onb-salvo')});
ROTA(C('documentos-vigentes'),{'Sair':C('tipo-conta'),'Abrir documento':'','Aceitar e continuar':'@my'});

/* ---------- empresa ---------- */
ROTA(C('emp-corrigir-email'),{'Salvar e reenviar':'@emp:E-mail não confirmado'});
ROTA(C('emp-dados-registro'),{'Continuar':C('emp-dados-perfil')});
ROTA(C('emp-dados-perfil'),{'Continuar':C('emp-docs-socios')});
em('emp-docs-socios emp-docs-br emp-docs-faltando emp-docs-pt-codigo emp-docs-pt-arquivo',{'Continuar depois':'@emp:Login com 2 ou mais empresas'});
ROTA(C('emp-docs-socios'),{'Mais um sócio':C('emp-docs-br'),'Enviar arquivo':C('emp-docs-br'),'Continuar':C('emp-docs-faltando')});
ROTA(C('emp-docs-faltando'),{'Enviar arquivo':C('emp-docs-br'),'Continuar':''});
ROTA(C('emp-docs-br'),{'Remover':C('emp-docs-socios'),'Continuar':C('emp-revisao')});
em('emp-docs-pt-codigo emp-docs-pt-arquivo',{'Tenho o código':C('emp-docs-pt-codigo'),'Enviar o arquivo':C('emp-docs-pt-arquivo'),'Continuar':C('emp-revisao')});
ROTA(C('emp-docs-pt-codigo'),{'Usar código':C('emp-revisao')});
ROTA(C('emp-docs-pt-arquivo'),{'Enviar arquivo':C('emp-revisao')});
ROTA(C('emp-revisao'),{'Editar':C('emp-dados-registro'),'Abrir documento':'','Enviar para análise':'@emp:Em análise'});
ROTA(C('emp-termos-indisponiveis'),{'Editar':C('emp-dados-registro'),'Tentar novamente':C('emp-revisao')});
ROTA(C('emp-erro'),{'Tentar novamente':C('emp-dados-registro')});
em('emp-aviso-sessao emp-aviso-saiu emp-aviso-inativa',{'Studio Norte':MENU_EMP,'Academia Forte':MENU_EMP,'Cadastrar outra empresa':'@emp:Continuar cadastro','Sair':'@emp:Entrar ou cadastrar'});
ROTA(C('convite-aceitar'),{'Aceitar convite':MENU_EMP,'Usar outra conta':C('login-email')});
ROTA(C('convite-entrar'),{'Entrar na OnlyFit':C('login-email'),'Criar conta pessoal':C('cad-idioma')});
ROTA(C('convite-expirado'),{'Tentar novamente':C('convite-aceitar')});

/* ---------- time, perfil da empresa e dinheiro ---------- */
em('time time-vazio',{'Convidar':C('time-convidar'),'Sair do time':C('time-sair'),'Ana Costa*':C('time-titular')});
ROTA(C('time'),{'Bruno Lima':C('time-membro'),'Diego Prado':C('time-membro'),'Carla Souza':C('time-convite'),'Rafael Moura você':''});
em('time-erro time-status',{'Tentar novamente':C('time')});
ROTA(C('time-convidar'),{'Enviar convite':C('time'),'Admin':'','Editor':''});
ROTA(C('time-membro'),{'Remover do time':C('time-remover'),'Admin':C('time'),'Editor':C('time')});
ROTA(C('time-convite'),{'Reenviar convite':C('time'),'Cancelar convite':C('time-cancelar-convite')});
ROTA(C('time-remover'),{'Remover do time':C('time')});
ROTA(C('time-cancelar-convite'),{'Cancelar convite':C('time')});
ROTA(C('time-sair'),{'Sair do time':C('emp-aviso-saiu')});
em('perfil-empresa perfil-empresa-analise',{'Foto do perfil':'','Salvar alterações':C('perfil-empresa-analise')});
ROTA(C('perfil-empresa-erro'),{'Tentar novamente':C('perfil-empresa')});
em('recebimento recebimento-vazio',{'Cadastrar conta':C('conta-pix')});
ROTA(C('recebimento'),{'Remover':C('conta-remover')});
ROTA(C('recebimento-erro'),{'Tentar novamente':C('recebimento')});
em('conta-pix conta-banco conta-iban',{'Pix (chave CNPJ)':C('conta-pix'),'Conta bancária':C('conta-banco'),'IBAN':C('conta-iban'),'Cadastrar':C('recebimento')});
ROTA(C('conta-remover'),{'Remover':C('recebimento')});
em('saque-painel saque-bloqueado saque-bloqueado-admin saque-solicitar',{'Contas de recebimento':C('recebimento')});
em('saque-painel saque-bloqueado',{'Solicitar saque':C('saque-solicitar')});
ROTA(C('saque-bloqueado'),{'Cadastrar conta de recebimento':C('conta-pix')});
ROTA(C('saque-solicitar'),{'Solicitar':C('saque-painel'),'Pix (chave CNPJ)':'','Conta bancária':''});
ROTA(C('oferta-erro'),{'Tentar novamente':'@offer'});
ROTA(C('area-indisponivel'),{'Voltar ao início':MENU_EMP});

/* ---------- perfil ---------- */
ROTA(C('perfil-erro'),{'Tentar novamente':'@perf'});
em('perfil-sem-publicacoes seguidores seguidores-vazio seguindo-vazio seguidores-erro',{'Menu':'@cfg','Alterar foto':'@perf:Enquadrar a foto','Adicionar bio':'@perf:Editar bio','Ver a foto de Marina Duarte':'@perf:Foto do perfil aberta','0 Seguidores':C('seguidores'),'0 Seguindo':C('seguindo-vazio'),'Compartilhar perfil':'','Mensagens':''});
ROTA(C('seguidores'),{'Rafael Moura':C('publico-sem-gratuito'),'Carla Souza':C('publico-sem-gratuito'),'Studio Norte':'@perf:Perfil da empresa','Ver mais':''});
ROTA(C('seguidores-erro'),{'Tentar novamente':C('seguidores')});
em('foto-erro-abrir foto-erro-preparar',{'Confirmar':'@perf'});
ROTA(C('publico-erro'),{'Tentar novamente':C('publico-sem-gratuito')});
ROTA(C('publico-bloqueado'),{'Desbloquear':C('publico-sem-gratuito')});
em('publico-sem-gratuito publico-acoes denuncia-enviada denuncia-falha bloquear selo',{'Mais ações':C('publico-acoes'),'812 Seguidores':C('seguidores'),'96 Seguindo':C('seguindo-vazio'),'Vitrine':'@perf:Vitrine','Conteúdo':C('publico-sem-gratuito'),'Seguir':'','Enviar mensagem':'','Compartilhar perfil':'','Ver a foto de Rafael Moura':''});
ROTA(C('publico-acoes'),{'Denunciar usuário':C('denuncia-enviada'),'Bloquear usuário':C('bloquear')});
ROTA(C('denuncia-enviada'),{'Fechar':C('publico-sem-gratuito')});
ROTA(C('denuncia-falha'),{'Tentar novamente':C('denuncia-enviada'),'Fechar':C('publico-sem-gratuito')});
ROTA(C('bloquear'),{'Bloquear':C('publico-bloqueado')});
ROTA(C('area-profissional'),{'Ativar perfil profissional':'@cfg:Ativação profissional: aceites'});
ROTA(C('area-profissional-erro'),{'Tentar novamente':C('area-profissional')});

/* ---------- configurações, consentimentos e sistema ---------- */
ROTA(C('dados-erro'),{'Tentar novamente':'@cfg:Dados pessoais'});
ROTA(C('dados-sem-documento'),{'Salvar alterações':'@cfg','Estados Unidos':''});
em('termos-contratos',{'Abrir documento':''});
ROTA(C('termos-erro'),{'Tentar novamente':C('termos-contratos')});
ROTA(C('dados-termos'),{'Fechar':C('dados-equipe'),'Termo de compartilhamento de dados':''});
ROTA(C('dados-equipe'),{'Rafael Moura':C('ia-pedido'),'Remover acesso':'','Revogar todos os acessos':C('dados-nenhum')});
em('dados-nenhum dados-sem-acesso',{'Rafael Moura':C('ia-pedido')});
ROTA(C('dados-autorizados-erro'),{'Tentar novamente':C('dados-equipe')});
em('ia-pedido ia-marcado ia-erro-salvar',{'Ler o termo completo':C('dados-termos')});
ROTA(C('ia-pedido'),{'Li e concordo.':C('ia-marcado'),'Autorizar':''});
ROTA(C('ia-marcado'),{'Li e concordo.':C('ia-pedido'),'Autorizar':C('ia-autorizada')});
ROTA(C('ia-erro-salvar'),{'Autorizar':C('ia-autorizada')});
ROTA(C('ia-autorizada'),{'Rafael Moura':C('ia-contexto'),'Revogar autorização':C('ia-revogar')});
ROTA(C('ia-revogar'),{'Confirmar':C('ia-pedido')});
ROTA(C('ia-erro'),{'Tentar novamente':C('ia-pedido')});
ROTA(C('manutencao'),{'Tentar novamente':'@my'});
ROTA(C('pagina-nao-encontrada'),{'Voltar ao início':'@my'});
em('definir-horario',{'Confirmar':'<','Horário':''});
}
