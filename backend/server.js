/**
 * KL Estética — backend (ESQUELETO, preparação futura)
 * ============================================================
 * O site-amostra atual é 100% estático: o agendamento acontece
 * via WhatsApp, direto no navegador. Este backend NÃO é usado
 * pelo site e NÃO tem integração real de agenda nem banco de
 * dados. Ele existe apenas para que, no futuro — se a KL quiser
 * registrar solicitações no servidor — haja um ponto de partida.
 *
 * Rotas:
 *   GET  /saude        -> saúde do serviço
 *   POST /agendamento  -> responde que o agendamento é via
 *                          WhatsApp (não agenda nada)
 */

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/saude", (req, res) => {
  res.json({ status: "ok", servico: "kl-estetica-amostra", data: new Date().toISOString() });
});

app.post("/agendamento", (req, res) => {
  // Esqueleto: nenhuma solicitação é registrada nem confirmada aqui.
  // O agendamento da KL Estética é feito via WhatsApp; esta rota
  // apenas informa isso, para uso futuro.
  res.status(501).json({
    erro: "Agendamento não implementado.",
    mensagem:
      "O agendamento da KL Estética é feito via WhatsApp. Envie sua solicitação pelo formulário do site, que abre a conversa com a mensagem pronta.",
    whatsapp: "https://wa.me/555193905129",
    observacao: "Número a confirmar com a KL Estética (parece faltar um dígito).",
  });
});

app.listen(PORT, () => {
  console.log(`KL Estética (amostra) — backend esqueleto na porta ${PORT}`);
  console.log(`Saúde: http://localhost:${PORT}/saude`);
});
