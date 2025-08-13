# Google Sheets API Integration

A production-ready Node.js TypeScript implementation for Google Sheets API integration with service account authentication.

## Features

- ✅ **Service Account Authentication** - No OAuth required
- ✅ **Worksheet Management** - Check existence, create, and manage worksheets
- ✅ **Automatic Header Setup** - Predefined columns for place data
- ✅ **Data Operations** - Add single/multiple rows, retrieve data, clear worksheets
- ✅ **Error Handling** - Comprehensive error handling and logging
- ✅ **TypeScript Support** - Full type safety and IntelliSense
- ✅ **Environment Configuration** - Secure credential management

## Prerequisites

1. **Google Cloud Project** with Sheets API enabled
2. **Service Account** with appropriate permissions
3. **Google Spreadsheet** shared with the service account
4. **Node.js** (v16 or higher)

## Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

## Google Cloud Setup

### 1. Create a Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **IAM & Admin** > **Service Accounts**
3. Click **Create Service Account**
4. Give it a name (e.g., "sheets-api-service")
5. Click **Create and Continue**
6. Skip roles for now, click **Done**

### 2. Generate Service Account Key

1. Click on your newly created service account
2. Go to **Keys** tab
3. Click **Add Key** > **Create New Key**
4. Choose **JSON** format
5. Download the JSON file

### 3. Enable Sheets API

1. Go to **APIs & Services** > **Library**
2. Search for "Google Sheets API"
3. Click on it and press **Enable**

### 4. Create and Share Spreadsheet

1. Create a new Google Spreadsheet
2. Copy the Spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
   ```
3. Share the spreadsheet with your service account email
4. Give it **Editor** permissions

## Configuration

### 1. Environment Variables

Copy the example file and configure:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# Service Account Email from the JSON file
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com

# Private Key from the JSON file (keep the \n or replace with actual newlines)
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"

# Spreadsheet ID from the URL
GOOGLE_SPREADSHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
```

## Usage

### Basic Usage

```bash
npm run dev
```

### Run Example with Sample Data

```bash
npm run dev src/example.ts
```

### Programmatic Usage

```typescript
import { GoogleSheetsService, PlaceData } from './google-sheets.service';

const sheetsService = new GoogleSheetsService();

// Ensure worksheet exists (creates if not found)
await sheetsService.ensureWorksheetExists('PlacesData');

// Add a single row
const placeData: PlaceData = {
  placeId: 'PLACE001',
  nome: 'Restaurante Exemplo',
  municipioId: 'MUN001',
  municipioNomeUf: 'São Paulo - SP',
  valor: '150.00',
  pago: 'Sim',
  comprovante: 'COMP001.pdf'
};

await sheetsService.addRow('PlacesData', placeData);

// Add multiple rows
const dataArray: PlaceData[] = [/* array of data */];
await sheetsService.addMultipleRows('PlacesData', dataArray);

// Get all data
const data = await sheetsService.getWorksheetData('PlacesData');
console.log(data);

// Clear worksheet (keep headers)
await sheetsService.clearWorksheet('PlacesData', true);
```

## API Reference

### GoogleSheetsService

#### Constructor
```typescript
new GoogleSheetsService()
```
Creates a new instance with authentication from environment variables.

#### Methods

- **`worksheetExists(worksheetName: string): Promise<boolean>`**
  - Check if a worksheet exists in the spreadsheet

- **`createWorksheet(worksheetName: string): Promise<void>`**
  - Create a new worksheet with predefined headers

- **`ensureWorksheetExists(worksheetName: string): Promise<void>`**
  - Create worksheet if it doesn't exist, otherwise do nothing

- **`addRow(worksheetName: string, data: PlaceData): Promise<void>`**
  - Add a single row to the worksheet

- **`addMultipleRows(worksheetName: string, dataArray: PlaceData[]): Promise<void>`**
  - Add multiple rows in a single operation

- **`getWorksheetData(worksheetName: string): Promise<string[][]>`**
  - Retrieve all data from the worksheet

- **`clearWorksheet(worksheetName: string, keepHeaders?: boolean): Promise<void>`**
  - Clear worksheet data (optionally keep headers)

### PlaceData Interface

```typescript
interface PlaceData {
  placeId: string;
  nome: string;
  municipioId: string;
  municipioNomeUf: string;
  valor: string;
  pago: string;
  comprovante: string;
}
```

## Data Structure

The worksheets are created with the following columns in order:

| Column | Description |
|--------|-------------|
| `placeId` | Unique place identifier |
| `nome` | Place name |
| `municipioId` | Municipality ID |
| `municipioNomeUf` | Municipality name and state |
| `valor` | Value/amount |
| `pago` | Payment status |
| `comprovante` | Receipt/proof document |

## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript
- `npm run dev` - Run with ts-node for development
- `npm run dev src/example.ts` - Run the example file

## Error Handling

The service includes comprehensive error handling:

- **Authentication Errors** - Missing or invalid credentials
- **API Errors** - Google Sheets API failures
- **Network Errors** - Connection issues
- **Validation Errors** - Missing required environment variables

All methods throw descriptive errors that can be caught and handled appropriately.

## Security Notes

- Never commit your `.env` file to version control
- Keep your service account JSON file secure
- Regularly rotate your service account keys
- Only grant minimum required permissions to your service account
- Use environment variables for all sensitive configuration

## Troubleshooting

### Common Issues

1. **"GOOGLE_SPREADSHEET_ID environment variable is required"**
   - Make sure your `.env` file is properly configured

2. **"The caller does not have permission"**
   - Ensure the spreadsheet is shared with your service account email
   - Verify the service account has Editor permissions

3. **"Unable to parse range"**
   - Check that the worksheet name exists and is spelled correctly

4. **"Invalid credentials"**
   - Verify your service account email and private key are correct
   - Ensure the private key format includes proper line breaks

### Debug Mode

Add additional logging by modifying the console.log statements in the service file, or use environment variables to control logging levels.

## License

ISC