# Tá Barato! – ofertas do bairro

Vitrine digital (SaaS B2B2C) de ofertas do comércio local de Itaquaquecetuba e Alto Tietê.
O lojista publica ofertas que expiram em **48 horas** (relâmpago: 24 horas); o consumidor vê, compartilha e fala com a loja pelo WhatsApp, **sem cadastro e sem baixar app**.

Projeto do **UMC Startup Challenge 2026** – Grupo 01 – Trilha T1 (SaaS para pequenas e médias empresas).

- **Site:** https://tabarato-ofertas.netlify.app

## Funcionalidades
- Vitrine por categoria, cidade, bairro e loja, com busca e localização por CEP
- Página do produto com "Mais desta loja" e "Produtos semelhantes"
- Ofertas relâmpago (24h) com contador e campanha de Natal
- Alertas de produto, compartilhamento e link direto para a oferta
- Opção "Não posso buscar" (entrega da loja ou retirada)
- Área do lojista com login por código: publicar, encerrar e renovar ofertas, painel de visualizações e cliques no WhatsApp
- Moderação: toda oferta nova entra como "Pendente" e só aparece após aprovação

## Tecnologias
- **Front-end:** HTML, CSS e JavaScript (arquivo único, sem framework), responsivo para celular
- **Hospedagem:** Netlify
- **Banco de dados:** Google Sheets publicado como CSV
- **Back-end:** Google Apps Script (`apps_script.gs`): recebe ofertas, valida o login do lojista e salva fotos no Google Drive
- **APIs:** ViaCEP, BigDataCloud (geolocalização reversa), WhatsApp (wa.me), Web Share API

## Arquivos
| Arquivo | O que é |
|---|---|
| `index.html` | O site completo (vitrine, página do produto, área do lojista) |
| `apps_script.gs` | Código do Google Apps Script ligado à planilha |

## Modelo de negócio
Assinatura mensal para o lojista: **Grátis**, **Básico (R$ 29,90)** e **Destaque (R$ 59,90)**, com 1º mês grátis. O consumidor usa de graça.

## Próximos passos
Cobrança dos planos, login por SMS/Google, notificações push e categoria de pequenos empreendedores sem loja física.
