# OrçaLink Aparelhos Inteligentes

**Site publicado:** [orcalink-aparelhos-inteligentes.netlify.app](https://orcalink-aparelhos-inteligentes.netlify.app)

O **OrçaLink Aparelhos Inteligentes** é uma plataforma digital para criação, compartilhamento e acompanhamento de orçamentos para projetos de automação residencial, comercial e empresarial.

Foi criada para substituir orçamentos enviados isoladamente por PDF ou mensagens com informações desorganizadas. Com ela, vendedores podem montar propostas completas, disponibilizá-las por um link exclusivo e acompanhar quando o cliente visualiza o orçamento.

## Finalidade

A plataforma foi desenvolvida para a operação da Aparelhos Inteligentes, representante oficial da NovaDigital em Goiás. Ela permite apresentar soluções de automação com mais clareza, profissionalismo e controle.

O sistema também atende o comércio e a recomendação de dispositivos das marcas:

- **NovaDigital:** fechaduras digitais, iluminação inteligente, sensores, câmeras, tomadas inteligentes, cortinas, persianas e hubs Zigbee.
- **EKAZA:** dispositivos Wi-Fi para automação residencial, segurança, sensores, tomadas, interruptores e controle remoto.

## Recursos disponíveis

### Painel administrativo

- Visão geral da empresa e dos principais indicadores.
- Dashboard com orçamentos ativos, visualizações, valor em propostas e taxa de abertura.
- Lista completa de orçamentos.
- Busca por cliente ou projeto.
- Filtros por status: ativo, inativo ou expirado.
- Criação de novos orçamentos.
- Edição de orçamentos já compartilhados.
- Ativação e desativação imediata dos links.
- Exclusão de orçamentos com confirmação.
- Copia rápida do link público.
- Atualização automática das informações.

### Criação de orçamentos

- Cadastro do título do projeto.
- Cadastro do nome do cliente.
- Campo de descrição do projeto.
- Upload ou seleção de imagem de capa.
- Definição da data de validade.
- Controle do status do orçamento.
- Criação de uma ou várias opções.
- Nome e descrição para cada opção.
- Inclusão de múltiplos itens.
- Quantidade e valor unitário por item.
- Cálculo automático dos subtotais.
- Cálculo automático do total de cada opção.
- Destacamento visual da opção recomendada.
- Pré-visualização antes do compartilhamento.

### Página pública do cliente

- Acesso por link sem necessidade de instalar aplicativos.
- Layout responsivo para celular, tablet e computador.
- Exibição da capa, título, cliente e data do projeto.
- Apresentação da descrição e das opções disponíveis.
- Comparação clara dos investimentos.
- Destaque visual da opção recomendada.
- Informação de validade e contatos da empresa.
- Identificação obrigatória antes da abertura do orçamento.

### Identificação e rastreamento

Antes de visualizar o orçamento, o cliente deve informar:

- Nome completo ou razão social.
- CPF ou CNPJ.
- Consentimento para o registro do acesso.

O sistema valida CPF e CNPJ antes de liberar o orçamento.

Os dados disponíveis no painel permitem acompanhar:

- Nome informado pelo cliente.
- CPF ou CNPJ mascarado.
- Data e horário do acesso.
- Tipo de dispositivo utilizado.
- Quantidade de visualizações.
- Última visualização.
- Histórico por orçamento.
- Lista de visitantes identificados.

O rastreamento usa um identificador anônimo por sessão e limita novas visualizações repetidas em sequência por 30 minutos.

## Serviços contemplados

A plataforma pode ser usada para apresentar propostas de:

- Automação residencial.
- Automação corporativa e empresarial.
- Iluminação inteligente.
- Controle de climatização.
- Controle de cortinas e persianas.
- Câmeras e monitoramento.
- Sensores de presença e segurança.
- Fechaduras digitais e controle de acesso.
- Tomadas, interruptores e dispositivos inteligentes.
- Integração completa de ecosistemas de automação.
- Projeto, configuração e suporte pós-instalação.

## Estrutura da interface

### Visão geral

Página institucional e gerencial da empresa, com:

- Indicadores rápidos.
- Produtos e serviços oferecidos.
- Marcas NovaDigital e EKAZA.
- Produtos mais solicitados.
- Atividade recente.

### Orçamentos

Central de gerenciamento dos orçamentos, incluindo pesquisa, status, valores, histórico de visualizações e ações de edição, ativação e exclusão.

### Dashboard

Área analítica para acompanhar visualizações, propostas de maior valor, atividade recente e visitantes identificados.

### Detalhe do orçamento

Exibe resumo, valor, validade, status, link compartilhável e histórico completo de acesso por visitante.

## Tecnologia

Esta versão utiliza:

- HTML5.
- CSS3.
- JavaScript.
- Node.js com API REST executada localmente ou em Netlify Functions.
- Netlify Blobs em produção e arquivo JSON ignorado pelo Git no desenvolvimento local.
- Identificadores seguros para tokens dos links.
- Mascaramento de documentos pessoais.
- Cookies `HttpOnly` para as sessões administrativas e de acesso aos orçamentos.

## Execução local

Pré-requisito:

- Node.js 18 ou superior instalado.

Na pasta do projeto, instale as dependências:

```sh
npm install
```

Configure uma senha administrativa e um segredo de sessão. O segredo deve ter pelo menos 32 caracteres:

```sh
# PowerShell
$env:ADMIN_PASSWORD = "defina-uma-senha-forte-com-12-caracteres-ou-mais"
$env:ADMIN_SESSION_SECRET = (node -e "process.stdout.write(require('node:crypto').randomBytes(48).toString('hex'))")
npm start
```

Execute `npm test` para rodar os testes focados da API.

Abra `http://localhost:4173`. Os dados locais ficam em `.local-data/quotes.json`, fora dos arquivos publicados e ignorados pelo Git. As variáveis de ambiente precisam ser definidas novamente em cada novo terminal, ou carregadas por uma ferramenta local de gerenciamento de ambiente. Não use a senha de exemplo acima como senha real.
O arquivo `.env.example` é apenas uma referência; o servidor Node não carrega arquivos `.env` automaticamente.

## Publicação no Netlify

1. Envie o projeto para um repositório Git privado e conecte esse repositório no Netlify.
2. Em **Site configuration → Environment variables**, cadastre `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET`. Use uma senha forte exclusiva e gere o segredo com `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Não coloque valores reais no código nem no repositório.
3. Faça o deploy pelo Netlify. O `netlify.toml` já define a pasta publicada, a Function e os redirecionamentos da API e das rotas da aplicação. Não é necessário comando de build para os arquivos estáticos.
4. Acesse o endereço HTTPS do site; o painel solicitará a senha configurada. O Netlify Blobs armazena os orçamentos de forma persistente entre execuções das Functions.

Para testar com o ambiente Netlify local, instale a CLI, vincule o diretório ao site Netlify e execute `netlify dev`. A CLI precisa estar autenticada e o site precisa estar vinculado para oferecer o contexto de Blobs. O servidor `npm start` é a alternativa local independente; ele usa `.local-data/quotes.json` e não precisa de uma conta Netlify.

Não publique arquivos de dados locais. O armazenamento de desenvolvimento está em `.local-data/`, bloqueado pelo `.gitignore`; a API de produção lê e grava apenas no Netlify Blobs. A configuração atual mantém o conjunto de orçamentos em um único objeto JSON; para grandes volumes ou muitas gravações simultâneas, planeje uma migração para um banco com transações.

## Segurança e privacidade

- As rotas administrativas `/api/quotes` exigem uma sessão autenticada. A senha é verificada no servidor, e o cookie da sessão é assinado, `HttpOnly`, `SameSite=Lax` e `Secure` em produção.
- Sem `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` válidos, a API administrativa permanece indisponível. Configure ambos antes de usar o painel.
- Os links públicos continuam funcionando com a identificação consentida. A API pública não retorna a lista de visitantes nem o histórico de visualizações.
- CPF/CNPJ completo não é armazenado. Somente o documento mascarado é mantido para exibição ao administrador; hashes de documentos de versões anteriores são removidos quando os dados são lidos.
- Netlify Blobs usa `us-east-2` por padrão. Avalie a localização e eventual transferência internacional de dados pessoais para atender à LGPD antes de usar dados reais.
- Imagens de capa têm limite de 2 MB para caber nos limites de requisição da Function. Use imagens públicas por URL quando apropriado.
- A aplicação registra nome, documento mascarado e informações de acesso após consentimento. Defina política de privacidade, finalidade e retenção de dados compatíveis com a LGPD antes do uso comercial. Não há retenção automática configurada.

O site público está disponível em [orcalink-aparelhos-inteligentes.netlify.app](https://orcalink-aparelhos-inteligentes.netlify.app). Para futuras publicações, mantenha `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` definidos nas variáveis de ambiente do Netlify; não armazene credenciais no repositório.
