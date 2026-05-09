import { Injectable } from '@nestjs/common';

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface QuickAction {
  label: string;
  value: string;
}

export interface MascotResponse {
  answer: string;
  escalate?: boolean;
  actions?: QuickAction[];
}

@Injectable()
export class MascotService {
  respond(message: string, _history: ChatMessage[]): MascotResponse {
    const lower = message.toLowerCase();

    // Explicit escalation signals
    if (/(uzman|doktor|mentor|yardım desteği|canlı destek|profesyonel)/.test(lower)) {
      return {
        answer: 'Size en kısa sürede bir uzmanımızla bağlantı kurabilirim. Uzman desteği talebinizi iletmemi ister misiniz?',
        escalate: true,
        actions: [
          { label: 'Uzman desteği iste', value: 'Evet, uzman desteği istiyorum' },
          { label: 'Vazgeç', value: 'Şimdilik vazgeçiyorum' },
        ],
      };
    }

    if (/(analiz|anket|form|değerlendirme|uyku testi)/.test(lower)) {
      return {
        answer: 'Çocuğunuz için yeni bir uyku analizi başlatabilirsiniz. Mini anket hızlı bir değerlendirme sunar; kapsamlı analiz daha detaylıdır.',
        actions: [
          { label: 'Mini anket', value: 'Mini anket başlatmak istiyorum' },
          { label: 'Kapsamlı analiz', value: 'Kapsamlı uyku analizi başlatmak istiyorum' },
        ],
      };
    }

    if (/(rapor|sonuç|değerlendirme sonucu|çıktı)/.test(lower)) {
      return {
        answer: 'Tamamlanan analiz raporlarınızı görüntüleyebilir, yazdırabilir veya paylaşabilirsiniz.',
        actions: [
          { label: 'Raporlarım', value: 'Raporlarımı görüntülemek istiyorum' },
        ],
      };
    }

    if (/(çocuk|profil|bebek|yaş|doğum)/.test(lower)) {
      return {
        answer: 'Çocuk profillerinizi yönetebilir, yeni profil ekleyebilir veya mevcut profilleri düzenleyebilirsiniz.',
        actions: [
          { label: 'Çocuklarım', value: 'Çocuk profillerimi görmek istiyorum' },
          { label: 'Yeni profil ekle', value: 'Yeni çocuk profili eklemek istiyorum' },
        ],
      };
    }

    if (/(uyku|ipuç|tavsiye|öneri|nasıl|yatır|uyutma|uyku eğitimi)/.test(lower)) {
      return {
        answer: 'Çocuk uyku kalitesini artırmak için bazı temel öneriler:\n\n• Sabit bir yatma ve kalkma saati oluşturun.\n• Uyku öncesi sakinleştirici bir rutin (banyo, masal) uygulayın.\n• Odanın karanlık ve serin olmasına dikkat edin.\n• Ekran süresini uyku öncesinde sınırlayın.\n\nDaha kişiselleştirilmiş öneriler için bir analiz tamamlamanızı öneririm.',
      };
    }

    if (/(merhaba|selam|nasılsın|hey|hoşgeldin)/.test(lower)) {
      return {
        answer: 'Merhaba! sp-uyku asistanınız olarak buradayım. Çocuğunuzun uyku kalitesini artırmak için analiz başlatma, rapor görüntüleme veya uyku ipuçları alma konularında yardımcı olabilirim. Nasıl yardımcı olabilirim?',
        actions: [
          { label: 'Yeni analiz', value: 'Yeni uyku analizi başlatmak istiyorum' },
          { label: 'Uyku ipuçları', value: 'Uyku ipuçları almak istiyorum' },
          { label: 'Uzman desteği', value: 'Uzman desteği istiyorum' },
        ],
      };
    }

    return {
      answer: 'Anladım. Size nasıl yardımcı olabilirim? Çocuğunuzun uyku analizini başlatmak, raporları görüntülemek veya uzman desteği almak ister misiniz?',
      actions: [
        { label: 'Yeni analiz', value: 'Yeni uyku analizi başlatmak istiyorum' },
        { label: 'Raporlarım', value: 'Raporlarımı görüntülemek istiyorum' },
        { label: 'Uzman desteği', value: 'Uzman desteği istiyorum' },
      ],
    };
  }
}
