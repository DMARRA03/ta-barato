// Tá Barato! – recebe as ofertas postadas pelo site e grava na aba "Ofertas"
// Agora com login do lojista: só posta quem tem loja + código na aba "Lojas".
// Cole este código em: Planilha > Extensões > Apps Script (substitua TUDO)

const ABA = 'Ofertas';
const ABA_LOJAS = 'Lojas';          // colunas: A = Loja | B = Código
const PASTA_FOTOS = 'Tá Barato - fotos';
const COL_STATUS = 18;             // coluna R (Status) da aba Ofertas

function n_(s) { return String(s || '').trim().toLowerCase(); }

// Confere loja + código na aba "Lojas". Devolve o nome certo da loja ou null.
function lojaValida_(loja, codigo) {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA_LOJAS);
  if (!aba || !codigo) return null;
  const v = aba.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) {
    const nome = String(v[i][0]).trim(), cod = String(v[i][1]).trim();
    if (nome && cod && n_(nome) === n_(loja) && cod === String(codigo).trim()) return nome;
  }
  return null;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function salvarImagem(dataUrl, nome) {
  if (!dataUrl) return '';
  const partes = dataUrl.split(',');
  const blob = Utilities.newBlob(Utilities.base64Decode(partes[1]), 'image/jpeg', nome + '.jpg');
  const pastas = DriveApp.getFoldersByName(PASTA_FOTOS);
  const pasta = pastas.hasNext() ? pastas.next() : DriveApp.createFolder(PASTA_FOTOS);
  const arquivo = pasta.createFile(blob);
  arquivo.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://drive.google.com/thumbnail?id=' + arquivo.getId() + '&sz=w800';
}

// Login e "Encerrar oferta"
function doGet(e) {
  const p = (e && e.parameter) || {};
  const loja = lojaValida_(p.loja, p.codigo);
  if (p.acao === 'login') return json_({ ok: !!loja, loja: loja || '' });
  if (p.acao === 'encerrar') {
    if (!loja) return json_({ ok: false });
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
    const v = aba.getDataRange().getValues();
    let k = 0;
    for (let i = 1; i < v.length; i++) {
      if (n_(v[i][0]) === n_(loja) && n_(v[i][7]) === n_(p.produto) && n_(v[i][COL_STATUS - 1]) === 'aprovada') {
        aba.getRange(i + 1, COL_STATUS).setValue('Encerrada'); k++;
      }
    }
    return json_({ ok: true, encerradas: k });
  }
  return json_({ ok: false });
}

// Nova oferta (só entra se loja + código estiverem certos)
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const loja = lojaValida_(d.loja, d.codigo);
  if (!loja) return ContentService.createTextOutput('negado');
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
  const agora = Date.now();
  const foto = salvarImagem(d.foto, 'oferta_' + agora);
  const logo = salvarImagem(d.logo, 'logo_' + agora);
  aba.appendRow([
    loja, d.bairro, d.cidade, d.endereco || '', "'" + (d.whatsapp || ''),
    d.entrega ? 'S' : 'N', d.taxa || '',
    d.produto, d.categoria, d.preco, d.precoAntes || '', d.tipo || '',
    d.relampago ? 'S' : 'N', d.bf ? 'S' : 'N',
    new Date(), foto, logo, 'Pendente',
    d.ultimas ? 'S' : 'N'
  ]);
  return ContentService.createTextOutput('ok');
}
