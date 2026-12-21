# TifouUU -ipt'dz PC (Windows Desktop Edition)

تطبيق ويندوز حقيقي (`TifouUU-PC-Setup.exe`) مبني باستخدام **Electron** لتشغيل جميع قنوات `http://` و`https://` مباشرة بدون قيود متصفح Safari/CORS.

## طريقة البناء محلياً
1. انسخ مجلد `dz-iptv/dist` (المبني بمفتاح `VITE_APP_CLIENT_SECRET` الحقيقي) إلى `tifouuu-pc/dist`.
2. شغّل:
```powershell
cd tifouuu-pc
npm install
npm run build
```
سيخرج ملف التثبيت في: `tifouuu-pc/release/TifouUU-PC-Setup.exe`.
