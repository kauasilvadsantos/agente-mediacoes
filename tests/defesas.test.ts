import assert from "node:assert/strict";
import test from "node:test";
import { conferir, LIMITE, limitar, montarPedido, opcoesDeReserva } from "../server/defesas";

test("texto comprido é cortado em palavra inteira, dentro do limite", () => {
  const t = limitar("palavra ".repeat(80));
  assert.ok(t.length <= LIMITE && t.endsWith("palavra…"));
  assert.equal(limitar("  curto \n texto "), "curto texto");
});

test("a contagem é a do texto, não a que o modelo disse", () => {
  const { options } = conferir({ options: [{ text: "x".repeat(400), charCount: 10, risk: "Nenhum" }] });
  assert.equal(options[0].charCount, options[0].text.length);
  assert.ok(options[0].text.length <= LIMITE);
  assert.equal(options[0].risk, "Médio");
});

test("resposta vazia vira erro, e o servidor usa a reserva", () => {
  assert.throws(() => conferir({}));
});

test("a reserva cita o SKU e respeita o limite", () => {
  for (const envio of ["COLETA", "FULL"]) {
    const { options } = opcoesDeReserva(envio, "EX-001", "R$ 500,00", "veio outro objeto na caixa ".repeat(30));
    assert.equal(options.length, 3);
    for (const o of options) assert.ok(o.text.includes("EX-001") && o.text.length <= LIMITE);
  }
});

test("relato com ponto final não gera ponto dobrado", () => {
  const { options } = opcoesDeReserva("COLETA", "EX-001", "", "Veio outro objeto na caixa.");
  for (const o of options) assert.ok(!o.text.includes(".."));
});

test("o pedido proíbe inventar fatos", () => {
  assert.match(montarPedido({ logisticsType: "FULL", sku: "EX-001", sellerDefenses: "x" }), /Não invente fatos/);
});
