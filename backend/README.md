# Backend — KL Estética (esqueleto)

**Status:** preparação futura. O site-amostra atual é 100% estático e **não usa este backend**.

## O que ele faz

- `GET /saude` — rota de saúde, responde `{ "status": "ok", ... }`.
- `POST /agendamento` — responde 501 informando que o agendamento é via WhatsApp. **Não registra nem confirma nenhum agendamento.** Não há banco de dados nem integração de agenda.

## Rodar

```bash
npm install
npm start
# Saúde: http://localhost:3000/saude
```

## Antes de evoluir este backend

- Confirmar com a KL Estética o número de WhatsApp correto (o informado, +55 51 93905-129, parece faltar um dígito).
- Definir com a KL se as solicitações devem ser registradas no servidor (hoje vão direto para o WhatsApp pelo navegador) e, se sim, com qual armazenamento e qual tratamento de dados pessoais (LGPD).
