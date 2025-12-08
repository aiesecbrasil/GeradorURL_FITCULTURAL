// =============================================================
//                    ELEMENTOS DO DOM
// =============================================================

// Botões principais
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// Campos de resultado e mensagens
const resultUrl = document.getElementById("resultUrl");
const copyMsg = document.getElementById("copyMsg");

// Mensagens específicas de erro
const erroMensagemCode = document.getElementById("erro-mensagem-code");
const erroMensagemName = document.getElementById("erro-mensagem-name");


// =============================================================
//                    BOTÃO GERAR URL
// =============================================================

/**
 * O botão "Gerar" apenas dispara a função principal
 * que recalcula e valida tudo.
 */
generateBtn.addEventListener("click", () => {
    atualizarURL();
});


// =============================================================
//                  BOTÃO COPIAR URL
// =============================================================

/**
 * Copia o conteúdo da URL para a área de transferência.
 * Exibe feedback visual de sucesso ou erro.
 */
copyBtn.addEventListener("click", async () => {
    const url = resultUrl.value;

    if (!url) {
        copyMsg.textContent = "Nenhuma URL gerada ainda!";
        copyMsg.style.color = "red";
        return;
    }

    try {
        await navigator.clipboard.writeText(url);
        copyMsg.textContent = "✅ URL copiada!";
        copyMsg.style.color = "#00B2FF";
    } catch (err) {
        copyMsg.textContent = "❌ Erro ao copiar!";
        copyMsg.style.color = "red";
    }
});


// =============================================================
//                FUNÇÃO PRINCIPAL — ATUALIZAR URL
// =============================================================

/**
 * Esta é a função mais importante do sistema.
 *
 * RESPONSÁVEL POR:
 * - validar código (somente números)
 * - validar nome (somente letras A–Z e espaço)
 * - atualizar erros em tempo real
 * - gerar ou limpar a URL final
 *
 * A URL final segue o formato:
 * https://mcbazi.typeform.com/to/BFWYegPF#id={codigo}&nome={nome}
 */
function atualizarURL() {

    const utm_code = document.getElementById("utm_code")?.value?.trim();
    const utm_name = document.getElementById("utm_name")?.value?.trim();

    erroMensagemCode.textContent = "";
    erroMensagemName.textContent = "";

    // ---------------------------------------------------------
    //            VALIDAÇÃO DO CÓDIGO DO INSCRITO
    // ---------------------------------------------------------
    // Regras:
    // - Não pode estar vazio
    // - Deve conter apenas números

    if (isNaN(Number(utm_code))) {
        erroMensagemCode.textContent = "O código deve conter apenas números.";
        resultUrl.value = "";
        return;
    }

    // ---------------------------------------------------------
    //                   VALIDAÇÃO DO NOME
    // ---------------------------------------------------------
    // Regras:
    // - Apenas letras A–Z e espaço
    // - Sem acentos
    // - Sem números
    // - Sem símbolos
    const regexNome = /^[A-Za-zÀ-ÖØ-öø-ÿ ]*$/;

    if (!regexNome.test(utm_name)) {
        erroMensagemName.textContent = "O nome deve conter apenas letras de A–Z.";
        resultUrl.value = "";
        return;
    }

    if (!utm_code || !utm_name) {
        resultUrl.value = "";
        return;
    }

    // ---------------------------------------------------------
    //                     GERAR A URL FINAL
    // ---------------------------------------------------------
    const fullUrl = `https://mcbazi.typeform.com/to/BFWYegPF#id=${encodeURIComponent(utm_code)}&nome=${encodeURIComponent(utm_name)}`;

    resultUrl.value = fullUrl;
    copyMsg.textContent = "";
}


// =============================================================
//           ATUALIZAÇÃO AUTOMÁTICA EM TEMPO REAL
// =============================================================

/**
 * Adiciona listeners nos campos controlados.
 * Sempre que o usuário digita ou modifica os valores,
 * a função atualizarURL() é chamada automaticamente.
 */
function inicializarAtualizacaoAutomatica() {

    const camposIds = ["utm_code", "utm_name"];

    camposIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener("input", atualizarURL);   // enquanto digita
            el.addEventListener("change", atualizarURL);  // ao sair do campo
        }
    });
}

inicializarAtualizacaoAutomatica();


// =============================================================
//           BOTÕES DE DÚVIDAS - MODAIS EXPLICATIVOS
// =============================================================

// ------------------ Dúvida: Código ------------------
const botaoCode = document.getElementById("botaoCode");

botaoCode.addEventListener("click", () => {

    const modalIns = document.getElementById("exampleModalLong");
    const modalDuvidas = new bootstrap.Modal(modalIns);

    document.getElementById("exampleModalLongTitle").textContent = "Código do Inscrito";
    document.getElementById("DadosAqui").textContent =
        "O código do inscrito é o número enviado ao membro durante o cadastro.";
    document.getElementById("botaoConfirmar").style.display = "none";
    document.getElementById("botaoCancelar").textContent = "Fechar";

    modalDuvidas.show();
});

// ------------------ Dúvida: Nome ------------------
const botaoNome = document.getElementById("botaoName");

botaoNome.addEventListener("click", () => {

    const modalIns = document.getElementById("exampleModalLong");
    const modalDuvidas = new bootstrap.Modal(modalIns);

    document.getElementById("exampleModalLongTitle").textContent = "Nome do Inscrito";
    document.getElementById("DadosAqui").textContent =
        "Informe o nome completo do inscrito, usando somente letras A–Z (sem acentos).";
    document.getElementById("botaoConfirmar").style.display = "none";
    document.getElementById("botaoCancelar").textContent = "Fechar";

    modalDuvidas.show();
});
