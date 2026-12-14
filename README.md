# Eymen AI (GitHub Pages + Supabase Edge Functions)

Bu kurulumda API anahtarın **GitHub'a hiç yüklenmez**, yalnızca Supabase'in güvenli Secrets kasasında saklanır.

1. **Supabase Secret Ekle:** Supabase panelinde projeni aç > **Edge Functions > Manage Secrets** kısmına `NVIDIA_API_KEY` adıyla kendi `nvapi-...` anahtarını kaydet.
2. **Edge Function Oluştur:** **Edge Functions > Deploy a new function** (veya CLI ile `supabase functions deploy chat --no-verify-jwt`) diyerek `supabase/functions/chat/index.ts` kodunu yükle. (**Enforce JWT** / **Verify JWT** ayarını kapalı bırak ki sitene giren herkes kullanabilsin.)
3. **Frontend'i Bağla ve Yayınla:** `index.html` içindeki `const SUPABASE_FUNCTION_URL = '';` satırına Supabase'in verdiği `https://PROJE_ID.supabase.co/functions/v1/chat` adresini yazıp sadece `index.html` dosyasını **GitHub Pages**'e yükle ve kendi domainini bağla.
