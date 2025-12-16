'use client';

import { useEffect, useState } from 'react';

export default function TranslatorPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Add custom styles for Google Translate
    const style = document.createElement('style');
    style.textContent = `
      /* Hide the default Google Translate banner */
      .goog-te-banner-frame {
        display: none !important;
      }
      
      body {
        top: 0 !important;
      }

      /* Style the Google Translate select dropdown */
      .goog-te-combo {
        padding: 10px 40px 10px 15px !important;
        border: 2px solid #6366f1 !important;
        border-radius: 8px !important;
        background-color: white !important;
        color: #1f2937 !important;
        font-size: 16px !important;
        font-weight: 500 !important;
        cursor: pointer !important;
        transition: all 0.3s ease !important;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
        appearance: none !important;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236366f1' d='M6 9L1 4h10z'/%3E%3C/svg%3E") !important;
        background-repeat: no-repeat !important;
        background-position: right 12px center !important;
        background-size: 12px !important;
        min-width: 200px !important;
      }

      .goog-te-combo:hover {
        border-color: #4f46e5 !important;
        box-shadow: 0 4px 8px rgba(99, 102, 241, 0.2) !important;
        transform: translateY(-1px) !important;
      }

      .goog-te-combo:focus {
        outline: none !important;
        border-color: #4f46e5 !important;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1) !important;
      }

      /* Style the container */
      #google_translate_element {
        display: inline-block;
      }

      /* Dark mode support */
      @media (prefers-color-scheme: dark) {
        .goog-te-combo {
          background-color: #1f2937 !important;
          color: #f9fafb !important;
          border-color: #6366f1 !important;
        }
      }

      /* Custom wrapper styling */
      .translate-wrapper {
        position: relative;
        display: inline-block;
      }

      .translate-wrapper::before {
        content: '🌐';
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        z-index: 1;
      }
    `;
    document.head.appendChild(style);

    // Initialize Google Translate
    const addScript = () => {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    };

    // Define the callback function
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,es,fr,de,it,pt,ru,ja,ko,zh-CN,ar,hi',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
      setIsLoaded(true);
    };

    addScript();

    // Cleanup function
    return () => {
      const script = document.querySelector('script[src*="translate.google.com"]');
      if (script) {
        document.body.removeChild(script);
      }
      document.head.removeChild(style);
      delete (window as any).googleTranslateElementInit;
    };
  }, []);

  // Function to trigger Google Translate dropdown
  const triggerTranslate = () => {
    const select = document.querySelector<HTMLElement>('.goog-te-combo');
    if (select) {
      select.click();
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
        <div className="w-full max-w-4xl rounded-lg bg-white p-8 shadow-xl dark:bg-gray-800">
          <h1 className="mb-6 text-center text-4xl font-bold text-gray-800 dark:text-white">
            Google Translator
          </h1>
          
          {/* Google Translate Element with Custom Styling */}
          <div className="mb-8 flex justify-center">
            <div className="translate-wrapper">
              <div id="google_translate_element"></div>
            </div>
          </div>

        {/* Sample content to translate */}
        <div className="space-y-6 rounded-lg bg-gray-50 p-6 dark:bg-gray-700">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white">
              Welcome to Our Translation Page
            </h2>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              This page demonstrates Google Translate integration. Use the language selector above
              to translate this content into your preferred language. The translation will
              automatically apply to all the text on this page.
            </p>
          </section>

          <section>
            <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
              Features
            </h3>
            <ul className="list-disc space-y-2 pl-6 text-gray-600 dark:text-gray-300">
              <li>Real-time translation of page content</li>
              <li>Support for multiple languages</li>
              <li>Easy-to-use language selector</li>
              <li>Automatic detection of page language</li>
            </ul>
          </section>

          <section>
            <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
              How to Use
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Simply click on the language dropdown menu above and select your desired language.
              The entire page content will be translated instantly. You can switch between
              languages at any time.
            </p>
          </section>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Powered by Google Translate
        </div>
      </div>
    </div>
  );
}

