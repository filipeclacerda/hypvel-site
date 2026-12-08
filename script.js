const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".visually-hidden").textContent = open
    ? "Fechar menu"
    : "Abrir menu";
  nav.classList.toggle("is-open", open);
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  matchMedia("(width > 720px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

// Contato por WhatsApp. Quem chega pelo link de um comercial
// (hypvel.com/?ref=codigo) fala com ele por 30 dias; os demais, com o
// número padrão. Sem número, os botões continuam no e-mail.
const WHATS_PADRAO = "553291089365";
const INDICACOES = {
  erthal: { nome: "Erthal", whatsapp: "5521991229957" },
};
const INDICACAO_DIAS = 30;

function lerIndicacao() {
  const daUrl = new URLSearchParams(location.search)
    .get("ref")
    ?.trim()
    .toLowerCase();
  try {
    if (daUrl && INDICACOES[daUrl]) {
      const ate = Date.now() + INDICACAO_DIAS * 24 * 60 * 60 * 1000;
      localStorage.setItem("indicacao", JSON.stringify({ ref: daUrl, ate }));
      return daUrl;
    }
    const salva = JSON.parse(localStorage.getItem("indicacao") || "null");
    if (salva && salva.ate > Date.now() && INDICACOES[salva.ref]) {
      return salva.ref;
    }
    localStorage.removeItem("indicacao");
  } catch {
    if (daUrl && INDICACOES[daUrl]) return daUrl;
  }
  return null;
}

function formatarNumero(numero) {
  const local = numero.replace(/^55/, "");
  return `(${local.slice(0, 2)}) ${local.slice(2, -4)}-${local.slice(-4)}`;
}

const ref = lerIndicacao();
const indicacao = ref ? INDICACOES[ref] : null;
const whats = indicacao ? indicacao.whatsapp : WHATS_PADRAO;

if (whats) {
  const origem = indicacao
    ? `Olá! Vim pelo site da hypvel (indicação: ${indicacao.nome}).`
    : "Olá! Vim pelo site da hypvel.";

  document.querySelectorAll("[data-whats]").forEach((link) => {
    const texto = [origem, link.dataset.whats].filter(Boolean).join(" ");
    link.href = `https://wa.me/${whats}?text=${encodeURIComponent(texto)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-whats-number]").forEach((link) => {
    link.textContent = `WhatsApp ${formatarNumero(whats)}`;
    link.hidden = false;
  });

  const email = document.querySelector("[data-email-cta]");
  if (email) email.classList.add("button-ghost");
}
