import React from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'pt', label: 'PT', flag: '🇵🇹' },
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
];

function LanguageSwitcher() {
    const { i18n } = useTranslation();

    return (
        <div className="flex gap-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => i18n.changeLanguage(lang.code)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${i18n.language.startsWith(lang.code)
                            ? 'bg-white shadow-sm text-primary'
                            : 'text-gray-400 hover:text-primary'
                        }`}
                >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                </button>
            ))}
        </div>
    );
}

export default LanguageSwitcher;
