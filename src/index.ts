import { GoogleSheetsService } from './google-sheets.service';

async function main() {
  try {
    console.log('🚀 Google Sheets API Integration');
    console.log('==================================');
    
    const sheetsService = new GoogleSheetsService();
    const worksheetName = 'PlacesData';

    console.log('📋 Checking if worksheet exists...');
    const exists = await sheetsService.worksheetExists(worksheetName);
    console.log(`Worksheet exists: ${exists}`);

    if (!exists) {
      console.log('📝 Creating worksheet with headers...');
      await sheetsService.createWorksheet(worksheetName);
      console.log('✅ Worksheet created successfully!');
    }

    console.log('🔧 Google Sheets service is ready for use!');
    console.log('You can now:');
    console.log('- Add single rows with sheetsService.addRow()');
    console.log('- Add multiple rows with sheetsService.addMultipleRows()');
    console.log('- Get worksheet data with sheetsService.getWorksheetData()');
    console.log('- Clear worksheet with sheetsService.clearWorksheet()');
    
    console.log('\n💡 Run the example with: npm run dev example.ts');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();