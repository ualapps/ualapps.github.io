# UAL-Apps web sitesi

Bu klasör, UAL-Apps için mobil uyumlu statik web sitesi başlangıç paketidir.

## Yerel olarak görüntüleme
`index.html` dosyasını tarayıcıda açabilirsiniz. Daha iyi geliştirme deneyimi için VS Code içindeki Live Server kullanılabilir.

## Uygulama ekleme / güncelleme
`apps.js` dosyasındaki `window.UAL_APPS` listesine uygulama kaydı ekleyin.

Bir APK yayınlandığında:
1. APK dosyasını GitHub deposundaki ilgili Release'e yükleyin.
2. GitHub Release sayfasındaki APK dosya bağlantısını kopyalayın.
3. `apps.js` içindeki uygulamanın `status` değerini `available` yapın.
4. `version` alanına sürümü yazın.
5. `downloadUrl` alanına APK bağlantısını ekleyin.

Örnek:
```js
status: "available",
version: "v1.0.0",
downloadUrl: "https://github.com/KULLANICI/REPO/releases/download/v1.0.0/app-v1.0.0.apk"
```

## Yayınlama
Bu site statik dosyalardan oluşur. Cloudflare Pages veya GitHub Pages üzerinden yayınlanabilir. APK dosyalarını web sitesi deposuna koymak yerine GitHub Releases gibi dosya dağıtımı için uygun bir yerde tutun.

## Önemli
- `apps.js` içindeki projeler başlangıç örnekleridir; durumları geliştirme aşaması olarak işaretlenmiştir.
- `hello@ual-apps.example` örnek iletişim adresidir. Gerçek adresinizle değiştirin veya iletişim bağlantısını kaldırın.
- APK'ları paylaşmadan önce uygulamanın sürümünü, imzasını ve indirme dosyasını kontrol edin.
