# OrçaLink Aparelhos Inteligentes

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
- Node.js com servidor HTTP e API REST.
- Persistência local em arquivo JSON.
- Identificadores seguros para tokens dos links.
- Mascaramento de documentos pessoais.
- Hash criptográfico para proteção adicional do documento registrado.

## Execução local

Pré-requisito:

- Node.js instalado.

Execute na pasta do projeto:

```bash
node server.js
```

Depois, abra:

```text
http://localhost:4173
```

## Persistência

Os dados operacionais são armazenados localmente em `quotes.json`. Esse arquivo não é versionado no GitHub para evitar exposição de dados dos clientes e orçamentos.

Em uma implantação em produção, recomenda-se substituir o arquivo local por PostgreSQL ou outro banco gerenciado, utilizando HTTPS e armazenamento seguro das imagens.

## Privacidade e uso responsável

O registro de CPF e CNPJ deve ser utilizado conforme a legislação aplicacional e as regras internas da empresa, incluindo base legal adequada, política de privacidade, finalidade informada e prazo de retenção.

O projeto atual mascara documentos na interface e no histórico compartilhado, mas dados pessoais devem receber controles adicionais antes de uso comercial em produção.

## Implantação

O projeto pode ser publicado em serviços como Vercel, Render, Railway ou em servidor próprio com Node.js.

Para uso público real, recomenda-se ainda:

- HTTPS obrigatório.
- Banco de dados gerenciado.
- Backup diário.
- Variáveis de ambiente para segredo e configuração.
- Autenticação segura para vendedores.
- Armazenamento externo de imagens.
- Logs e monitoramento.
- Regras adicionais de proteção contra abuso dos links públicos.
