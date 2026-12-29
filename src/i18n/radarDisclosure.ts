import type { Language } from '../types/models';

const copy: Record<Language, { message: string; cancel: string; continue: string }> = {
  tr: {
    message: 'Ev Radarı, uygulama kapalıyken veya uygulamayı kullanmadığında bile konumunu arka planda toplar ve kullanır. Evinin konumunu bu cihaza kaydeder. Evden çıkınca sana bildirim gönderir, eve dönünce kontrol listeni sıfırlar.',
    cancel: 'Vazgeç',
    continue: 'Devam et',
  },
  en: {
    message: 'Home Radar collects and uses your location in the background even when the app is closed or not in use. It saves your home location on this device, sends a notification when you leave and resets your checklist when you return.',
    cancel: 'Cancel',
    continue: 'Continue',
  },
  de: {
    message: 'Das Zuhause-Radar erfasst und nutzt deinen Standort im Hintergrund, auch wenn die App geschlossen ist oder du sie nicht verwendest. Es speichert den Standort deines Zuhauses auf diesem Gerät, benachrichtigt dich beim Verlassen und setzt bei deiner Rückkehr die Checkliste zurück.',
    cancel: 'Abbrechen',
    continue: 'Weiter',
  },
  es: {
    message: 'El radar de casa recopila y usa tu ubicación en segundo plano aunque la aplicación esté cerrada o no la estés usando. Guarda la ubicación de tu casa en este dispositivo, te avisa cuando sales y restablece tu lista cuando vuelves.',
    cancel: 'Cancelar',
    continue: 'Continuar',
  },
  fr: {
    message: 'Le Radar Maison collecte et utilise ta position en arrière-plan, même quand l’application est fermée ou que tu ne l’utilises pas. Il enregistre la position de ton domicile sur cet appareil, t’envoie une notification à ton départ et réinitialise ta liste à ton retour.',
    cancel: 'Annuler',
    continue: 'Continuer',
  },
  it: {
    message: 'Il radar di casa raccoglie e usa la tua posizione in background anche quando l’app è chiusa o non la usi. Salva la posizione di casa su questo dispositivo, ti invia una notifica quando esci e azzera la lista quando torni.',
    cancel: 'Annulla',
    continue: 'Continua',
  },
  pt: {
    message: 'O Radar de Casa coleta e usa sua localização em segundo plano mesmo quando o aplicativo está fechado ou você não o está usando. Ele salva a localização da sua casa neste dispositivo, envia uma notificação quando você sai e reinicia sua lista quando você volta.',
    cancel: 'Cancelar',
    continue: 'Continuar',
  },
  ja: {
    message: '自宅レーダーは、アプリを閉じているときや使用していないときも、バックグラウンドで位置情報を収集して使用します。自宅の位置をこの端末に保存し、外出時に通知を送り、帰宅時にチェックリストをリセットします。',
    cancel: 'キャンセル',
    continue: '続ける',
  },
  ko: {
    message: '집 레이더는 앱이 닫혀 있거나 사용 중이 아닐 때도 백그라운드에서 위치 정보를 수집하고 사용해요. 집 위치를 이 기기에 저장하고 외출할 때 알림을 보내며 귀가하면 체크리스트를 초기화해요.',
    cancel: '취소',
    continue: '계속',
  },
};

export function getRadarDisclosure(language: Language, onContinue: () => void) {
  const text = copy[language];
  return {
    message: text.message,
    buttons: [
      { text: text.cancel, style: 'cancel' as const },
      { text: text.continue, onPress: onContinue },
    ],
  };
}
