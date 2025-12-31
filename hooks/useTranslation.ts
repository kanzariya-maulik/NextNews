import { useNewsStore } from "@/store/newsStore";
import { dictionaries, LanguageCode, Dictionary } from "@/lib/i18n/dictionaries";

export function useTranslation() {
  const { language } = useNewsStore();
  
  // Cast language to LanguageCode, fallback to 'en'
  const langCode = (dictionaries[language as LanguageCode] ? language : 'en') as LanguageCode;
  
  const t = dictionaries[langCode];

  return { t, language: langCode };
}
