const dataInicial = document.getElementById("dataInicial");
const dataComparacao = document.getElementById("dataComparacao");
const periodo = document.getElementById("periodo");
const periodoPersonalizado = document.getElementById("periodoPersonalizado");
const verificar = document.getElementById("verificar");
const limpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");
const alternarTema = document.getElementById("alternarTema");

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");


dataComparacao.value = `${ano}-${mes}-${dia}`;

periodo.addEventListener("change", function () {

    if (periodo.value === "personalizado") {
        periodoPersonalizado.hidden = false;
    } else {
        periodoPersonalizado.hidden = true;
    }
});
verificar.addEventListener("click", function () {
    resultado.classList.remove("sucesso", "aviso", "erro");

    if (!dataInicial.value || !dataComparacao.value) {
        resultado.textContent = "Preencha as duas datas.";
        resultado.classList.add("erro");
        return;
    }

    const inicio = new Date(dataInicial.value);
    const fim = new Date(dataComparacao.value);

    const diferenca = fim - inicio;

    const diasDecorridos = diferenca / 86400000;

    if (diasDecorridos < 0) {
        resultado.textContent = "A data inicial não pode ser posterior à data de comparação.";
        resultado.classList.add("erro");
        return;
    }

    let diasLimite;

    if (periodo.value === "personalizado") {
        diasLimite = Number(periodoPersonalizado.value);
    } else {
        diasLimite = Number(periodo.value);
    }

    if (!Number.isInteger(diasLimite) || diasLimite <= 0) {
        resultado.textContent = "Informe uma quantidade válida de dias.";
        resultado.classList.add("erro");
        return;
    }

    const diasRestantes = Math.max(0, diasLimite + 1 - diasDecorridos);

    const dataLiberacao = new Date(inicio);

    dataLiberacao.setUTCDate(dataLiberacao.getUTCDate() + diasLimite + 1);

    const liberacaoFormatada = dataLiberacao.toLocaleDateString("pt-BR", {
        timeZone: "UTC"
    });

    if (diasDecorridos > diasLimite) {
        resultado.textContent = `Passou do período escolhido. Já se passaram ${diasDecorridos} dias. Liberado desde ${liberacaoFormatada}.`;
        resultado.classList.add("sucesso");
    } else {
        resultado.textContent = `Ainda está no período escolhido. Faltam ${diasRestantes} dias para a liberação: ${liberacaoFormatada}.`;
        resultado.classList.add("aviso");
    }

});

limpar.addEventListener("click", function () {

    dataInicial.value = "";
    dataComparacao.value = `${ano}-${mes}-${dia}`;
    periodo.value = "90";
    periodoPersonalizado.value = "";
    periodoPersonalizado.hidden = true;
    resultado.textContent = "";
    resultado.classList.remove("sucesso", "aviso", "erro");
    dataInicial.focus();

});
alternarTema.addEventListener("click", function () {

    document.body.classList.toggle("tema-claro");
    localStorage.setItem("tema",
        document.body.classList.contains("tema-claro")
            ? "claro"
            : "escuro"
    );

    if (document.body.classList.contains("tema-claro")) {

        alternarTema.setAttribute("aria-label", "Ativar tema escuro");
    } else {

        alternarTema.setAttribute("aria-label", "Ativar tema claro");
    }

});

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro") {
    document.body.classList.add("tema-claro");

    alternarTema.setAttribute("aria-label", "Ativar tema escuro");
}