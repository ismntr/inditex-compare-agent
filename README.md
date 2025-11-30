# Inditex Compare Agent

[🇹🇷 Türkçe Versiyon İçin Aşağıya Kaydırın](#inditex-karşılaştırma-asistanı-inditex-compare-agent)

This project is an intelligent browser extension designed to assist you while navigating Inditex group brand websites such as Zara, Bershka, Stradivarius, and Pull&Bear. It automatically detects product pages and analyzes product information for you.

## 🚀 What Does It Do?

When you install this extension in your browser:
1.  It automatically activates when you visit a Zara, Bershka, Stradivarius, or Pull&Bear product page.
2.  It opens a small information panel on the right side of the screen.
3.  It displays the product's name, price, and image in this panel.
4.  (In Development) In the future, it will allow you to find similar items across other brands and compare prices.

---

## 📦 How to Install? (For Non-Developers)

To use this extension, you need to perform a few installation steps. Don't worry, we'll explain it step by step.

### Step 1: Install Node.js
Since this project is built with modern web technologies, you need a program called "Node.js" to run (compile) it.

1.  Go to the [official Node.js website](https://nodejs.org/).
2.  Download the version marked **"LTS"** (Long Term Support) and install it on your computer (Standard installation by clicking Next > Next > Install is fine).

### Step 2: Download and Prepare the Project
1.  Download this project file to your computer and extract it to a folder (e.g., to your Desktop).
2.  Open the **Terminal** (Mac) or **Command Prompt / PowerShell** (Windows) application.
3.  Type `cd` in the terminal, add a space, then drag and drop the project folder into the terminal window and press Enter. (This navigates the terminal into that folder).
4.  Type the following command and press Enter:
    ```bash
    npm install
    ```
    *(This process may take 1-2 minutes depending on your internet speed, please wait).*
5.  Once finished, type the following command and press Enter:
    ```bash
    npm run build
    ```
    *(This process will be quick and will create a folder named "build").*

### Step 3: Add to Browser (Chrome)
1.  Open your Google Chrome browser.
2.  Type the following into the address bar and press Enter: `chrome://extensions`
3.  Turn on the **"Developer mode"** switch in the top right corner.
4.  Click the **"Load unpacked"** button that appears in the top left.
5.  From the window that opens, select the **`build/chrome-mv3-prod`** folder inside the project folder we just created.

Congratulations! The extension is now installed in your browser. 🎉

---

## 🎮 How to Use?

1.  After installation, click the puzzle piece icon in the top right corner of your browser to see "Inditex Compare Agent".
2.  Now navigate to any **Zara**, **Bershka**, **Stradivarius**, or **Pull&Bear** product page.
3.  When the page loads, you will see a panel containing product information automatically open on the right side.

---

## 👨‍💻 For Developers (Technical Details)

This project is open source and open to your contributions.

*   **Framework**: [Plasmo](https://docs.plasmo.com/) (Modern framework for Chrome Extension development)
*   **Language**: TypeScript & React
*   **Style**: Tailwind CSS
*   **Package Manager**: npm

### Development Environment
To run the project in development mode:
```bash
npm run dev
```
This command reflects changes you make in the code to the browser instantly (Hot Reload).

---

## 📄 License

This project is licensed under the MIT License. You are free to use, modify, and distribute it.

---

# Inditex Karşılaştırma Asistanı (Inditex Compare Agent)

Bu proje, Zara, Bershka, Stradivarius ve Pull&Bear gibi Inditex grubu markalarının web sitelerinde gezinirken size yardımcı olan akıllı bir tarayıcı eklentisidir. Ürün sayfalarını otomatik olarak algılar ve ürün bilgilerini sizin için analiz eder.

## 🚀 Ne İşe Yarar?

Bu eklentiyi tarayıcınıza kurduğunuzda:
1.  Bir Zara, Bershka, Stradivarius veya Pull&Bear ürün sayfasına girdiğinizde otomatik olarak çalışır.
2.  Ekranın sağ tarafında küçük bir bilgi kutucuğu açar.
3.  Ürünün adını, fiyatını ve görselini bu kutucukta gösterir.
4.  (Geliştirme aşamasında) İleride bu ürünün diğer markalardaki benzerlerini bulup fiyat karşılaştırması yapmanızı sağlayacaktır.

---

## 📦 Nasıl Kurulur? (Hiç Yazılım Bilmeyenler İçin)

Bu eklentiyi kullanmak için bilgisayarınıza bazı kurulumlar yapmanız gerekmektedir. Endişelenmeyin, adım adım anlatacağız.

### Adım 1: Node.js Kurulumu
Bu proje modern web teknolojileri ile yazıldığı için çalıştırabilmek (derlemek) adına "Node.js" adlı programa ihtiyacınız var.

1.  [Node.js resmi web sitesine](https://nodejs.org/) gidin.
2.  **"LTS"** (Long Term Support) yazan sürümü indirin ve bilgisayarınıza kurun (İleri > İleri > Kur diyerek standart kurulum yapabilirsiniz).

### Adım 2: Projeyi İndirme ve Hazırlama
1.  Bu proje dosyasını bilgisayarınıza indirin ve bir klasöre çıkartın (örneğin Masaüstüne).
2.  **Terminal** (Mac) veya **Komut İstemi / PowerShell** (Windows) uygulamasını açın.
3.  Terminal ekranına `cd` yazıp bir boşluk bırakın, ardından proje klasörünü sürükleyip terminal penceresine bırakın ve Enter tuşuna basın. (Böylece terminal o klasörün içine girmiş olur).
4.  Şu komutu yazın ve Enter'a basın:
    ```bash
    npm install
    ```
    *(Bu işlem internet hızınıza göre 1-2 dakika sürebilir, bitmesini bekleyin).*
5.  İşlem bitince şu komutu yazın ve Enter'a basın:
    ```bash
    npm run build
    ```
    *(Bu işlem de kısa sürecek ve "build" adında bir klasör oluşturacaktır).*

### Adım 3: Tarayıcıya Ekleme (Chrome)
1.  Google Chrome tarayıcınızı açın.
2.  Adres çubuğuna şunu yazın ve Enter'a basın: `chrome://extensions`
3.  Sağ üst köşedeki **"Geliştirici modu" (Developer mode)** anahtarını açın.
4.  Sol üstte beliren **"Paketlenmemiş öğe yükle" (Load unpacked)** butonuna tıklayın.
5.  Açılan pencereden, az önce oluşturduğumuz proje klasörünün içindeki **`build/chrome-mv3-prod`** klasörünü seçin.

Tebrikler! Eklenti tarayıcınıza yüklendi. 🎉

---

## 🎮 Nasıl Kullanılır?

1.  Eklenti yüklendikten sonra tarayıcınızın sağ üst köşesindeki yapboz parçası ikonuna tıklayıp "Inditex Compare Agent"ı görebilirsiniz.
2.  Şimdi herhangi bir **Zara**, **Bershka**, **Stradivarius** veya **Pull&Bear** ürün sayfasına gidin.
3.  Sayfa yüklendiğinde sağ tarafta ürün bilgilerini içeren bir panelin otomatik olarak açıldığını göreceksiniz.

---

## 👨‍💻 Yazılımcılar İçin (Teknik Detaylar)

Bu proje açık kaynaklıdır ve katkılarınıza açıktır.

*   **Framework**: [Plasmo](https://docs.plasmo.com/) (Chrome Extension geliştirmek için modern bir çatı)
*   **Dil**: TypeScript & React
*   **Stil**: Tailwind CSS
*   **Paket Yöneticisi**: npm

### Geliştirme Ortamı
Projeyi geliştirmek modunda çalıştırmak için:
```bash
npm run dev
```
Bu komut, kodda yaptığınız değişiklikleri anlık olarak tarayıcıya yansıtır (Hot Reload).

---

## 📄 Lisans

Bu proje MIT lisansı ile lisanslanmıştır. Özgürce kullanabilir, değiştirebilir ve dağıtabilirsiniz.
