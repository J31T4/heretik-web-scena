// Malý slovník pro klientský JS — bez slovníků stránek, ať bundly zůstanou malé.
const STRINGS = {
  cs: {
    menuOpen: 'Otevřít menu',
    menuClose: 'Zavřít menu',
    copied: 'Zkopírováno',
    copiedStatus: 'E-mailová adresa byla zkopírována.',
    copyManual: 'Označte a zkopírujte',
    copyFailedStatus: 'Kopírování se nezdařilo, adresu označte ručně.',
    kindVideo: 'video',
    kindPost: 'příspěvek',
    postLabel: (kind, topic) => `${kind} SHŠ Heretik${topic} (otevře se v novém okně)`,
    altFallback: 'Příspěvek SHŠ Heretik na Instagramu',
    altPrefix: 'Instagram SHŠ Heretik:',
    playReel: 'Přehrát reel',
    showPost: 'Zobrazit příspěvek',
    feedLoaded: 'Instagram feed se načetl.',
    feedFailed: 'Instagram feed se nepodařilo načíst.',
  },
  en: {
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    copied: 'Copied',
    copiedStatus: 'The email address has been copied.',
    copyManual: 'Select and copy',
    copyFailedStatus: 'Copying failed. Please select the address manually.',
    kindVideo: 'video',
    kindPost: 'post',
    postLabel: (kind, topic) => `${kind} by SHŠ Heretik${topic} (opens in a new window)`,
    altFallback: 'SHŠ Heretik post on Instagram',
    altPrefix: 'Instagram post by SHŠ Heretik:',
    playReel: 'Play reel',
    showPost: 'View post',
    feedLoaded: 'The Instagram feed has loaded.',
    feedFailed: 'The Instagram feed could not be loaded.',
  },
};

/** Řetězce klientského JS podle `<html lang>` (fallback čeština). */
export function runtimeStrings() {
  const lang = document.documentElement.lang?.slice(0, 2);
  return STRINGS[lang] ?? STRINGS.cs;
}
