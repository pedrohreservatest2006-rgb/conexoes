const validCIDs = {
  "6A02": "Autismo",
  A00: "Sem Deficiência",
  A01: "Deficiência Auditiva",
  A15: "Deficiência Física",
  B99: "Deficiência Auditiva",
  C00: "Deficiência Física",
  C50: "Deficiência Física",
  D89: "Deficiência Auditiva",
  E10: "Deficiência Física",
  E11: "Deficiência Física",
  E89: "Deficiência Física",
  F01: "Deficiência Intelectual",
  F10: "Deficiência Intelectual",
  F20: "Deficiência Intelectual",
  F32: "Deficiência Intelectual",
  F41: "Deficiência Intelectual",
  F60: "Deficiência Intelectual",
  F70: "Deficiência Intelectual",
  F71: "Deficiência Intelectual",
  F72: "Deficiência Intelectual",
  F73: "Deficiência Intelectual",
  F78: "Deficiência Intelectual",
  F79: "Deficiência Intelectual",
  F84: "Deficiência Intelectual",
  F88: "Deficiência Intelectual",
  F89: "Deficiência Intelectual",
  F99: "Deficiência Intelectual",
  G06: "Deficiência Física",
  G11: "Deficiência Física",
  G20: "Deficiência Física",
  G80: "Deficiência Física",
  G82: "Deficiência Física",
  G89: "Deficiência Física",
  G99: "Deficiência Física",
  H00: "Deficiência Visual",
  H04: "Deficiência Visual",
  H10: "Deficiência Visual",
  H20: "Deficiência Visual",
  H25: "Deficiência Visual",
  H26: "Deficiência Visual",
  H28: "Deficiência Visual",
  H30: "Deficiência Visual",
  H33: "Deficiência Visual",
  H34: "Deficiência Visual",
  H35: "Deficiência Visual",
  H36: "Deficiência Visual",
  H40: "Deficiência Visual",
  H42: "Deficiência Visual",
  H43: "Deficiência Visual",
  H44: "Deficiência Visual",
  H46: "Deficiência Visual",
  H47: "Deficiência Visual",
  H48: "Deficiência Visual",
  H49: "Deficiência Visual",
  H50: "Deficiência Visual",
  H51: "Deficiência Visual",
  H52: "Deficiência Visual",
  H53: "Deficiência Visual",
  H54: "Deficiência Visual",
  H55: "Deficiência Visual",
  H57: "Deficiência Visual",
  H59: "Deficiência Visual",
  H60: "Deficiência Auditiva",
  H66: "Deficiência Auditiva",
  H71: "Deficiência Auditiva",
  H72: "Deficiência Auditiva",
  H73: "Deficiência Auditiva",
  H74: "Deficiência Auditiva",
  H75: "Deficiência Auditiva",
  H80: "Deficiência Auditiva",
  H81: "Deficiência Auditiva",
  H83: "Deficiência Auditiva",
  H90: "Deficiência Auditiva",
  H91: "Deficiência Auditiva",
  H92: "Deficiência Auditiva",
  H93: "Deficiência Auditiva",
  H95: "Deficiência Auditiva",
  I10: "Deficiência Física",
  I50: "Deficiência Física",
  I63: "Deficiência Física",
  I69: "Deficiência Física",
  I99: "Deficiência Física",
  J43: "Deficiência Física",
  J44: "Deficiência Física",
  J45: "Deficiência Física",
  J99: "Deficiência Física",
  K95: "Deficiência Física",
  L99: "Deficiência Física",
  M06: "Deficiência Física",
  M17: "Deficiência Física",
  M19: "Deficiência Física",
  M35: "Deficiência Física",
  M99: "Deficiência Física",
  N18: "Deficiência Física",
  N99: "Deficiência Física",
  O99: "Sem Deficiência",
  P96: "Deficiência Múltipla",
  Q05: "Deficiência Física",
  Q10: "Deficiência Visual",
  Q30: "Deficiência Auditiva",
  Q99: "Deficiência Intelectual",
  R99: "A Classificar",
  T88: "Deficiência Física",
  Y89: "Deficiência Física",
  Z99: "Sem Deficiência",
}

function loadWalletData() {
  const userDataStr = localStorage.getItem("userRegistration")

  if (!userDataStr) {
    console.log("[v0] Nenhum dado de registro encontrado")
    return
  }

  const userData = JSON.parse(userDataStr)
  console.log("[v0] Dados carregados:", userData)

  // Preencher os campos
  document.getElementById("nomeWallet").textContent = userData.nome || "-"

  // Formatar data
  const dataParts = (userData.dataNascimento || "").split("-")
  const dataFormatada = dataParts.length === 3 ? `${dataParts[2]}/${dataParts[1]}/${dataParts[0]}` : "-"
  document.getElementById("dataWallet").textContent = dataFormatada

  document.getElementById("cpfWallet").textContent = userData.cpf || "-"

  const cidUpper = (userData.cid || "").toUpperCase()
  document.getElementById("cidWallet").textContent = cidUpper

  const deficiencia = validCIDs[cidUpper] || "CID não reconhecido"
  document.getElementById("deficienciaWallet").textContent = deficiencia

  document.getElementById("cidadeWallet").textContent = userData.cidade || "-"

  // Carregar foto
  if (userData.foto) {
    document.getElementById("fotoWallet").style.backgroundImage = `url('${userData.foto}')`
  }

  // Gerar QR Code
  generateQRCode(userData)
}

function generateQRCode(userData) {
  const qrcodeContainer = document.getElementById("qrcodeWallet")
  qrcodeContainer.innerHTML = "" // Limpar conteúdo anterior

  // Criar URL com dados da carteira
  const walletUrl = `${window.location.origin}${window.location.pathname.replace(
    "carteira.html",
    "",
  )}carteira.html?data=${btoa(JSON.stringify(userData))}`

  console.log("[v0] URL do QR Code:", walletUrl)

  // Gerar QR Code
  window.QRCode = window.QRCode || {}
  new window.QRCode(qrcodeContainer, {
    text: walletUrl,
    width: 150,
    height: 150,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: window.QRCode.CorrectLevel.H,
  })
}

// Botão de Imprimir
document.getElementById("printBtn").addEventListener("click", () => {
  console.log("[v0] Clicado em Imprimir")
  window.print()
})

// Botão de Baixar
document.getElementById("downloadBtn").addEventListener("click", async () => {
  console.log("[v0] Clicado em Baixar")
  const walletCard = document.getElementById("walletCard")

  try {
    const html2canvas = window.html2canvas || {}
    const canvas = await html2canvas(walletCard, {
      backgroundColor: "#0f0f23",
      scale: 2,
      useCORS: true,
      allowTaint: true,
    })

    console.log("[v0] Canvas criado com sucesso")

    const link = document.createElement("a")
    link.href = canvas.toDataURL("image/png")
    link.download = `carteira-go-card-${new Date().getTime()}.png`
    link.click()

    console.log("[v0] Carteira baixada com sucesso")
  } catch (error) {
    console.log("[v0] Erro ao baixar:", error.message)
    alert("Erro ao baixar a carteira. Tente novamente.")
  }
})

// Botão de Editar
document.getElementById("editBtn").addEventListener("click", () => {
  console.log("[v0] Clicado em Editar")
  window.location.href = "index.html"
})

// Carregar dados ao abrir a página
window.addEventListener("DOMContentLoaded", loadWalletData)
