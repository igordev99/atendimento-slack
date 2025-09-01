import { google } from 'googleapis';
import { JWT } from 'google-auth-library';
// Função para obter o cliente autenticado usando variáveis do .env
function getAuthClient() {
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    let privateKey = process.env.GOOGLE_PRIVATE_KEY;
    // Corrige quebras de linha se necessário
    if (privateKey) {
        privateKey = privateKey.replace(/\\n/g, '\n');
    }
    return new JWT({
        email: clientEmail,
        key: privateKey,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
}
// Integração básica com Google Sheets
// Aqui você irá configurar o registro de atendimentos
export async function registerAttendance(data) {
    const auth = getAuthClient();
    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    const range = 'Atendimentos!A:D'; // Troque pelo nome da aba e colunas se necessário
    const values = [[data.nome, data.pergunta, data.resposta, data.status]];
    try {
        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range,
            valueInputOption: 'RAW',
            requestBody: { values },
        });
        console.log(`[LOG] Registro enviado para Google Sheets:`, values);
    }
    catch (e) {
        console.error(`[ERRO] Falha ao registrar no Google Sheets:`, e);
        throw e;
    }
}
//# sourceMappingURL=googleSheets.js.map