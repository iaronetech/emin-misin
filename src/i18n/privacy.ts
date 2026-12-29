import type { Language } from '../types/models';

interface PrivacyCopy {
  weather: string;
  unavailable: string;
  erase: string;
  partial: string;
  widgetError: string;
  widgetSent: string;
}

export const privacyCopy: Record<Language, PrivacyCopy> = {
  tr: {
    weather: 'Hava durumunu açarsan tahmin ve hava kalitesi için Open-Meteo’ya konumun yaklaşık 1 km hassasiyetle gönderilir. Konumun alınamazsa kayıtlı evinin yaklaşık konumu kullanılır.',
    unavailable: 'Tahmin alınamadı. Konum iznini ve bağlantını kontrol et.',
    erase: 'Geçmiş, devam eden kontroller, kayıtlı kanıt fotoğrafları, son park konumu ve geri yükleme öncesi kopya silinecek. Bu işlem geri alınamaz.',
    partial: 'Eksik çıkışlar', widgetError: 'Widget güncellenemedi. Tekrar dene.', widgetSent: 'Güncelleme widget’a iletildi.',
  },
  en: {
    weather: 'When weather is on, your approximate location (about 1 km) or, if unavailable, your approximate saved home location is sent to Open-Meteo for forecasts and air quality.',
    unavailable: 'Forecast unavailable. Check location access and your connection.',
    erase: 'This permanently deletes history, current checks, proof photos, the last parking location and the pre-restore copy.',
    partial: 'Incomplete departures', widgetError: 'Widget update failed. Try again.', widgetSent: 'Update sent to the widget.',
  },
  de: {
    weather: 'Für Wetter und Luftqualität sendet die Wetterfunktion deinen ungefähren Standort (ca. 1 km) oder ersatzweise den ungefähren Wohnort an Open-Meteo.',
    unavailable: 'Keine Vorhersage. Prüfe Standortzugriff und Verbindung.',
    erase: 'Verlauf, laufende Checks, Fotos, letzter Parkplatz und die Kopie vor der Wiederherstellung werden endgültig gelöscht.',
    partial: 'Unvollständige Abgänge', widgetError: 'Widget-Fehler. Erneut versuchen.', widgetSent: 'Aktualisierung an das Widget gesendet.',
  },
  es: {
    weather: 'Con el tiempo activado se envía a Open-Meteo tu ubicación aproximada (1 km) o la de tu casa si no está disponible, para la previsión y la calidad del aire.',
    unavailable: 'Sin previsión. Revisa el permiso de ubicación y la conexión.',
    erase: 'Se eliminarán para siempre el historial, las comprobaciones en curso, las fotos, el último aparcamiento y la copia previa a la restauración.',
    partial: 'Salidas incompletas', widgetError: 'Error al actualizar el widget. Inténtalo de nuevo.', widgetSent: 'Actualización enviada al widget.',
  },
  fr: {
    weather: 'Si la météo est activée, ta position approximative (1 km), ou à défaut celle de ton domicile, est envoyée à Open-Meteo pour les prévisions et la qualité de l’air.',
    unavailable: 'Prévisions indisponibles. Vérifie la localisation et la connexion.',
    erase: 'L’historique, les contrôles en cours, les photos, le dernier stationnement et la copie avant restauration seront définitivement supprimés.',
    partial: 'Départs incomplets', widgetError: 'Échec de la mise à jour du widget. Réessaie.', widgetSent: 'Mise à jour envoyée au widget.',
  },
  it: {
    weather: 'Se il meteo è attivo, la posizione approssimativa (1 km), o in alternativa quella di casa, viene inviata a Open-Meteo per previsioni e qualità dell’aria.',
    unavailable: 'Previsioni non disponibili. Controlla posizione e connessione.',
    erase: 'Cronologia, controlli in corso, foto, ultimo parcheggio e copia precedente al ripristino verranno eliminati definitivamente.',
    partial: 'Uscite incomplete', widgetError: 'Aggiornamento widget non riuscito. Riprova.', widgetSent: 'Aggiornamento inviato al widget.',
  },
  pt: {
    weather: 'Com o clima ativo, sua localização aproximada (1 km) ou, se indisponível, a da sua casa é enviada ao Open-Meteo para previsão e qualidade do ar.',
    unavailable: 'Previsão indisponível. Verifique a localização e a conexão.',
    erase: 'O histórico, as verificações em curso, as fotos, o último estacionamento e a cópia anterior à restauração serão excluídos permanentemente.',
    partial: 'Saídas incompletas', widgetError: 'Erro ao atualizar o widget. Tente novamente.', widgetSent: 'Atualização enviada ao widget.',
  },
  ja: {
    weather: '天気機能がオンの場合、天気と大気質のためにおおよその現在地（約1 km）、取得できない場合は登録した自宅付近の位置をOpen-Meteoに送信します。',
    unavailable: '予報を取得できません。位置情報の許可と通信状態を確認してください。',
    erase: '履歴、進行中の確認、証拠写真、最後の駐車位置、復元前のコピーを完全に削除します。元に戻せません。',
    partial: '未完了の外出', widgetError: 'ウィジェットの更新に失敗しました。再試行してください。', widgetSent: 'ウィジェットに更新を送信しました。',
  },
  ko: {
    weather: '날씨 기능을 켜면 예보와 대기질을 위해 대략적인 위치(약 1km)를 Open-Meteo로 전송합니다. 현재 위치를 모르면 저장된 집 근처 위치를 사용합니다.',
    unavailable: '예보를 가져올 수 없습니다. 위치 권한과 연결을 확인하세요.',
    erase: '기록, 진행 중인 확인, 증거 사진, 마지막 주차 위치와 복원 전 사본을 영구 삭제합니다.',
    partial: '미완료 외출', widgetError: '위젯 업데이트에 실패했습니다. 다시 시도하세요.', widgetSent: '위젯에 업데이트를 보냈습니다.',
  },
};
