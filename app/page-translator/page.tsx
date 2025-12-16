'use client';

import { useEffect, useState } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
];

export default function PageTranslator() {
  const [selectedLang, setSelectedLang] = useState('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [originalTexts, setOriginalTexts] = useState<Map<HTMLElement, string>>(new Map());
  const [pageLang, setPageLang] = useState('en');

  // Store original texts when component mounts
  useEffect(() => {
    const texts = new Map<HTMLElement, string>();
    const textElements = document.querySelectorAll('[data-translate]');
    
    textElements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      if (htmlElement.textContent) {
        texts.set(htmlElement, htmlElement.textContent);
      }
    });
    
    setOriginalTexts(texts);
  }, []);

  const translateText = async (text: string, targetLang: string): Promise<string> => {
    if (targetLang === 'en' || !text.trim()) {
      return text;
    }

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`
      );

      if (!response.ok) {
        throw new Error('Translation failed');
      }

      const data = await response.json();
      
      if (data.responseStatus === 200 && data.responseData) {
        return data.responseData.translatedText;
      }
      
      return text;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    }
  };

  const translatePage = async (targetLang: string) => {
    if (targetLang === pageLang) {
      return; // Already in this language
    }

    setIsTranslating(true);

    try {
      const textElements = document.querySelectorAll('[data-translate]');

      // If switching back to English, restore original texts
      if (targetLang === 'en') {
        textElements.forEach((element) => {
          const htmlElement = element as HTMLElement;
          const originalText = originalTexts.get(htmlElement);
          if (originalText) {
            htmlElement.textContent = originalText;
          }
        });
        setPageLang('en');
        setIsTranslating(false);
        return;
      }

      // Translate to target language
      const translations: Array<{ element: HTMLElement; text: string }> = [];

      // Collect all texts to translate
      for (const element of textElements) {
        const htmlElement = element as HTMLElement;
        // Get original text (not current translated text)
        const originalText = originalTexts.get(htmlElement) || htmlElement.textContent || '';
        
        if (originalText.trim()) {
          const translated = await translateText(originalText, targetLang);
          translations.push({ element: htmlElement, text: translated });
        }
      }

      // Apply translations
      translations.forEach(({ element, text }) => {
        element.textContent = text;
      });

      setPageLang(targetLang);
    } catch (error) {
      console.error('Page translation error:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLang(lang);
    translatePage(lang);
  };

  return (
    <>
      {/* Language Selector Bar */}
      <div className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-lg">🌐</span>
            <span className="font-semibold text-gray-700 dark:text-gray-300">Translate Page</span>
          </div>
          
          <div className="flex items-center gap-2">
            {isTranslating && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-purple-500 border-t-transparent"></span>
                Translating...
              </div>
            )}
            <select
              value={selectedLang}
              onChange={(e) => handleLanguageChange(e.target.value)}
              disabled={isTranslating}
              className="rounded-lg border-2 border-purple-500 bg-white px-4 py-2 font-semibold text-purple-700 shadow-sm transition-colors hover:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50 dark:border-purple-400 dark:bg-gray-700 dark:text-purple-300 dark:focus:ring-purple-800"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-8">
          {/* Hero Section */}
          <section className="text-center">
            <h1 
              className="mb-4 text-5xl font-bold text-gray-900 dark:text-white"
              data-translate
            >
              Welcome to Our Website
            </h1>
            <p 
              className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300"
              data-translate
            >
              This is a free page translator that automatically translates all content on this page. 
              Simply select your preferred language from the dropdown above.
            </p>
          </section>

          {/* Features Section */}
          <section className="rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-8 dark:from-gray-800 dark:to-gray-700">
            <h2 
              className="mb-6 text-3xl font-bold text-gray-900 dark:text-white"
              data-translate
            >
              Features
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                <div className="mb-3 text-3xl">🚀</div>
                <h3 
                  className="mb-2 text-xl font-semibold text-gray-900 dark:text-white"
                  data-translate
                >
                  Fast Translation
                </h3>
                <p 
                  className="text-gray-600 dark:text-gray-300"
                  data-translate
                >
                  Translate entire pages instantly with our free translation service.
                </p>
              </div>
              
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                <div className="mb-3 text-3xl">🌍</div>
                <h3 
                  className="mb-2 text-xl font-semibold text-gray-900 dark:text-white"
                  data-translate
                >
                  Multiple Languages
                </h3>
                <p 
                  className="text-gray-600 dark:text-gray-300"
                  data-translate
                >
                  Support for over 15 languages including Spanish, French, German, and more.
                </p>
              </div>
              
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                <div className="mb-3 text-3xl">💯</div>
                <h3 
                  className="mb-2 text-xl font-semibold text-gray-900 dark:text-white"
                  data-translate
                >
                  Completely Free
                </h3>
                <p 
                  className="text-gray-600 dark:text-gray-300"
                  data-translate
                >
                  No API keys required. Free translation service powered by MyMemory API.
                </p>
              </div>
              
              <div className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
                <div className="mb-3 text-3xl">🎨</div>
                <h3 
                  className="mb-2 text-xl font-semibold text-gray-900 dark:text-white"
                  data-translate
                >
                  Easy to Use
                </h3>
                <p 
                  className="text-gray-600 dark:text-gray-300"
                  data-translate
                >
                  Just select your language from the dropdown and watch the page translate automatically.
                </p>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section>
            <h2 
              className="mb-4 text-3xl font-bold text-gray-900 dark:text-white"
              data-translate
            >
              How It Works
            </h2>
            <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
              <p data-translate>
                Our page translator uses a free translation API to automatically translate all 
                text content on this page. Simply choose your preferred language from the selector 
                at the top of the page, and all the content will be translated instantly.
              </p>
              <p data-translate>
                This translator works by identifying all elements marked for translation and 
                replacing their text with the translated version. The translation happens in real-time 
                and preserves the original formatting and structure of the page.
              </p>
              <p data-translate>
                You can switch between languages at any time, and the page will update accordingly. 
                The service is completely free to use and doesn't require any registration or API keys.
              </p>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="rounded-lg bg-blue-50 p-8 dark:bg-gray-800">
            <h2 
              className="mb-6 text-3xl font-bold text-gray-900 dark:text-white"
              data-translate
            >
              Benefits
            </h2>
            <ul className="space-y-3 text-lg text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-3" data-translate>
                <span className="text-2xl">✓</span>
                <span>No registration or sign-up required</span>
              </li>
              <li className="flex items-start gap-3" data-translate>
                <span className="text-2xl">✓</span>
                <span>Works instantly without page reload</span>
              </li>
              <li className="flex items-start gap-3" data-translate>
                <span className="text-2xl">✓</span>
                <span>Supports multiple languages</span>
              </li>
              <li className="flex items-start gap-3" data-translate>
                <span className="text-2xl">✓</span>
                <span>Free to use forever</span>
              </li>
              <li className="flex items-start gap-3" data-translate>
                <span className="text-2xl">✓</span>
                <span>Maintains page layout and design</span>
              </li>
            </ul>
          </section>

          {/* Footer Note */}
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800">
            <p 
              className="text-sm text-gray-600 dark:text-gray-400"
              data-translate
            >
              Powered by MyMemory Translation API - Free translation service with 1000 translations per day
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

