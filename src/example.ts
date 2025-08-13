import { GoogleSheetsService, PlaceData } from './google-sheets.service';

async function main() {
  try {
    console.log('🚀 Starting Google Sheets integration example...');
    
    const sheetsService = new GoogleSheetsService();
    const worksheetName = 'PlacesData';

    console.log('📋 Ensuring worksheet exists...');
    await sheetsService.ensureWorksheetExists(worksheetName);

    const sampleData: PlaceData[] = [
      {
        placeId: 'PLACE001',
        nome: 'Restaurante Exemplo',
        municipioId: 'MUN001',
        municipioNomeUf: 'São Paulo - SP',
        valor: '150.00',
        pago: 'Sim',
        comprovante: 'COMP001.pdf'
      },
      {
        placeId: 'PLACE002',
        nome: 'Cafeteria Central',
        municipioId: 'MUN002',
        municipioNomeUf: 'Rio de Janeiro - RJ',
        valor: '85.50',
        pago: 'Não',
        comprovante: ''
      },
      {
        placeId: 'PLACE003',
        nome: 'Pizzaria Nova',
        municipioId: 'MUN003',
        municipioNomeUf: 'Belo Horizonte - MG',
        valor: '220.75',
        pago: 'Sim',
        comprovante: 'COMP003.pdf'
      }
    ];

    console.log('📝 Adding sample data to worksheet...');
    await sheetsService.addMultipleRows(worksheetName, sampleData);

    console.log('📊 Retrieving data from worksheet...');
    const data = await sheetsService.getWorksheetData(worksheetName);
    console.log('Current worksheet data:');
    data.forEach((row, index) => {
      console.log(`Row ${index + 1}:`, row);
    });

    console.log('✅ Example completed successfully!');
    console.log('🔗 Check your Google Spreadsheet to see the results.');
    
  } catch (error) {
    console.error('❌ Error in example:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}