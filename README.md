# ChatGPT-Airtable Integration

Bu proje, Airtable'daki verileri ChatGPT ile işleyip sonuçları geri Airtable'a yazan bir Node.js uygulamasıdır.

## 🚀 Özellikler

- **Airtable API Entegrasyonu**: Fetch API kullanarak Airtable ile doğrudan iletişim
- **OpenAI Entegrasyonu**: ChatGPT ile veri işleme (şu anda mock mode'da)
- **Otomatik İşleme**: Pending record'ları otomatik olarak bulup işler
- **Hata Yönetimi**: Kapsamlı try-catch blokları ve loglama
- **Türkçe Destek**: Türkçe log mesajları ve tarih formatları

## 📋 Gereksinimler

- Node.js 18+
- Airtable hesabı ve API anahtarı
- OpenAI API anahtarı (opsiyonel - mock mode mevcut)

## 🛠️ Kurulum

1. Repository'yi klonlayın:
```bash
git clone https://github.com/yourusername/chatgpt-airtable.git
cd chatgpt-airtable
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Environment variables'ları ayarlayın:
```bash
cp .env.example .env
```

4. `.env` dosyasını düzenleyin:
```env
# Airtable API Ayarları
AIRTABLE_API_KEY=your_airtable_api_key_here
AIRTABLE_BASE_ID=your_airtable_base_id_here
AIRTABLE_TABLE_ID=your_airtable_table_id_here
AIRTABLE_TABLE_NAME=your_table_name_here
AIRTABLE_INPUT_FIELD=your_input_field_name_here
AIRTABLE_OUTPUT_FIELD=your_output_field_name_here

# OpenAI API Ayarları (opsiyonel)
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini

# Diğer Ayarlar
MAX_RECORDS=10
```

## 🎯 Kullanım

Uygulamayı çalıştırmak için:

```bash
node index.js
```

## 📊 Nasıl Çalışır

1. **Bağlantı Testi**: Airtable bağlantısını test eder
2. **Veri Çekme**: Input field'ı dolu, output field'ı boş olan record'ları bulur
3. **İşleme**: Her record için ChatGPT'ye prompt gönderir (şu anda mock response)
4. **Güncelleme**: Sonucu output field'a yazar
5. **Bekleme**: Rate limiting için 2 saniye bekler

## 🔧 Mock Mode

OpenAI API anahtarı olmadığında, uygulama mock mode'da çalışır:
- Gerçek API çağrısı yerine test response'u oluşturur
- 2 saniye bekleyerek gerçek API çağrısını simüle eder
- Türkçe test mesajları üretir

## 📝 API Endpoints

### Airtable API
- **GET**: `https://api.airtable.com/v0/{baseId}/{tableId}`
- **PATCH**: `https://api.airtable.com/v0/{baseId}/{tableId}/{recordId}`

### Meta API
- **GET**: `https://api.airtable.com/v0/meta/bases/{baseId}/tables`

## 🐛 Hata Ayıklama

Uygulama detaylı log mesajları üretir:
- Environment variables kontrolü
- API request/response detayları
- Hata mesajları ve stack trace'ler

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.
