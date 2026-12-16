# Clareia · Assistente de Retificação do CAR em Linguagem Simples

Protótipo funcional e aberto da **Labrai, Laboratório Brasileiro de IA** (LABRAI DESENVOLVIMENTO E TECNOLOGIA LTDA, CNPJ 69.252.089/0001-80) para o **InovaCAR, Ciclo 1, Desafio 1** (MGI + Enap): *apoiar produtores rurais na retificação do CAR*.

- **Demo ao vivo:** https://omatheuslop.github.io/labrai-inovacar/
- Desafio: https://desafios.enap.gov.br/desafios/inova-car/
- Briefing dos desafios: https://repositorio.enap.gov.br/server/api/core/bitstreams/61b61be7-bdfd-4ab6-b982-3c6661319b30/content
- Edital nº 299/2026: https://repositorio.enap.gov.br/server/api/core/bitstreams/4ff759b6-0cfb-42b5-8d6e-caca04c64ff5/content

## O que o protótipo faz

O Clareia pega a notificação de retificação do CAR, escrita em linguagem técnica, e explica ao pequeno produtor:

1. **Notificação em linguagem simples**: cada pendência vira um cartão com o que aconteceu, o que fazer, que documento juntar e até quando. Um botão alterna para o texto técnico original, para o produtor, o técnico e o analista conferirem a mesma informação.
2. **Base legal sempre visível**: cada explicação mostra o artigo da Lei nº 12.651/2012 (Código Florestal) em que se apoia, com link para o texto oficial.
3. **Conversa por mensagem** (WhatsApp, e-mail ou web, simulados): perguntas por texto ou áudio (áudio simulado), respostas curtas com a fonte. Funciona com regras locais, sem internet e sem chave de API.
4. **Momento crítico**: aviso quando o produtor busca crédito rural, explicando o vínculo entre o CAR e o crédito (art. 78-A).
5. **Atendimento humano**: dúvidas que exigem decisão técnica vão para a fila do órgão, com o resumo pronto.
6. **Responder**: o produtor concorda ou contesta cada ajuste da retificação automática, uma decisão de cada vez, e recebe um resumo com prazo e documentos.
7. **Painel do órgão**: dúvidas mais frequentes por tipo de pendência e fila de atendimento humano.
8. **Acessibilidade**: letra ajustável, alto contraste, leitura em voz alta (Web Speech API), navegação por teclado, `aria-live` no chat, respeito a `prefers-reduced-motion`. Meta: eMAG e WCAG 2.2 AA (ainda sem auditoria formal).
9. **Offline**: *service worker* guarda o app para abrir a notificação sem sinal.

A IA não decide nada pelo produtor nem pelo órgão: explica, orienta e encaminha.

## Como rodar

Não há build nem dependências.

```bash
git clone https://github.com/omatheuslop/labrai-inovacar.git
cd labrai-inovacar
python3 -m http.server 8080
# abra http://localhost:8080
```

O pitch visual usado no vídeo fica em `pitch/` (abra `http://localhost:8080/pitch/?c=1` e chame `cena(n)` no console para trocar de cena).

## Estrutura

| Arquivo | Papel |
|---|---|
| `index.html` | Interface (6 seções: Início, Notificação, Conversa, Responder, Órgão, Como funciona) |
| `styles.css` | Visual escuro, tipografia serifada, detalhes em dourado, animações suaves |
| `app.js` | Navegação, motor de respostas por regras, fluxo de resposta, painel e acessibilidade |
| `data.js` | Caso sintético, base de respostas com fontes, números do painel (sintéticos) |
| `sw.js`, `manifest.webmanifest` | Funcionamento offline e instalação como app |
| `pitch/` | Apresentação animada usada no vídeo de pitch |
| `fonts/` | Cormorant Garamond e Inter (SIL Open Font License 1.1) |

## Dados

- **O caso mostrado é sintético**: imóvel, protocolo, códigos, áreas, prazos e números do painel foram inventados para demonstração. Não há dado pessoal nem dado real do Sicar.
- **Normas citadas** (públicas): [Lei nº 12.651/2012](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm), arts. 4º, 12, 29, 61-A, 67 e 78-A; [Lei nº 6.746/1979](https://www.planalto.gov.br/ccivil_03/leis/l6746.htm) (módulo fiscal).
- **Números de contexto** (+8 milhões de imóveis no CAR; mais de 80% da base com até 4 módulos fiscais; cerca de 600 mil cadastros aguardando resposta): Briefing InovaCAR Ciclo 1, que cita o SFB / Sicar.

## Arquitetura proposta para a versão real

1. **Sicar / Meu Imóvel Rural (MIR)**: a notificação vem do sistema oficial por API (simulada aqui; ver o contrato de dados de exemplo na seção "Como funciona").
2. **Leitor de notificação**: separa pendência, área, prazo e base legal.
3. **Regras em linguagem simples**: um texto revisado por tipo de pendência, sempre ligado ao trecho original.
4. **Modelo de linguagem configurável**: só para perguntas livres; o órgão escolhe o provedor ou um modelo aberto hospedado no governo.
5. **Canais**: WhatsApp, e-mail, web e áudio.
6. **Atendimento humano**: casos de decisão técnica vão ao analista com o resumo pronto.

### Ainda não implementado (próximos passos)

- Integração real com Sicar/MIR e com a API do WhatsApp Business.
- Transcrição real de áudio e modelo de linguagem para perguntas livres.
- Validação com produtores, técnicos e analistas, e auditoria formal de acessibilidade.

## Licença

Código sob a [licença MIT](LICENSE). As fontes em `fonts/` seguem a SIL Open Font License 1.1 (ver `fonts/OFL.txt`).

---
Labrai, Laboratório Brasileiro de IA · Governador Valadares, MG · https://labrai.com.br · labraioficial@gmail.com
