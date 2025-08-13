import { google, sheets_v4 } from 'googleapis';
import * as dotenv from 'dotenv';

dotenv.config();

export interface PlaceData {
  placeId: string;
  nome: string;
  municipioId: string;
  municipioNomeUf: string;
  valor: string;
  pago: string;
  comprovante: string;
}

export class GoogleSheetsService {
  private sheets: sheets_v4.Sheets;
  private spreadsheetId: string;

  constructor() {
    this.spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID!;
    
    if (!this.spreadsheetId) {
      throw new Error('GOOGLE_SPREADSHEET_ID environment variable is required');
    }

    this.sheets = google.sheets({ version: 'v4', auth: this.getAuth() });
  }

  private getAuth() {
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY;

    if (!serviceAccountEmail || !privateKey) {
      throw new Error('GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY environment variables are required');
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: serviceAccountEmail,
        private_key: privateKey.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    return auth;
  }

  async worksheetExists(worksheetName: string): Promise<boolean> {
    try {
      const response = await this.sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId,
      });

      const worksheets = response.data.sheets || [];
      return worksheets.some(sheet => sheet.properties?.title === worksheetName);
    } catch (error) {
      console.error('Error checking if worksheet exists:', error);
      throw new Error(`Failed to check if worksheet exists: ${error}`);
    }
  }

  async createWorksheet(worksheetName: string): Promise<void> {
    try {
      const headers = ['placeId', 'nome', 'municipioId', 'municipioNomeUf', 'valor', 'pago', 'comprovante'];

      await this.sheets.spreadsheets.batchUpdate({
        spreadsheetId: this.spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: worksheetName,
                },
              },
            },
          ],
        },
      });

      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: `${worksheetName}!A1:G1`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [headers],
        },
      });

      console.log(`Worksheet '${worksheetName}' created successfully with headers`);
    } catch (error) {
      console.error('Error creating worksheet:', error);
      throw new Error(`Failed to create worksheet: ${error}`);
    }
  }

  async ensureWorksheetExists(worksheetName: string): Promise<void> {
    const exists = await this.worksheetExists(worksheetName);
    
    if (!exists) {
      console.log(`Worksheet '${worksheetName}' does not exist. Creating...`);
      await this.createWorksheet(worksheetName);
    } else {
      console.log(`Worksheet '${worksheetName}' already exists`);
    }
  }

  async addRow(worksheetName: string, data: PlaceData): Promise<void> {
    try {
      const values = [
        data.placeId,
        data.nome,
        data.municipioId,
        data.municipioNomeUf,
        data.valor,
        data.pago,
        data.comprovante,
      ];

      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${worksheetName}!A:G`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [values],
        },
      });

      console.log('Row added successfully');
    } catch (error) {
      console.error('Error adding row:', error);
      throw new Error(`Failed to add row: ${error}`);
    }
  }

  async addMultipleRows(worksheetName: string, dataArray: PlaceData[]): Promise<void> {
    try {
      const values = dataArray.map(data => [
        data.placeId,
        data.nome,
        data.municipioId,
        data.municipioNomeUf,
        data.valor,
        data.pago,
        data.comprovante,
      ]);

      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${worksheetName}!A:G`,
        valueInputOption: 'RAW',
        requestBody: {
          values: values,
        },
      });

      console.log(`${dataArray.length} rows added successfully`);
    } catch (error) {
      console.error('Error adding multiple rows:', error);
      throw new Error(`Failed to add multiple rows: ${error}`);
    }
  }

  async getWorksheetData(worksheetName: string): Promise<string[][]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${worksheetName}!A:G`,
      });

      return response.data.values || [];
    } catch (error) {
      console.error('Error getting worksheet data:', error);
      throw new Error(`Failed to get worksheet data: ${error}`);
    }
  }

  async clearWorksheet(worksheetName: string, keepHeaders: boolean = true): Promise<void> {
    try {
      const range = keepHeaders ? `${worksheetName}!A2:G` : `${worksheetName}!A:G`;
      
      await this.sheets.spreadsheets.values.clear({
        spreadsheetId: this.spreadsheetId,
        range: range,
      });

      console.log(`Worksheet '${worksheetName}' cleared successfully`);
    } catch (error) {
      console.error('Error clearing worksheet:', error);
      throw new Error(`Failed to clear worksheet: ${error}`);
    }
  }
}