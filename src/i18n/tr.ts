const tr = {
  nav: {
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    services: 'Hizmetler',
    references: 'Referanslar',
    contact: 'İletişim',
  },
  home: {
    heading: 'Pikselleri zekâya dönüştür',
    description:
      'Verimli çıkarım (inference) hatları kuruyor, modeller ve LoRA’lar eğitiyor, sınır (frontier) modelleri üretime alıyoruz — görsel büyük dil modellerinde derin uzmanlıkla.',
    technologies: 'Kullandığımız teknolojiler',
  },
  about: {
    heading: 'Hakkımızda',
    p1: 'Nidora Software, görsel büyük dil modelleri üzerine uzmanlaşmış bir yapay zeka mühendisliği ekibidir. Görüntü, video ve doküman anlama ürünlerinin arkasındaki modelleri tasarlıyor, eğitiyor ve servis ediyoruz — ilk veri kümesinden isteği yanıtlayan GPU’ya kadar.',
    p2: 'İşimizin ölçüsü verim (throughput), gecikme ve istek başına maliyettir. Çıkarım hatlarını PyTorch, SGLang ve ComfyUI üzerinde kuruyor, SageAttention gibi çekirdeklerle her GPU’dan daha fazlasını alıyor ve RunPod ile Vast gibi sağlayıcılarda dağıtarak kapasiteyi talebin önünden gitmek yerine talebe göre ölçekliyoruz.',
    p3: 'Açık ağırlıklı ve sınır modellerini ince ayarlıyor, göreve özel LoRA’lar eğitiyor ve bunları yalnızca kıyaslama testleriyle değil gerçek ürün metrikleriyle değerlendiriyoruz. Video üretim hattı, doküman anlayan bir VLM ya da hâlihazırda çalıştırdığınız sistemin daha hızlı ve düşük maliyetli hâli — hangisi olursa olsun prototipten üretime taşıyoruz.',
  },
  services: {
    heading: 'Hizmetler',
    items: {
      visualAi: 'Görsel Yapay Zeka',

      visualLlms: 'Görsel LLM’ler',
      inference: 'Çıkarım Hatları',
      serving: 'Model Servisi',
      generation: 'Görüntü & Video',
      loraTuning: 'LoRA İnce Ayarı',
      training: 'Model Eğitimi',

      frontierModels: 'Sınır Modeller',
      multimodalRag: 'Çok Modlu RAG',
      workflows: 'ComfyUI Akışları',
      kernels: 'Çekirdek Optimizasyonu',
      gpuCloud: 'GPU Bulutu',
      diffusion: 'Difüzyon Modelleri',
      videoPipelines: 'Video Hatları',
      quantisation: 'Nicemleme',
      distributed: 'Dağıtık Eğitim',
      datasets: 'Veri Kümesi Hazırlığı',
      evaluation: 'Değerlendirme',
      apps: 'Ürün Uygulamaları',
    },
  },
  references: {
    heading: 'Referanslar',
  },
  contact: {
    heading: 'İletişim',
    name: 'Ad Soyad',
    email: 'E-posta',
    message: 'Mesaj',
    send: 'Mesaj Gönder',
    successAlert: 'Mesajınız başarıyla gönderildi!',
    errorAlert: 'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.',
    captchaAlert: 'Lütfen robot olmadığınızı doğrulayın.',
    mapTitle: 'Nidora Ofis Konumu',
    address:
      'İzmir Teknoloji Üssü, Gülbahçe, İçmeler Caddesi, 35433 Urla/İzmir, Türkiye',
  },
  footer: {
    companyName: 'Nidora Software',
    tagline: 'Üretim için mühendisliği yapılmış görsel yapay zeka',
    copyright: 'Nidora Software. Tüm hakları saklıdır.',
  },
};

export default tr;
