import type { Language } from '../types/models';

interface AlertCopy {
  preview: string;
  web: string;
  foreground: string;
  syncFailed: string;
}

export const alertCopy: Record<Language, AlertCopy> = {
  tr: {
    preview: 'Önizleme',
    web: 'Web önizlemesinde Ev Radarı ve zamanlanmış bildirimler çalışmaz. Bu özellikler için mobil uygulamayı kullan.',
    foreground: 'Arka plan bildirimi kurulamadı. Sayaç yalnızca uygulama açıkken uyarır.',
    syncFailed: 'Cihazdaki bildirimler güncellenemedi. İzinleri ve hatırlatmalarını kontrol et.',
  },
  en: {
    preview: 'Preview',
    web: 'Home Radar and scheduled notifications are unavailable in the web preview. Use the mobile app for these features.',
    foreground: 'No background alert was scheduled. The timer can only alert you while the app is open.',
    syncFailed: 'Could not update device notifications. Check permissions and reminders.',
  },
  de: {
    preview: 'Vorschau',
    web: 'Heimradar und geplante Benachrichtigungen sind in der Webvorschau nicht verfügbar. Nutze dafür die mobile App.',
    foreground: 'Keine Benachrichtigung im Hintergrund geplant. Der Timer warnt nur bei geöffneter App.',
    syncFailed: 'Gerätebenachrichtigungen konnten nicht aktualisiert werden. Prüfe Berechtigungen und Erinnerungen.',
  },
  es: {
    preview: 'Vista previa',
    web: 'El radar de casa y las notificaciones programadas no funcionan en la vista previa web. Usa la aplicación móvil.',
    foreground: 'No se programó una alerta en segundo plano. El temporizador solo avisa con la aplicación abierta.',
    syncFailed: 'No se pudieron actualizar las notificaciones. Revisa los permisos y recordatorios.',
  },
  fr: {
    preview: 'Aperçu',
    web: 'Le radar du domicile et les notifications programmées ne fonctionnent pas dans l’aperçu web. Utilisez l’application mobile.',
    foreground: 'Aucune alerte en arrière-plan n’a été programmée. Le minuteur prévient uniquement si l’application est ouverte.',
    syncFailed: 'Impossible de mettre à jour les notifications. Vérifiez les autorisations et les rappels.',
  },
  it: {
    preview: 'Anteprima',
    web: 'Il radar di casa e le notifiche programmate non funzionano nell’anteprima web. Usa l’app mobile.',
    foreground: 'Nessun avviso in background programmato. Il timer avvisa solo con l’app aperta.',
    syncFailed: 'Impossibile aggiornare le notifiche. Verifica le autorizzazioni e i promemoria.',
  },
  pt: {
    preview: 'Prévia',
    web: 'O radar de casa e as notificações agendadas não funcionam na prévia web. Use o aplicativo móvel.',
    foreground: 'Nenhum alerta em segundo plano agendado. O temporizador só avisa com o aplicativo aberto.',
    syncFailed: 'Não foi possível atualizar as notificações. Verifique as permissões e os lembretes.',
  },
  ja: {
    preview: 'プレビュー',
    web: 'ウェブ版のプレビューでは自宅レーダーと予約通知は使えません。モバイルアプリをご利用ください。',
    foreground: 'バックグラウンド通知を設定できませんでした。タイマーはアプリを開いている間のみ通知します。',
    syncFailed: '通知を更新できませんでした。権限とリマインダーを確認してください。',
  },
  ko: {
    preview: '미리보기',
    web: '웹 미리보기에서는 집 레이더와 예약 알림을 사용할 수 없습니다. 모바일 앱을 사용해 주세요.',
    foreground: '백그라운드 알림이 설정되지 않았어요. 앱을 열어 둔 동안에만 타이머 알림을 받을 수 있어요.',
    syncFailed: '기기 알림을 업데이트할 수 없어요. 권한과 알림 설정을 확인해 주세요.',
  },
};
