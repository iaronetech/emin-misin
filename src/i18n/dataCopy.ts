import type { Language } from '../types/models';

interface DataCopy {
  unsaved: string;
  retry: string;
  conflict: string;
  reload: string;
  exportNote: string;
  sensitive: string;
  download: string;
  failed: string;
  preview: string;
  replace: (scenarios: number, sessions: number) => string;
  undo: string;
}

export const dataCopy: Record<Language, DataCopy> = {
  tr: {
    unsaved: 'Kaydedilmedi. Uygulamayı kapatmadan önce depolama alanı açıp yeniden dene.',
    retry: 'Yeniden dene',
    conflict: 'Başka bir sekme kayıtları değiştirdi. Bu sekmedeki değişiklikler kaydedilmedi. Yenilemeden önce yedek al.',
    reload: 'Yenile',
    exportNote: 'JSON şifresizdir. Adın, listelerin ve geçmişin dahildir. Fotoğraflar dahil değildir.',
    sensitive: 'Konumları, hızlı kişiyi ve ilaç notlarını ekle',
    download: 'İndirme başlatıldı.',
    failed: 'İşlem tamamlanamadı. İzinleri ve boş alanı kontrol et.',
    preview: 'Önizle',
    replace: (s, n) => `${s} senaryo ve ${n} kayıt mevcut verilerin yerini alacak. Fotoğraflar aktarılmaz. Ev Radarını tekrar açman gerekir.`,
    undo: 'Önceki yerel kaydı geri al',
  },
  en: {
    unsaved: 'Not saved. Free up storage and retry before closing the app.',
    retry: 'Retry',
    conflict: 'Another tab changed the data. Changes here are unsaved. Export a backup before reloading.',
    reload: 'Reload',
    exportNote: 'Unencrypted JSON includes your name, lists and history. Photos are excluded.',
    sensitive: 'Include locations, quick contact and medication notes',
    download: 'Download started.',
    failed: 'Could not finish. Check permissions and available space.',
    preview: 'Preview',
    replace: (s, n) => `Replace current data with ${s} scenarios and ${n} records? Photos are excluded. Turn Home Radar back on manually.`,
    undo: 'Recover previous local data',
  },
  de: {
    unsaved: 'Nicht gespeichert. Gib Speicherplatz frei und versuche es vor dem Schließen erneut.',
    retry: 'Erneut versuchen',
    conflict: 'Daten in einem anderen Tab geändert. Hier wurde nichts gespeichert. Vor dem Neuladen eine Sicherung exportieren.',
    reload: 'Neu laden',
    exportNote: 'Die unverschlüsselte JSON-Datei enthält deinen Namen, Listen und Verlauf. Fotos sind ausgeschlossen.',
    sensitive: 'Orte, Schnellkontakt und Medikamentennotizen einschließen',
    download: 'Download gestartet.',
    failed: 'Fehlgeschlagen. Prüfe Berechtigungen und Speicherplatz.',
    preview: 'Vorschau',
    replace: (s, n) => `${s} Szenarien und ${n} Einträge ersetzen deine Daten. Fotos werden nicht übertragen. Aktiviere das Heimradar erneut.`,
    undo: 'Vorige lokale Daten wiederherstellen',
  },
  ja: {
    unsaved: '未保存です。アプリを閉じる前に空き容量を増やして再試行してください。',
    retry: '再試行',
    conflict: '別のタブで変更されました。ここでの変更は未保存です。再読み込み前にバックアップしてください。',
    reload: '再読み込み',
    exportNote: '暗号化されていないJSONに名前、リスト、履歴が含まれます。写真は含みません。',
    sensitive: '位置情報、連絡先、服薬メモを含める',
    download: 'ダウンロードを開始しました。',
    failed: '操作できません。権限と空き容量を確認してください。',
    preview: 'プレビュー',
    replace: (s, n) => `シナリオ${s}件と記録${n}件でデータを置換します。写真は転送されません。ホームレーダーは再度有効にしてください。`,
    undo: '前の端末内データを復元',
  },
  es: {
    unsaved: 'Sin guardar. Libera espacio y vuelve a intentarlo antes de cerrar.',
    retry: 'Reintentar',
    conflict: 'Otra pestaña cambió los datos. Los cambios aquí no se guardaron. Exporta una copia antes de recargar.',
    reload: 'Recargar',
    exportNote: 'El JSON sin cifrar incluye tu nombre, listas e historial. No incluye fotos.',
    sensitive: 'Incluir ubicaciones, contacto rápido y notas de medicación',
    download: 'Descarga iniciada.',
    failed: 'No se pudo completar. Revisa los permisos y el espacio libre.',
    preview: 'Vista previa',
    replace: (s, n) => `${s} escenarios y ${n} registros sustituirán tus datos. No se transfieren fotos. Reactiva el radar de casa.`,
    undo: 'Recuperar datos locales anteriores',
  },
  fr: {
    unsaved: 'Non enregistré. Libérez de l’espace et réessayez avant de fermer.',
    retry: 'Réessayer',
    conflict: 'Données modifiées dans un autre onglet. Ces changements ne sont pas enregistrés. Exportez avant de recharger.',
    reload: 'Recharger',
    exportNote: 'Le JSON non chiffré contient votre nom, vos listes et votre historique. Les photos sont exclues.',
    sensitive: 'Inclure les positions, le contact rapide et les notes de traitement',
    download: 'Téléchargement lancé.',
    failed: 'Échec. Vérifiez les autorisations et l’espace libre.',
    preview: 'Aperçu',
    replace: (s, n) => `${s} scénarios et ${n} entrées remplaceront vos données. Photos exclues. Réactivez le radar maison.`,
    undo: 'Récupérer les données locales précédentes',
  },
  ko: {
    unsaved: '저장되지 않았습니다. 앱을 닫기 전에 저장 공간을 확보하고 다시 시도하세요.',
    retry: '재시도',
    conflict: '다른 탭에서 데이터가 변경되어 저장되지 않았습니다. 새로 고침 전에 백업하세요.',
    reload: '새로 고침',
    exportNote: '암호화되지 않은 JSON에 이름, 목록, 기록이 포함됩니다. 사진은 제외됩니다.',
    sensitive: '위치, 빠른 연락처 및 복약 메모 포함',
    download: '다운로드를 시작했습니다.',
    failed: '실패했습니다. 권한과 남은 공간을 확인하세요.',
    preview: '미리보기',
    replace: (s, n) => `시나리오 ${s}개와 기록 ${n}개로 데이터를 대체합니다. 사진은 제외됩니다. 홈 레이더를 다시 켜세요.`,
    undo: '기존 로컬 데이터 복구',
  },
  pt: {
    unsaved: 'Não salvo. Libere espaço e tente novamente antes de fechar.',
    retry: 'Tentar de novo',
    conflict: 'Outra aba alterou os dados. As mudanças aqui não foram salvas. Exporte uma cópia antes de recarregar.',
    reload: 'Recarregar',
    exportNote: 'O JSON sem criptografia inclui nome, listas e histórico. As fotos ficam de fora.',
    sensitive: 'Incluir locais, contato rápido e notas de medicação',
    download: 'Download iniciado.',
    failed: 'Falha. Confira as permissões e o espaço livre.',
    preview: 'Prévia',
    replace: (s, n) => `${s} cenários e ${n} registros substituirão seus dados. Fotos não serão transferidas. Reative o radar de casa.`,
    undo: 'Recuperar dados locais anteriores',
  },
  it: {
    unsaved: 'Non salvato. Libera spazio e riprova prima di chiudere.',
    retry: 'Riprova',
    conflict: 'Dati cambiati in un’altra scheda. Qui le modifiche non sono salvate. Esporta una copia prima di ricaricare.',
    reload: 'Ricarica',
    exportNote: 'Il JSON non cifrato contiene nome, liste e cronologia. Le foto sono escluse.',
    sensitive: 'Includi posizioni, contatto rapido e note sui farmaci',
    download: 'Download avviato.',
    failed: 'Operazione non riuscita. Controlla autorizzazioni e spazio libero.',
    preview: 'Anteprima',
    replace: (s, n) => `${s} scenari e ${n} voci sostituiranno i tuoi dati. Le foto non vengono trasferite. Riattiva il radar di casa.`,
    undo: 'Ripristina i dati locali precedenti',
  },
};
