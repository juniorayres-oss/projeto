const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba-conteudo");

// 🎯 TROCA DE ABAS
botoes.forEach((botao, i) => {
  botao.addEventListener("click", () => {

    botoes.forEach(b => b.classList.remove("ativo"));
    abas.forEach(a => a.classList.remove("ativo"));

    botao.classList.add("ativo");
    abas[i].classList.add("ativo");
  });
});

// ⏳ DATAS DOS OBJETIVOS
const tempos = [
  new Date("2026-10-05T00:00:00"),
  new Date("2026-12-01T00:00:00"),
  new Date("2027-02-01T00:00:00"),
  new Date("2027-06-01T00:00:00")
];

// 🧠 CALCULAR TEMPO
function calculaTempo(objetivo) {
  const agora = new Date();
  let diff = objetivo - agora;

  if (diff <= 0) return [0, 0, 0, 0];

  let segundos = Math.floor(diff / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  return [dias, horas, minutos, segundos];
}

// 🔄 ATUALIZAR TODOS OS CONTADORES
function atualizaContadores() {
  const abas = document.querySelectorAll(".aba-conteudo");

  abas.forEach((aba, i) => {
    const [dias, horas, minutos, segundos] = calculaTempo(tempos[i]);

    aba.querySelector(".dias").textContent = dias;
    aba.querySelector(".horas").textContent = horas;
    aba.querySelector(".minutos").textContent = minutos;
    aba.querySelector(".segundos").textContent = segundos;
  });
}

// 🚀 INICIAR RELÓGIO
function inicia() {
  atualizaContadores();
  setInterval(atualizaContadores, 1000);
}

inicia();