import OpenAI from "openai";
import dotenv from "dotenv";
import pino from "pino";

dotenv.config();

const log = pino({
  transport: { target: "pino-pretty", options: { colorize: true } },
  level: "info"
});

const {
  AIRTABLE_API_KEY,
  AIRTABLE_BASE_ID,
  AIRTABLE_TABLE_NAME,
  AIRTABLE_TABLE_ID,
  AIRTABLE_INPUT_FIELD,
  AIRTABLE_OUTPUT_FIELD,
  OPENAI_API_KEY,
  OPENAI_MODEL,
  MAX_RECORDS
} = process.env;

if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_ID) {
  log.error("❌ Missing required environment variables. Check your .env file.");
  process.exit(1);
}

// Environment variables debug
log.info("🔧 Environment variables loaded:");
log.info(`AIRTABLE_API_KEY: ${AIRTABLE_API_KEY ? '✅ Set' : '❌ Missing'}`);
log.info(`AIRTABLE_BASE_ID: ${AIRTABLE_BASE_ID ? '✅ Set' : '❌ Missing'}`);
log.info(`AIRTABLE_TABLE_ID: ${AIRTABLE_TABLE_ID ? '✅ Set' : '❌ Missing'}`);
log.info(`AIRTABLE_TABLE_NAME: ${AIRTABLE_TABLE_NAME ? '✅ Set' : '❌ Missing'}`);
log.info(`OPENAI_API_KEY: ${OPENAI_API_KEY ? '✅ Set (disabled)' : '❌ Missing (disabled)'}`);
log.info(`🤖 OpenAI Mode: DISABLED (using mock responses)`);

// OpenAI client - şimdilik comment'te
// const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

// Airtable API base URL - Table ID kullan
const AIRTABLE_API_URL = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`;



// Airtable bağlantısını test et
async function testAirtableConnection() {
  try {
    log.info("🔍 Testing Airtable connection...");
    
    const url = `${AIRTABLE_API_URL}?maxRecords=1`;
    const authHeader = `Bearer ${AIRTABLE_API_KEY}`;
    
    // Debug bilgileri
    log.info(`📡 Request URL: ${url}`);
    log.info(`🔑 Auth Header: ${authHeader.substring(0, 20)}...`);
    log.info(`📋 Table ID: ${AIRTABLE_TABLE_ID}`);
    log.info(`📋 Table Name: ${AIRTABLE_TABLE_NAME}`);
    log.info(`🏠 Base ID: ${AIRTABLE_BASE_ID}`);
    
    // Airtable API için doğru format
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY.trim()}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Node.js/18.0.0'
      }
    });

    log.info(`📊 Response Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const errorData = await response.text();
      log.error(`❌ Error Response: ${errorData}`);
      throw new Error(`HTTP ${response.status}: ${errorData}`);
    }

    const data = await response.json();
    console.log("Airtable response:", data);
    
    log.info(`✅ Airtable connection successful! Found ${data.records?.length || 0} record(s) in table "${AIRTABLE_TABLE_NAME}" (ID: ${AIRTABLE_TABLE_ID})`);
    return true;
  } catch (err) {
    log.error({ err }, "❌ Airtable connection failed");
    return false;
  }
}

// Alternatif test - sadece base metadata'sını çek
async function testBaseMetadata() {
  try {
    log.info("🔍 Testing base metadata access...");
    
    const metadataUrl = `https://api.airtable.com/v0/meta/bases/${AIRTABLE_BASE_ID}/tables`;
    
    const response = await fetch(metadataUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY.trim()}`,
        'Content-Type': 'application/json'
      }
    });

    log.info(`📊 Metadata Response Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const errorData = await response.text();
      log.error(`❌ Metadata Error Response: ${errorData}`);
      return false;
    }

    const data = await response.json();
    console.log("Base metadata:", data);
    
    log.info(`✅ Base metadata access successful! Found ${data.tables?.length || 0} tables`);
    return true;
  } catch (err) {
    log.error({ err }, "❌ Base metadata access failed");
    return false;
  }
}

async function fetchPendingRecords() {
  try {
    log.info("🔍 Fetching pending records from Airtable...");
    
    // Airtable filter formula
    const filterFormula = `AND({${AIRTABLE_INPUT_FIELD}} != '', {${AIRTABLE_OUTPUT_FIELD}} = '')`;
    const maxRecords = Number(MAX_RECORDS) || 10;
    
    const url = `${AIRTABLE_API_URL}?filterByFormula=${encodeURIComponent(filterFormula)}&maxRecords=${maxRecords}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorData}`);
    }

    const data = await response.json();
    log.info(`📊 Found ${data.records?.length || 0} pending records`);
    
    return data.records || [];
  } catch (err) {
    log.error({ err }, "❌ Error fetching pending records from Airtable");
    return [];
  }
}

// OpenAI fonksiyonu - şimdilik comment'te
// async function generateResponse(prompt) {
//   try {
//     const completion = await openai.chat.completions.create({
//       model: OPENAI_MODEL || "gpt-4o-mini",
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.7
//     });
//     return completion.choices[0]?.message?.content?.trim() || "";
//   } catch (err) {
//     log.error({ err }, "❌ Error during OpenAI request");
//     return null;
//   }
// }

// Mock response fonksiyonu - test için
async function generateResponse(prompt) {
  try {
    log.info("🤖 Generating mock response (OpenAI disabled)...");
    
    // Basit bir özet oluştur
    const words = prompt.split(' ').slice(0, 20); // İlk 20 kelimeyi al
    const mockResponse = `📝 Özet: ${words.join(' ')}... 
    
✅ Bu bir test yanıtıdır. OpenAI entegrasyonu şu anda devre dışı.
📊 Veri işlendi ve özetlendi.
🕒 İşlem tarihi: ${new Date().toLocaleString('tr-TR')}`;
    
    // 2 saniye bekle (gerçek API çağrısını simüle et)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return mockResponse;
  } catch (err) {
    log.error({ err }, "❌ Error during mock response generation");
    return null;
  }
}

async function updateRecord(recordId, outputText) {
  try {
    log.info(`🔄 Updating record ${recordId}...`);
    
    const response = await fetch(`${AIRTABLE_API_URL}/${recordId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fields: {
          [AIRTABLE_OUTPUT_FIELD]: outputText
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorData}`);
    }

    const data = await response.json();
    log.info(`✅ Record ${recordId} updated successfully.`);
    return data;
  } catch (err) {
    log.error({ err, recordId }, "❌ Failed to update record");
    return null;
  }
}



async function main() {
  // Önce base metadata'sını test et
  const metadataOk = await testBaseMetadata();
  if (!metadataOk) {
    log.error("❌ Cannot access base metadata");
    return;
  }
  
  // Sonra Airtable bağlantısını test et
  const connectionOk = await testAirtableConnection();
  if (!connectionOk) {
    log.error("❌ Cannot proceed without Airtable connection");
    return;
  }
  
  // Sonra normal işlemi devam ettir
  const records = await fetchPendingRecords();
  if (!records.length) {
    log.info("ℹ️ No records to process.");
    return;
  }

  for (const record of records) {
    const inputData = record.fields[AIRTABLE_INPUT_FIELD];
    const prompt = `Use the following data and produce a clear summary:\n\n${inputData}`;

    log.info(`🧠 Generating response for record ${record.id}...`);
    const output = await generateResponse(prompt);

    if (output) {
      await updateRecord(record.id, output);
    } else {
      log.warn(`⚠️ Skipped record ${record.id} (no output).`);
    }

    await new Promise((r) => setTimeout(r, 2000));
  }

  log.info("🏁 Process completed.");
}

main().catch((err) => {
  log.error({ err }, "❌ Unhandled error");
  process.exit(1);
});
