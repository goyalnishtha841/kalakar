// frontend/src/contexts/LanguageContext.tsx
// import React, { createContext, useContext, useState, useEffect } from 'react';

// export type Language = 'en' | 'pa' | 'hi';

// interface LanguageContextType {
//   language: Language;
//   setLanguage: (lang: Language) => void;
//   t: (key: string) => string;
// }

// const translations: Record<Language, Record<string, string>> = {
//   en: {
//     // Navigation
//     'nav.signin': 'Sign In',
//     'nav.signIn': 'Sign In',
//     'nav.signup': 'Get Started',
//     'nav.logout': 'Logout',
//     'nav.dashboard': 'Dashboard',
//     'nav.studio': 'Studio',
    
//     // Landing Page
//     'landing.tagline': 'AI-Powered Content Creation for Artisans',
//     'landing.title1': 'Transform Your',
//     'landing.title2': 'Punjabi Descriptions',
//     'landing.title3': 'Into Professional',
//     'landing.title4': 'English Content',
//     'landing.description': 'Kalakaar AI empowers local artisans to create compelling social media content by translating their Punjabi product descriptions into professional English with engaging captions and optimized posts.',
//     'landing.startCreating': 'Start Creating',
    
//     // Badge texts
//     'badge.platform': 'NEW Platform',
//     'badge.free': 'FREE To Start',
//     'badge.powered': 'AI Powered',
    
//     // Home Page
//     'home.tagline': 'AI-Powered Content Creation for Artisans',
//     'home.hero.title1': 'Transform Your',
//     'home.hero.punjabi': 'Punjabi Descriptions',
//     'home.hero.title2': 'Into Professional',
//     'home.hero.english': 'English Content',
//     'home.hero.description': 'Kalakaar AI empowers local artisans to create compelling social media content by translating their Punjabi product descriptions into professional English with engaging captions and optimized posts.',
//     'home.cta.create': 'Start Creating',
//     'home.cta.signin': 'Sign In',
    
//     // Dashboard
//     'dashboard.welcome': 'Welcome to',
//     'dashboard.tagline': 'Transform Your Artisan Business',
//     'dashboard.description': 'Empowering local artisans to create compelling social media content by translating Punjabi product descriptions into professional English with engaging captions and optimized posts.',
//     'dashboard.cta.free': 'Start Creating Free',
    
//     // Features
//     'features.ai.title': 'AI-Powered Translation',
//     'features.ai.desc': 'Advanced AI translates your Punjabi descriptions into perfect, professional English instantly',
//     'features.multilang.title': 'Multi-Language Support',
//     'features.multilang.desc': 'Seamlessly work with Punjabi and English, bridging the language gap for your business',
//     'features.social.title': 'Social Media Optimization',
//     'features.social.desc': 'Generate engaging captions and posts optimized for maximum reach and engagement',
    
//     // How It Works
//     'howitworks.title': 'How It Works',
//     'howitworks.subtitle': 'Three simple steps to transform your product descriptions into professional content',
//     'howitworks.step1.title': 'Record Audio',
//     'howitworks.step1.desc': 'Describe your product in Punjabi using voice recording. Speak naturally and clearly.',
//     'howitworks.step2.title': 'Add Photo',
//     'howitworks.step2.desc': 'Upload a product photo to enhance your social media posts (optional).',
//     'howitworks.step3.title': 'Generate Content',
//     'howitworks.step3.desc': 'Get professional English content with engaging captions ready to share.',
    
//     // Studio
//     'studio.title': 'Content Creation Studio',
//     'studio.tagline': 'Advanced AI translates to perfect English',
//     'studio.hero.title': 'Create Your Content',
//     'studio.hero.subtitle': 'Transform your Punjabi product descriptions into professional English content in three simple steps',
//     'studio.step1.title': 'Step 1: Record Audio',
//     'studio.step1.desc': 'Describe your product in Punjabi. Speak naturally and clearly.',
//     'studio.step2.title': 'Step 2: Add Product Photo',
//     'studio.step2.desc': 'Upload a photo of your product for social media posts (Optional)',
//     'studio.step3.title': 'Step 3: Generate Content',
//     'studio.step3.desc': 'Transform your description into professional social media content',
//     'studio.recording': 'Recording in progress...',
//     'studio.clicktostart': 'Click below to start',
//     'studio.startrecording': 'Start Recording',
//     'studio.stoprecording': 'Stop',
//     'studio.punjabitext': 'Punjabi Text:',
//     'studio.translate': 'Translate to English',
//     'studio.translating': 'Translating...',
//     'studio.englishtranslation': 'English Translation:',
//     'studio.chooseimage': 'Choose Image',
//     'studio.generatecontent': 'Generate Content',
//     'studio.generating': 'Generating...',
//     'studio.generatedcontent': 'Generated Content',
//     'studio.copy': 'Copy',
//     'studio.download': 'Download',
//     'studio.share': 'Share',
//     'studio.error.recording': 'Error accessing microphone. Please check permissions.',
//     'studio.error.translation': 'Translation failed. Please try again.',
//     'studio.error.generation': 'Content generation failed. Please try again.',
    
//     // Sign In
//     'signin.welcomeBack': 'Welcome Back',
//     'signin.title': 'Sign In',
//     'signin.description': 'Enter your credentials to access your account',
//     'signin.email': 'Email Address',
//     'signin.password': 'Password',
//     'signin.rememberMe': 'Remember me',
//     'signin.forgotPassword': 'Forgot Password?',
//     'signin.noAccount': "Don't have an account?",
//     'signin.signUpHere': 'Sign up here',
//   },
//   pa: {
//     // Navigation
//     'nav.signin': 'ਸਾਈਨ ਇਨ',
//     'nav.signIn': 'ਸਾਈਨ ਇਨ',
//     'nav.signup': 'ਸ਼ੁਰੂ ਕਰੋ',
//     'nav.logout': 'ਲੌਗਆਊਟ',
//     'nav.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
//     'nav.studio': 'ਸਟੂਡੀਓ',
    
//     // Landing Page
//     'landing.tagline': 'ਕਾਰੀਗਰਾਂ ਲਈ AI-ਸੰਚਾਲਿਤ ਸਮੱਗਰੀ ਨਿਰਮਾਣ',
//     'landing.title1': 'ਆਪਣੇ',
//     'landing.title2': 'ਪੰਜਾਬੀ ਵਰਣਨਾਂ',
//     'landing.title3': 'ਨੂੰ ਪੇਸ਼ੇਵਰ',
//     'landing.title4': 'ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
//     'landing.description': 'ਕਲਾਕਾਰ AI ਸਥਾਨਕ ਕਾਰੀਗਰਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਕੇ ਦਿਲਚਸਪ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਬਣਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦਾ ਹੈ।',
//     'landing.startCreating': 'ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ',
    
//     // Badge texts
//     'badge.platform': 'ਨਵਾਂ ਪਲੇਟਫਾਰਮ',
//     'badge.free': 'ਮੁਫ਼ਤ ਸ਼ੁਰੂਆਤ',
//     'badge.powered': 'AI ਸੰਚਾਲਿਤ',
    
//     // Home Page
//     'home.tagline': 'ਕਾਰੀਗਰਾਂ ਲਈ AI-ਸੰਚਾਲਿਤ ਸਮੱਗਰੀ ਨਿਰਮਾਣ',
//     'home.hero.title1': 'ਆਪਣੇ',
//     'home.hero.punjabi': 'ਪੰਜਾਬੀ ਵਰਣਨਾਂ',
//     'home.hero.title2': 'ਨੂੰ ਪੇਸ਼ੇਵਰ',
//     'home.hero.english': 'ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ',
//     'home.hero.description': 'ਕਲਾਕਾਰ AI ਸਥਾਨਕ ਕਾਰੀਗਰਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਕੇ ਦਿਲਚਸਪ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਬਣਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦਾ ਹੈ।',
//     'home.cta.create': 'ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ',
//     'home.cta.signin': 'ਸਾਈਨ ਇਨ',
    
//     // Dashboard
//     'dashboard.welcome': 'ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
//     'dashboard.tagline': 'ਆਪਣੇ ਕਾਰੀਗਰ ਕਾਰੋਬਾਰ ਨੂੰ ਬਦਲੋ',
//     'dashboard.description': 'ਸਥਾਨਕ ਕਾਰੀਗਰਾਂ ਨੂੰ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਕੇ ਦਿਲਚਸਪ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਬਣਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦੇਣਾ।',
//     'dashboard.cta.free': 'ਮੁਫ਼ਤ ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ',
    
//     // Features
//     'features.ai.title': 'AI-ਸੰਚਾਲਿਤ ਅਨੁਵਾਦ',
//     'features.ai.desc': 'ਉੱਨਤ AI ਤੁਹਾਡੇ ਪੰਜਾਬੀ ਵਰਣਨਾਂ ਨੂੰ ਤੁਰੰਤ ਸੰਪੂਰਨ, ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਦਾ ਹੈ',
//     'features.multilang.title': 'ਬਹੁ-ਭਾਸ਼ਾ ਸਹਾਇਤਾ',
//     'features.multilang.desc': 'ਪੰਜਾਬੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਕੰਮ ਕਰੋ, ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਲਈ ਭਾਸ਼ਾ ਦੇ ਪਾੜੇ ਨੂੰ ਪੂਰਾ ਕਰੋ',
//     'features.social.title': 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਅਨੁਕੂਲਨ',
//     'features.social.desc': 'ਵੱਧ ਤੋਂ ਵੱਧ ਪਹੁੰਚ ਅਤੇ ਸ਼ਮੂਲੀਅਤ ਲਈ ਅਨੁਕੂਲਿਤ ਦਿਲਚਸਪ ਕੈਪਸ਼ਨ ਅਤੇ ਪੋਸਟਾਂ ਬਣਾਓ',
    
//     // How It Works
//     'howitworks.title': 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
//     'howitworks.subtitle': 'ਤੁਹਾਡੇ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਤਿੰਨ ਸਧਾਰਨ ਕਦਮ',
//     'howitworks.step1.title': 'ਆਡੀਓ ਰਿਕਾਰਡ ਕਰੋ',
//     'howitworks.step1.desc': 'ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੰਜਾਬੀ ਵਿੱਚ ਆਪਣੇ ਉਤਪਾਦ ਦਾ ਵਰਣਨ ਕਰੋ। ਸੁਭਾਵਿਕ ਅਤੇ ਸਪੱਸ਼ਟ ਬੋਲੋ।',
//     'howitworks.step2.title': 'ਫੋਟੋ ਸ਼ਾਮਲ ਕਰੋ',
//     'howitworks.step2.desc': 'ਆਪਣੀਆਂ ਸੋਸ਼ਲ ਮੀਡੀਆ ਪੋਸਟਾਂ ਨੂੰ ਵਧਾਉਣ ਲਈ ਉਤਪਾਦ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ (ਵਿਕਲਪਿਕ)।',
//     'howitworks.step3.title': 'ਸਮੱਗਰੀ ਬਣਾਓ',
//     'howitworks.step3.desc': 'ਸਾਂਝਾ ਕਰਨ ਲਈ ਤਿਆਰ ਦਿਲਚਸਪ ਕੈਪਸ਼ਨਾਂ ਦੇ ਨਾਲ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।',
    
//     // Studio
//     'studio.title': 'ਸਮੱਗਰੀ ਨਿਰਮਾਣ ਸਟੂਡੀਓ',
//     'studio.tagline': 'ਉੱਨਤ AI ਸੰਪੂਰਨ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਦਾ ਹੈ',
//     'studio.hero.title': 'ਆਪਣੀ ਸਮੱਗਰੀ ਬਣਾਓ',
//     'studio.hero.subtitle': 'ਤਿੰਨ ਸਧਾਰਨ ਕਦਮਾਂ ਵਿੱਚ ਆਪਣੇ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
//     'studio.step1.title': 'ਕਦਮ 1: ਆਡੀਓ ਰਿਕਾਰਡ ਕਰੋ',
//     'studio.step1.desc': 'ਪੰਜਾਬੀ ਵਿੱਚ ਆਪਣੇ ਉਤਪਾਦ ਦਾ ਵਰਣਨ ਕਰੋ। ਸੁਭਾਵਿਕ ਅਤੇ ਸਪੱਸ਼ਟ ਬੋਲੋ।',
//     'studio.step2.title': 'ਕਦਮ 2: ਉਤਪਾਦ ਫੋਟੋ ਸ਼ਾਮਲ ਕਰੋ',
//     'studio.step2.desc': 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਪੋਸਟਾਂ ਲਈ ਆਪਣੇ ਉਤਪਾਦ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ (ਵਿਕਲਪਿਕ)',
//     'studio.step3.title': 'ਕਦਮ 3: ਸਮੱਗਰੀ ਬਣਾਓ',
//     'studio.step3.desc': 'ਆਪਣੇ ਵਰਣਨ ਨੂੰ ਪੇਸ਼ੇਵਰ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
//     'studio.recording': 'ਰਿਕਾਰਡਿੰਗ ਜਾਰੀ ਹੈ...',
//     'studio.clicktostart': 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਕਲਿੱਕ ਕਰੋ',
//     'studio.startrecording': 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਕਰੋ',
//     'studio.stoprecording': 'ਰੋਕੋ',
//     'studio.punjabitext': 'ਪੰਜਾਬੀ ਟੈਕਸਟ:',
//     'studio.translate': 'ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੋ',
//     'studio.translating': 'ਅਨੁਵਾਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
//     'studio.englishtranslation': 'ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ:',
//     'studio.chooseimage': 'ਚਿੱਤਰ ਚੁਣੋ',
//     'studio.generatecontent': 'ਸਮੱਗਰੀ ਬਣਾਓ',
//     'studio.generating': 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
//     'studio.generatedcontent': 'ਬਣਾਈ ਗਈ ਸਮੱਗਰੀ',
//     'studio.copy': 'ਕਾਪੀ ਕਰੋ',
//     'studio.download': 'ਡਾਊਨਲੋਡ ਕਰੋ',
//     'studio.share': 'ਸਾਂਝਾ ਕਰੋ',
//     'studio.error.recording': 'ਮਾਈਕ੍ਰੋਫੋਨ ਤੱਕ ਪਹੁੰਚ ਵਿੱਚ ਗਲਤੀ। ਕਿਰਪਾ ਕਰਕੇ ਇਜਾਜ਼ਤਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
//     'studio.error.translation': 'ਅਨੁਵਾਦ ਅਸਫਲ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
//     'studio.error.generation': 'ਸਮੱਗਰੀ ਨਿਰਮਾਣ ਅਸਫਲ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    
//     // Sign In
//     'signin.welcomeBack': 'ਵਾਪਸ ਆਇਆ ਨੂੰ',
//     'signin.title': 'ਸਾਈਨ ਇਨ',
//     'signin.description': 'ਆਪਣੇ ਖਾਤੇ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਆਪਣੀਆਂ ਪ੍ਰਮਾਣ ਪੱਤਰ ਦਰਜ ਕਰੋ',
//     'signin.email': 'ਈਮੇਲ ਪਤਾ',
//     'signin.password': 'ਪਾਸਵਰਡ',
//     'signin.rememberMe': 'ਮੈਨੂੰ ਯਾਦ ਰੱਖੋ',
//     'signin.forgotPassword': 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
//     'signin.noAccount': 'ਕੋਈ ਖਾਤਾ ਨਹੀਂ ਹੈ?',
//     'signin.signUpHere': 'ਇੱਥੇ ਸਾਈਨ ਅੱਪ ਕਰੋ',
//   },
//   hi: {
//     // Navigation
//     'nav.signin': 'साइन इन करें',
//     'nav.signIn': 'साइन इन करें',
//     'nav.signup': 'शुरू करें',
//     'nav.logout': 'लॉगआउट',
//     'nav.dashboard': 'डैशबोर्ड',
//     'nav.studio': 'स्टूडियो',
    
//     // Landing Page
//     'landing.tagline': 'कारीगरों के लिए AI-संचालित सामग्री निर्माण',
//     'landing.title1': 'अपने',
//     'landing.title2': 'पंजाबी विवरण',
//     'landing.title3': 'को पेशेवर',
//     'landing.title4': 'अंग्रेजी सामग्री में बदलें',
//     'landing.description': 'कलाकार AI स्थानीय कारीगरों को उनके पंजाबी उत्पाद विवरणों का पेशेवर अंग्रेजी में अनुवाद करके आकर्षक सोशल मीडिया सामग्री बनाने की शक्ति देता है।',
//     'landing.startCreating': 'बनाना शुरू करें',
    
//     // Badge texts
//     'badge.platform': 'नया प्लेटफ़ॉर्म',
//     'badge.free': 'मुफ्त शुरुआत',
//     'badge.powered': 'AI संचालित',
    
//     // Home Page
//     'home.tagline': 'कारीगरों के लिए AI-संचालित सामग्री निर्माण',
//     'home.hero.title1': 'अपने',
//     'home.hero.punjabi': 'पंजाबी विवरण',
//     'home.hero.title2': 'को पेशेवर',
//     'home.hero.english': 'अंग्रेजी सामग्री में बदलें',
//     'home.hero.description': 'कलाकार AI स्थानीय कारीगरों को उनके पंजाबी उत्पाद विवरणों का पेशेवर अंग्रेजी में अनुवाद करके आकर्षक सोशल मीडिया सामग्री बनाने की शक्ति देता है।',
//     'home.cta.create': 'बनाना शुरू करें',
//     'home.cta.signin': 'साइन इन करें',
    
//     // Dashboard
//     'dashboard.welcome': 'में आपका स्वागत है',
//     'dashboard.tagline': 'अपने कारीगर व्यवसाय को बदलें',
//     'dashboard.description': 'स्थानीय कारीगरों को पंजाबी उत्पाद विवरणों को पेशेवर अंग्रेजी में अनुवाद करके आकर्षक सोशल मीडिया सामग्री बनाने की शक्ति देना।',
//     'dashboard.cta.free': 'मुफ्त में बनाना शुरू करें',
    
//     // Features
//     'features.ai.title': 'AI-संचालित अनुवाद',
//     'features.ai.desc': 'उन्नत AI आपके पंजाबी विवरणों को तुरंत पूर्ण, पेशेवर अंग्रेजी में अनुवाद करता है',
//     'features.multilang.title': 'बहु-भाषा समर्थन',
//     'features.multilang.desc': 'पंजाबी और अंग्रेजी के साथ आसानी से काम करें, अपने व्यवसाय के लिए भाषा की खाई को पाटें',
//     'features.social.title': 'सोशल मीडिया अनुकूलन',
//     'features.social.desc': 'अधिकतम पहुंच और जुड़ाव के लिए अनुकूलित आकर्षक कैप्शन और पोस्ट बनाएं',
    
//     // How It Works
//     'howitworks.title': 'यह कैसे काम करता है',
//     'howitworks.subtitle': 'आपके उत्पाद विवरणों को पेशेवर सामग्री में बदलने के लिए तीन सरल कदम',
//     'howitworks.step1.title': 'ऑडियो रिकॉर्ड करें',
//     'howitworks.step1.desc': 'वॉयस रिकॉर्डिंग का उपयोग करके पंजाबी में अपने उत्पाद का वर्णन करें। स्वाभाविक और स्पष्ट रूप से बोलें।',
//     'howitworks.step2.title': 'फोटो जोड़ें',
//     'howitworks.step2.desc': 'अपने सोशल मीडिया पोस्ट को बेहतर बनाने के लिए उत्पाद की फोटो अपलोड करें (वैकल्पिक)।',
//     'howitworks.step3.title': 'सामग्री बनाएं',
//     'howitworks.step3.desc': 'साझा करने के लिए तैयार आकर्षक कैप्शन के साथ पेशेवर अंग्रेजी सामग्री प्राप्त करें।',
    
//     // Studio
//     'studio.title': 'सामग्री निर्माण स्टूडियो',
//     'studio.tagline': 'उन्नत AI पूर्ण अंग्रेजी में अनुवाद करता है',
//     'studio.hero.title': 'अपनी सामग्री बनाएं',
//     'studio.hero.subtitle': 'तीन सरल चरणों में अपने पंजाबी उत्पाद विवरणों को पेशेवर अंग्रेजी सामग्री में बदलें',
//     'studio.step1.title': 'चरण 1: ऑडियो रिकॉर्ड करें',
//     'studio.step1.desc': 'पंजाबी में अपने उत्पाद का वर्णन करें। स्वाभाविक और स्पष्ट रूप से बोलें।',
//     'studio.step2.title': 'चरण 2: उत्पाद फोटो जोड़ें',
//     'studio.step2.desc': 'सोशल मीडिया पोस्ट के लिए अपने उत्पाद की फोटो अपलोड करें (वैकल्पिक)',
//     'studio.step3.title': 'चरण 3: सामग्री बनाएं',
//     'studio.step3.desc': 'अपने विवरण को पेशेवर सोशल मीडिया सामग्री में बदलें',
//     'studio.recording': 'रिकॉर्डिंग जारी है...',
//     'studio.clicktostart': 'शुरू करने के लिए नीचे क्लिक करें',
//     'studio.startrecording': 'रिकॉर्डिंग शुरू करें',
//     'studio.stoprecording': 'रोकें',
//     'studio.punjabitext': 'पंजाबी पाठ:',
//     'studio.translate': 'अंग्रेजी में अनुवाद करें',
//     'studio.translating': 'अनुवाद किया जा रहा है...',
//     'studio.englishtranslation': 'अंग्रेजी अनुवाद:',
//     'studio.chooseimage': 'चित्र चुनें',
//     'studio.generatecontent': 'सामग्री बनाएं',
//     'studio.generating': 'बनाया जा रहा है...',
//     'studio.generatedcontent': 'बनाई गई सामग्री',
//     'studio.copy': 'कॉपी करें',
//     'studio.download': 'डाउनलोड करें',
//     'studio.share': 'साझा करें',
//     'studio.error.recording': 'माइक्रोफोन तक पहुंच में त्रुटि। कृपया अनुमतियां जांचें।',
//     'studio.error.translation': 'अनुवाद विफल रहा। कृपया पुनः प्रयास करें।',
//     'studio.error.generation': 'सामग्री निर्माण विफल रहा। कृपया पुनः प्रयास करें।',
    
//     // Sign In
//     'signin.welcomeBack': 'वापसी पर स्वागत है',
//     'signin.title': 'साइन इन करें',
//     'signin.description': 'अपने खाते तक पहुंचने के लिए अपनी साख दर्ज करें',
//     'signin.email': 'ईमेल पता',
//     'signin.password': 'पासवर्ड',
//     'signin.rememberMe': 'मुझे याद रखें',
//     'signin.forgotPassword': 'पासवर्ड भूल गए?',
//     'signin.noAccount': 'कोई खाता नहीं है?',
//     'signin.signUpHere': 'यहाँ साइन अप करें',

    
    
//   },
// };

// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [language, setLanguageState] = useState<Language>(() => {
//     // Get language from localStorage or default to 'en'
//     const savedLanguage = localStorage.getItem('language') as Language;
//     return savedLanguage || 'en';
//   });

//   useEffect(() => {
//     // Save language to localStorage whenever it changes
//     localStorage.setItem('language', language);
//   }, [language]);

//   const setLanguage = (lang: Language) => {
//     setLanguageState(lang);
//   };

//   const t = (key: string): string => {
//     return translations[language][key] || key;
//   };

//   return (
//     <LanguageContext.Provider value={{ language, setLanguage, t }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };

// export const useLanguage = () => {
//   const context = useContext(LanguageContext);
//   if (context === undefined) {
//     throw new Error('useLanguage must be used within a LanguageProvider');
//   }
//   return context;
// };

// frontend/src/contexts/LanguageContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'pa' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.signin': 'Sign In',
    'nav.signIn': 'Sign In',
    'nav.signup': 'Get Started',
    'nav.logout': 'Logout',
    'nav.dashboard': 'Dashboard',
    'nav.studio': 'Studio',
    'nav.backToHome': 'Back to Home',
    'nav.shareContent':"Share",
    
    // Landing Page
    'landing.tagline': 'AI-Powered Content Creation for Artisans',
    'landing.title1': 'Transform Your',
    'landing.title2': 'Punjabi Descriptions',
    'landing.title3': 'Into Professional',
    'landing.title4': 'English Content',
    'landing.description': 'Kalakaar AI empowers local artisans to create compelling social media content by translating their Punjabi product descriptions into professional English with engaging captions and optimized posts.',
    'landing.startCreating': 'Start Creating',
    
    // Badge texts
    'badge.platform': 'NEW Platform',
    'badge.free': 'FREE To Start',
    'badge.powered': 'AI Powered',
    
    // Dashboard
    'dashboard.welcome': 'Welcome to',
    'dashboard.tagline': 'Transform Your Artisan Business',
    'dashboard.title':'Kalakar AI',
    'dashboard.description': 'Empowering local artisans to create compelling social media content by translating Punjabi product descriptions into professional English with engaging captions and optimized posts.',
    'dashboard.cta.free': 'Start Creating Free',
    'dashboard.cta.title': 'Ready to Transform Your Business?',
    'dashboard.cta.subtitle': 'Join thousands of artisans who are already using AI to create compelling content and grow their businesses.',
    'dashboard.stats.artisans': 'Active Artisans',
    'dashboard.stats.content': 'Content Generated',
    'dashboard.stats.free': 'Free to Start',
    
    // Features
    'features.ai.title': 'AI-Powered Translation',
    'features.ai.desc': 'Advanced AI translates your Punjabi descriptions into perfect, professional English instantly',
    'features.multilang.title': 'Multi-Language Support',
    'features.multilang.desc': 'Seamlessly work with Punjabi and English, bridging the language gap for your business',
    'features.social.title': 'Social Media Optimization',
    'features.social.desc': 'Generate engaging captions and posts optimized for maximum reach and engagement',
    
    // How It Works
    'howitworks.title': 'How It Works',
    'howitworks.subtitle': 'Three simple steps to transform your product descriptions into professional content',
    'howitworks.step1.title': 'Record Audio',
    'howitworks.step1.desc': 'Describe your product in Punjabi using voice recording. Speak naturally and clearly.',
    'howitworks.step2.title': 'Add Photo',
    'howitworks.step2.desc': 'Upload a product photo to enhance your social media posts (optional).',
    'howitworks.step3.title': 'Generate Content',
    'howitworks.step3.desc': 'Get professional English content with engaging captions ready to share.',
    
    // Studio
    'studio.title': 'Content Creation Studio',
    'studio.tagline': 'Advanced AI translates to perfect English',
    'studio.hero.title': 'Create Your Content',
    'studio.hero.subtitle': 'Transform your Punjabi product descriptions into professional English content in three simple steps',
    'studio.step1.title': 'Step 1: Record Audio',
    'studio.step1.desc': 'Describe your product in Punjabi. Speak naturally and clearly.',
    'studio.step2.title': 'Step 2: Add Product Photo',
    'studio.step2.desc': 'Upload a photo of your product for social media posts (Optional)',
    'studio.step3.title': 'Step 3: Generate Content',
    'studio.step3.desc': 'Transform your description into professional social media content',
    'studio.recording': 'Recording in progress...',
    'studio.clicktostart': 'Click below to start',
    'studio.startrecording': 'Start Recording',
    'studio.stoprecording': 'Stop',
    'studio.punjabitext': '📝 Punjabi Text:',
    'studio.translate': 'Translate to English',
    'studio.translating': 'Translating...',
    'studio.englishtranslation': '🌐 English Translation:',
    'studio.chooseimage': 'Choose Image',
    'studio.generatecontent': '✨ Generate Content',
    'studio.generating': 'Generating...',
    'studio.generatedcontent': 'Generated Content',
    'studio.copy': 'Copy',
    'studio.download': 'Download',
    'studio.share': 'Share',
    'studio.noImage': 'No file selected',
    'studio.error.recording': 'Error accessing microphone. Please check permissions.',
    'studio.error.translation': 'Translation failed. Please try again.',
    'studio.error.generation': 'Content generation failed. Please try again.',
    'studio.error.noAudio': 'Please record audio first',
    'studio.error.noTranslation': 'Please translate your audio first',
    'studio.error.shortRecording': 'Recording is too short. Please record for at least 1 second.',
    'studio.error.transcription': 'Failed to transcribe audio',
    'studio.error.connection': 'Failed to connect to server. Make sure backend is running.',
    'studio.error.imageUpload': 'Failed to upload image',
    'studio.toast.recordingStarted': 'Recording started!',
    'studio.toast.transcribing': 'Recording stopped. Transcribing...',
    'studio.toast.transcribed': 'Audio transcribed successfully!',
    'studio.toast.translated': 'Translation completed!',
    'studio.toast.imageUploaded': 'Image uploaded successfully!',
    'studio.toast.generating': 'Generating content...',
    'studio.toast.generated': 'Content generated successfully!',
    'studio.toast.logout': 'Logged out successfully',
    'studio.toast.copied': 'Copied to clipboard!',
    
    // Sign In
    'signin.welcomeBack': 'Welcome back, Artisan!',
    'signin.title': 'Sign In',
    'signin.description': 'Access your artisan dashboard and continue creating amazing content',
    'signin.email': 'Email Address',
    'signin.password': 'Password',
    'signin.rememberMe': 'Remember me',
    'signin.forgotPassword': 'Forgot Password?',
    'signin.noAccount': "Don't have an account?",
    'signin.signUpHere': 'Sign up here',
    
    // Sign Up
    'signup.firstName': 'First Name',
    'signup.lastName': 'Last Name',
    'signup.phone': 'Phone Number',
    'signup.email': 'Email Address',
    'signup.password': 'Password',
    'signup.location': 'Location',
    'signup.subtitle':'Join the artisan community',
    'signup.title':'Create Account',
    'signup.description':'Start your journey as a digital artisan with AI-powered content creation',
    'signup.alreadyHaveAccount':'Already have an account?',
    'signup.signInHere':'Sign in here',
    'signup.craftType': 'Craft Type',
    'signup.confirmPassword': 'Confirm Password',
    'signup.createAccount': 'Create Account',
    // 'signup.haveAccount': 'Already have an account?',
    'signup.joinCommunity': 'Join the Artisan Community',
    'signup.feature.support': 'Community support',
    'signup.firstNamePlaceholder': 'Enter first name',
    'signup.lastNamePlaceholder': 'Enter last name',
    'signup.emailPlaceholder': 'Enter your email',
    'signup.phonePlaceholder': 'Enter your phone number',
    'signup.locationPlaceholder': 'City, State, Country',
    'signup.craftTypePlaceholder': 'Select your craft type',
    'signup.passwordPlaceholder': 'Create a password',
    'signup.confirmPasswordPlaceholder': 'Confirm your password',
    'signup.craft.jewelry': 'Jewelry',
    'signup.craft.textiles': 'Textiles',
    'signup.craft.pottery': 'Pottery',
    'signup.craft.woodwork': 'Woodwork',
    'signup.craft.metalwork': 'Metalwork',
    'signup.craft.other': 'Other',
    'signup.journey':'Start Your Artisan Journey',
    'signup.journeyDesc':'Join thousands of artisans who are already using AI to create compelling content and grow their businesses',
    'signup.feature1': 'Free AI content generation',
    'signup.feature2': 'Multi-language support',
    'signup.feature3': 'Social media optimization',
    'signup.feature4': 'Community Support',
    
    // Footer
    'footer.copyright': '© 2025 Kalakaar AI. Empowering artisans with AI-powered content creation.',
  },
  pa: {
    // Navigation
    'nav.signin': 'ਸਾਈਨ ਇਨ',
    'nav.signIn': 'ਸਾਈਨ ਇਨ',
    'nav.signup': 'ਸ਼ੁਰੂ ਕਰੋ',
    'nav.logout': 'ਲੌਗਆਉਟ',
    'nav.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'nav.studio': 'ਸਟੂਡੀਓ',
    'nav.backToHome': 'ਘਰ ਵਾਪਸ',
    'nav.shareContent':"ਸਾਂਝਾ ਕਰੋ",
    
    // Landing Page
    'landing.tagline': 'ਕਾਰੀਗਰਾਂ ਲਈ AI-ਸੰਚਾਲਿਤ ਸਮੱਗਰੀ ਨਿਰਮਾਣ',
    'landing.title1': 'ਆਪਣੇ',
    'landing.title2': 'ਪੰਜਾਬੀ ਵਰਣਨਾਂ',
    'landing.title3': 'ਨੂੰ ਪੇਸ਼ੇਵਰ',
    'landing.title4': 'ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
    'landing.description': 'ਕਲਾਕਾਰ AI ਸਥਾਨਕ ਕਾਰੀਗਰਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਕੇ ਦਿਲਚਸਪ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਬਣਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦਾ ਹੈ।',
    'landing.startCreating': 'ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ',
    
    // Badge texts
    'badge.platform': 'ਨਵਾਂ ਪਲੇਟਫਾਰਮ',
    'badge.free': 'ਮੁਫ਼ਤ ਸ਼ੁਰੂਆਤ',
    'badge.powered': 'AI ਸੰਚਾਲਿਤ',
    
    // Dashboard
    'dashboard.welcome': 'ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
    'dashboard.tagline': 'ਆਪਣੇ ਕਾਰੀਗਰ ਕਾਰੋਬਾਰ ਨੂੰ ਬਦਲੋ',
    'dashboard.description': 'ਸਥਾਨਕ ਕਾਰੀਗਰਾਂ ਨੂੰ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਕੇ ਦਿਲਚਸਪ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਬਣਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦੇਣਾ।',
    'dashboard.cta.free': 'ਮੁਫ਼ਤ ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ',
    'dashboard.cta.title': 'ਆਪਣੇ ਕਾਰੋਬਾਰ ਨੂੰ ਬਦਲਣ ਲਈ ਤਿਆਰ ਹੋ?',
    'dashboard.cta.subtitle': 'ਹਜ਼ਾਰਾਂ ਕਾਰੀਗਰਾਂ ਨਾਲ ਸ਼ਾਮਲ ਹੋਵੋ ਜੋ ਪਹਿਲਾਂ ਹੀ ਆਪਣੇ ਕਾਰੋਬਾਰ ਨੂੰ ਵਧਾਉਣ ਲਈ AI ਦੀ ਵਰਤੋਂ ਕਰ ਰਹੇ ਹਨ।',
    'dashboard.stats.artisans': 'ਸਰਗਰਮ ਕਾਰੀਗਰ',
    'dashboard.stats.content': 'ਸਮੱਗਰੀ ਬਣਾਈ',
    'dashboard.title':'ਕਲਾਕਾਰ AI',
    'dashboard.stats.free': 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਮੁਫ਼ਤ',
    
    // Features
    'features.ai.title': 'AI-ਸੰਚਾਲਿਤ ਅਨੁਵਾਦ',
    'features.ai.desc': 'ਉੱਨਤ AI ਤੁਹਾਡੇ ਪੰਜਾਬੀ ਵਰਣਨਾਂ ਨੂੰ ਤੁਰੰਤ ਸੰਪੂਰਨ, ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਦਾ ਹੈ',
    'features.multilang.title': 'ਬਹੁ-ਭਾਸ਼ਾ ਸਹਾਇਤਾ',
    'features.multilang.desc': 'ਪੰਜਾਬੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਕੰਮ ਕਰੋ, ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਲਈ ਭਾਸ਼ਾ ਦੇ ਪਾੜੇ ਨੂੰ ਪੂਰਾ ਕਰੋ',
    'features.social.title': 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਅਨੁਕੂਲਨ',
    'features.social.desc': 'ਵੱਧ ਤੋਂ ਵੱਧ ਪਹੁੰਚ ਅਤੇ ਸ਼ਮੂਲੀਅਤ ਲਈ ਅਨੁਕੂਲਿਤ ਦਿਲਚਸਪ ਕੈਪਸ਼ਨ ਅਤੇ ਪੋਸਟਾਂ ਬਣਾਓ',
    
    // How It Works
    'howitworks.title': 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
    'howitworks.subtitle': 'ਤੁਹਾਡੇ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਤਿੰਨ ਸਧਾਰਨ ਕਦਮ',
    'howitworks.step1.title': 'ਆਡੀਓ ਰਿਕਾਰਡ ਕਰੋ',
    'howitworks.step1.desc': 'ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੰਜਾਬੀ ਵਿੱਚ ਆਪਣੇ ਉਤਪਾਦ ਦਾ ਵਰਣਨ ਕਰੋ। ਸੁਭਾਵਿਕ ਅਤੇ ਸਪੱਸ਼ਟ ਬੋਲੋ।',
    'howitworks.step2.title': 'ਫੋਟੋ ਸ਼ਾਮਲ ਕਰੋ',
    'howitworks.step2.desc': 'ਆਪਣੀਆਂ ਸੋਸ਼ਲ ਮੀਡੀਆ ਪੋਸਟਾਂ ਨੂੰ ਵਧਾਉਣ ਲਈ ਉਤਪਾਦ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ (ਵਿਕਲਪਿਕ)।',
    'howitworks.step3.title': 'ਸਮੱਗਰੀ ਬਣਾਓ',
    'howitworks.step3.desc': 'ਸਾਂਝਾ ਕਰਨ ਲਈ ਤਿਆਰ ਦਿਲਚਸਪ ਕੈਪਸ਼ਨਾਂ ਦੇ ਨਾਲ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।',
    
    // Studio
    'studio.title': 'ਸਮੱਗਰੀ ਨਿਰਮਾਣ ਸਟੂਡੀਓ',
    'studio.tagline': 'ਉੱਨਤ AI ਸੰਪੂਰਨ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰਦਾ ਹੈ',
    'studio.hero.title': 'ਆਪਣੀ ਸਮੱਗਰੀ ਬਣਾਓ',
    'studio.hero.subtitle': 'ਤਿੰਨ ਸਧਾਰਨ ਕਦਮਾਂ ਵਿੱਚ ਆਪਣੇ ਪੰਜਾਬੀ ਉਤਪਾਦ ਵਰਣਨਾਂ ਨੂੰ ਪੇਸ਼ੇਵਰ ਅੰਗਰੇਜ਼ੀ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
    'studio.step1.title': 'ਕਦਮ 1: ਆਡੀਓ ਰਿਕਾਰਡ ਕਰੋ',
    'studio.step1.desc': 'ਪੰਜਾਬੀ ਵਿੱਚ ਆਪਣੇ ਉਤਪਾਦ ਦਾ ਵਰਣਨ ਕਰੋ। ਸੁਭਾਵਿਕ ਅਤੇ ਸਪੱਸ਼ਟ ਬੋਲੋ।',
    'studio.step2.title': 'ਕਦਮ 2: ਉਤਪਾਦ ਫੋਟੋ ਸ਼ਾਮਲ ਕਰੋ',
    'studio.step2.desc': 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਪੋਸਟਾਂ ਲਈ ਆਪਣੇ ਉਤਪਾਦ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ (ਵਿਕਲਪਿਕ)',
    'studio.step3.title': 'ਕਦਮ 3: ਸਮੱਗਰੀ ਬਣਾਓ',
    'studio.step3.desc': 'ਆਪਣੇ ਵਰਣਨ ਨੂੰ ਪੇਸ਼ੇਵਰ ਸੋਸ਼ਲ ਮੀਡੀਆ ਸਮੱਗਰੀ ਵਿੱਚ ਬਦਲੋ',
    'studio.recording': 'ਰਿਕਾਰਡਿੰਗ ਜਾਰੀ ਹੈ...',
    'studio.clicktostart': 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਕਲਿੱਕ ਕਰੋ',
    'studio.startrecording': 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਕਰੋ',
    'studio.stoprecording': 'ਰੋਕੋ',
    'studio.punjabitext': '📝 ਪੰਜਾਬੀ ਟੈਕਸਟ:',
    'studio.translate': 'ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੋ',
    'studio.translating': 'ਅਨੁਵਾਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    'studio.englishtranslation': '🌐 ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ:',
    'studio.chooseimage': 'ਚਿੱਤਰ ਚੁਣੋ',
    'studio.generatecontent': '✨ ਸਮੱਗਰੀ ਬਣਾਓ',
    'studio.generating': 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    'studio.generatedcontent': 'ਬਣਾਈ ਗਈ ਸਮੱਗਰੀ',
    'studio.copy': 'ਕਾਪੀ ਕਰੋ',
    'studio.download': 'ਡਾਊਨਲੋਡ ਕਰੋ',
    'studio.share': 'ਸਾਂਝਾ ਕਰੋ',
    'studio.noImage': 'ਕੋਈ ਫਾਈਲ ਚੁਣੀ ਨਹੀਂ',
    'studio.error.recording': 'ਮਾਈਕ੍ਰੋਫੋਨ ਤੱਕ ਪਹੁੰਚ ਵਿੱਚ ਗਲਤੀ। ਕਿਰਪਾ ਕਰਕੇ ਇਜਾਜ਼ਤਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
    'studio.error.translation': 'ਅਨੁਵਾਦ ਅਸਫਲ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    'studio.error.generation': 'ਸਮੱਗਰੀ ਨਿਰਮਾਣ ਅਸਫਲ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    'studio.error.noAudio': 'ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਆਡੀਓ ਰਿਕਾਰਡ ਕਰੋ',
    'studio.error.noTranslation': 'ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਆਪਣੇ ਆਡੀਓ ਦਾ ਅਨੁਵਾਦ ਕਰੋ',
    'studio.error.shortRecording': 'ਰਿਕਾਰਡਿੰਗ ਬਹੁਤ ਛੋਟੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ 1 ਸਕਿੰਟ ਲਈ ਰਿਕਾਰਡ ਕਰੋ।',
    'studio.error.transcription': 'ਆਡੀਓ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    'studio.error.connection': 'ਸਰਵਰ ਨਾਲ ਜੁੜਨ ਵਿੱਚ ਅਸਫਲ।',
    'studio.error.imageUpload': 'ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    'studio.toast.recordingStarted': 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਹੋਈ!',
    'studio.toast.transcribing': 'ਰਿਕਾਰਡਿੰਗ ਰੁਕੀ। ਲਿਖਤ ਵਿੱਚ ਬਦਲੀ ਜਾ ਰਹੀ...',
    'studio.toast.transcribed': 'ਆਡੀਓ ਸਫਲਤਾਪੂਰਵਕ ਲਿਖਤ ਵਿੱਚ ਬਦਲੀ!',
    'studio.toast.translated': 'ਅਨੁਵਾਦ ਪੂਰਾ ਹੋਇਆ!',
    'studio.toast.imageUploaded': 'ਚਿੱਤਰ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਲੋਡ ਹੋਇਆ!',
    'studio.toast.generating': 'ਸਮੱਗਰੀ ਬਣਾਈ ਜਾ ਰਹੀ ਹੈ...',
    'studio.toast.generated': 'ਸਮੱਗਰੀ ਸਫਲਤਾਪੂਰਵਕ ਬਣਾਈ!',
    'studio.toast.logout': 'ਸਫਲਤਾਪੂਰਵਕ ਲੌਗਆਉਟ',
    'studio.toast.copied': 'ਕਲਿੱਪਬੋਰਡ ਵਿੱਚ ਕਾਪੀ ਕੀਤਾ!',
    
    // Sign In
    'signin.welcomeBack': 'ਵਾਪਸ ਆਇਆ ਨੂੰ',
    'signin.title': 'ਸਾਈਨ ਇਨ',
    'signin.description': 'ਆਪਣੇ ਖਾਤੇ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਆਪਣੀਆਂ ਪ੍ਰਮਾਣ ਪੱਤਰ ਦਰਜ ਕਰੋ',
    'signin.email': 'ਈਮੇਲ ਪਤਾ',
    'signin.password': 'ਪਾਸਵਰਡ',
    'signin.rememberMe': 'ਮੈਨੂੰ ਯਾਦ ਰੱਖੋ',
    'signin.forgotPassword': 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
    'signin.noAccount': 'ਕੋਈ ਖਾਤਾ ਨਹੀਂ ਹੈ?',
    'signin.signUpHere': 'ਇੱਥੇ ਸਾਈਨ ਅੱਪ ਕਰੋ',
    
    // Sign Up
    'signup.firstName': 'ਪਹਿਲਾ ਨਾਮ',
    'signup.lastName': 'ਆਖਰੀ ਨਾਮ',
    'signup.title': 'ਸਾਈਨ ਅੱਪ',
    'signup.description': 'ਆਪਣੇ ਖਾਤੇ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਆਪਣੀਆਂ ਪ੍ਰਮਾਣ ਪੱਤਰ ਦਰਜ ਕਰੋ',
    'signup.phone': 'ਫੋਨ ਨੰਬਰ',
    'signup.email': 'ਈਮੇਲ ਪਤਾ',
    'signup.location': 'ਸਥਾਨ',
    'signup.craftType': 'ਕਲਾ ਦੀ ਕਿਸਮ',
    'signup.confirmPassword': 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    'signup.createAccount': 'ਖਾਤਾ ਬਣਾਓ',
    'signup.haveAccount': 'ਪਹਿਲਾਂ ਹੀ ਖਾਤਾ ਹੈ?',
    'signup.joinCommunity': 'ਕਾਰੀਗਰ ਭਾਈਚਾਰੇ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ',
    'signup.feature.support': 'ਭਾਈਚਾਰਾ ਸਹਾਇਤਾ',
    'signup.firstNamePlaceholder': 'ਪਹਿਲਾ ਨਾਮ ਦਰਜ ਕਰੋ',
    'signup.lastNamePlaceholder': 'ਆਖਰੀ ਨਾਮ ਦਰਜ ਕਰੋ',
    'signup.emailPlaceholder': 'ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ',
    'signup.phonePlaceholder': 'ਆਪਣਾ ਫੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ',
    'signup.locationPlaceholder': 'ਸ਼ਹਿਰ, ਰਾਜ, ਦੇਸ਼',
    'signup.craftTypePlaceholder': 'ਆਪਣੀ ਕਲਾ ਦੀ ਕਿਸਮ ਚੁਣੋ',
    'signup.passwordPlaceholder': 'ਇੱਕ ਪਾਸਵਰਡ ਬਣਾਓ',
    'signup.confirmPasswordPlaceholder': 'ਆਪਣੇ ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    'signup.craft.jewelry': 'ਗਹਿਣੇ',
    'signup.craft.textiles': 'ਕੱਪੜਾ',
    'signup.craft.pottery': 'ਮਿੱਟੀ ਦੇ ਬਰਤਨ',
    'signup.craft.woodwork': 'ਲੱਕੜ ਦਾ ਕੰਮ',
    'signup.craft.metalwork': 'ਧਾਤ ਦਾ ਕੰਮ',
    'signup.craft.other': 'ਹੋਰ',
    'signup.journey':'ਆਪਣੀ ਕਾਰੀਗਰ ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ',
    'signup.journeyDesc':'ਹਜ਼ਾਰਾਂ ਕਾਰੀਗਰਾਂ ਨਾਲ ਜੁੜੋ ਜੋ ਪਹਿਲਾਂ ਹੀ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਸਮੱਗਰੀ ਬਣਾਉਣ ਅਤੇ ਆਪਣੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਵਧਾਉਣ ਲਈ AI ਦੀ ਵਰਤੋਂ ਕਰ ਰਹੇ ਹਨ',
    'signup.feature1': 'ਮੁਫ਼ਤ AI ਸਮੱਗਰੀ ਉਤਪਾਦਨ',
    'signup.feature2': 'ਬਹੁ-ਭਾਸ਼ਾਈ ਸਹਾਇਤਾ',
    'signup.feature3': 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਅਨੁਕੂਲਨ',
    'signup.feature4': 'ਕਮਿਊਨਿਟੀ ਸਹਾਇਤਾ',
    'signup.subtitle':'ਕਾਰੀਗਰ ਕਮਿਊਨਿਟੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ',
    'signup.password': 'ਪਾਸਵਰਡ',
    'signup.alreadyHaveAccount':'ਕੀ ਪਹਿਲਾਂ ਹੀ ਖਾਤਾ ਹੈ?',
    'signup.signInHere':'ਇੱਥੇ ਸਾਈਨ ਇਨ ਕਰੋ',
    
    // Footer
    'footer.copyright': '© 2025 ਕਲਾਕਾਰ AI. AI-ਸੰਚਾਲਿਤ ਸਮੱਗਰੀ ਨਿਰਮਾਣ ਨਾਲ ਕਾਰੀਗਰਾਂ ਨੂੰ ਸ਼ਕਤੀਸ਼ਾਲੀ ਬਣਾਉਣਾ।',
  },
  hi: {
    // Navigation
    'nav.signin': 'साइन इन करें',
    'nav.signIn': 'साइन इन करें',
    'nav.signup': 'शुरू करें',
    'nav.logout': 'लॉगआउट',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.studio': 'स्टूडियो',
    'nav.backToHome': 'होम पर वापस',
    'nav.shareContent':"साझा करें",
    
    // Landing Page
    'landing.tagline': 'कारीगरों के लिए AI-संचालित सामग्री निर्माण',
    'landing.title1': 'अपने',
    'landing.title2': 'पंजाबी विवरण',
    'landing.title3': 'को पेशेवर',
    'landing.title4': 'अंग्रेजी सामग्री में बदलें',
    'landing.description': 'कलाकार AI स्थानीय कारीगरों को उनके पंजाबी उत्पाद विवरणों का पेशेवर अंग्रेजी में अनुवाद करके आकर्षक सोशल मीडिया सामग्री बनाने की शक्ति देता है।',
    'landing.startCreating': 'बनाना शुरू करें',
    
    // Badge texts
    'badge.platform': 'नया प्लेटफ़ॉर्म',
    'badge.free': 'मुफ़्त शुरूआत',
    'badge.powered': 'AI संचालित',
    
    // Dashboard
    'dashboard.welcome': 'में आपका स्वागत है',
    'dashboard.tagline': 'अपने कारीगर व्यवसाय को बदलें',
    'dashboard.description': 'स्थानीय कारीगरों को पंजाबी उत्पाद विवरणों को पेशेवर अंग्रेजी में अनुवाद करके आकर्षक सोशल मीडिया सामग्री बनाने की शक्ति देना।',
    'dashboard.cta.free': 'मुफ़्त में बनाना शुरू करें',
    'dashboard.cta.title': 'अपने व्यवसाय को बदलने के लिए तैयार हैं?',
    'dashboard.cta.subtitle': 'हजारों कारीगरों के साथ शामिल हों जो पहले से ही अपने व्यवसाय को बढ़ाने के लिए AI का उपयोग कर रहे हैं।',
    'dashboard.stats.artisans': 'सक्रिय कारीगर',
    'dashboard.stats.content': 'सामग्री बनाई गई',
    'dashboard.stats.free': 'शुरू करने के लिए मुफ़्त',
    'dashboard.title':'कलाकार AI',
    
    // Features
    'features.ai.title': 'AI-संचालित अनुवाद',
    'features.ai.desc': 'उन्नत AI आपके पंजाबी विवरणों को तुरंत पूर्ण, पेशेवर अंग्रेजी में अनुवाद करता है',
    'features.multilang.title': 'बहु-भाषा समर्थन',
    'features.multilang.desc': 'पंजाबी और अंग्रेजी के साथ आसानी से काम करें, अपने व्यवसाय के लिए भाषा की खाई को पाटें',
    'features.social.title': 'सोशल मीडिया अनुकूलन',
    'features.social.desc': 'अधिकतम पहुंच और जुड़ाव के लिए अनुकूलित आकर्षक कैप्शन और पोस्ट बनाएं',
    
    // How It Works
    'howitworks.title': 'यह कैसे काम करता है',
    'howitworks.subtitle': 'आपके उत्पाद विवरणों को पेशेवर सामग्री में बदलने के लिए तीन सरल कदम',
    'howitworks.step1.title': 'ऑडियो रिकॉर्ड करें',
    'howitworks.step1.desc': 'वॉयस रिकॉर्डिंग का उपयोग करके पंजाबी में अपने उत्पाद का वर्णन करें। स्वाभाविक और स्पष्ट रूप से बोलें।',
    'howitworks.step2.title': 'फोटो जोड़ें',
    'howitworks.step2.desc': 'अपने सोशल मीडिया पोस्ट को बेहतर बनाने के लिए उत्पाद की फोटो अपलोड करें (वैकल्पिक)।',
    'howitworks.step3.title': 'सामग्री बनाएं',
    'howitworks.step3.desc': 'साझा करने के लिए तैयार आकर्षक कैप्शन के साथ पेशेवर अंग्रेजी सामग्री प्राप्त करें।',
    
    // Studio
    'studio.title': 'सामग्री निर्माण स्टूडियो',
    'studio.tagline': 'उन्नत AI पूर्ण अंग्रेजी में अनुवाद करता है',
    'studio.hero.title': 'अपनी सामग्री बनाएं',
    'studio.hero.subtitle': 'तीन सरल चरणों में अपने पंजाबी उत्पाद विवरणों को पेशेवर अंग्रेजी सामग्री में बदलें',
    'studio.step1.title': 'चरण 1: ऑडियो रिकॉर्ड करें',
    'studio.step1.desc': 'पंजाबी में अपने उत्पाद का वर्णन करें। स्वाभाविक और स्पष्ट रूप से बोलें।',
    'studio.step2.title': 'चरण 2: उत्पाद फोटो जोड़ें',
    'studio.step2.desc': 'सोशल मीडिया पोस्ट के लिए अपने उत्पाद की फोटो अपलोड करें (वैकल्पिक)',
    'studio.step3.title': 'चरण 3: सामग्री बनाएं',
    'studio.step3.desc': 'अपने विवरण को पेशेवर सोशल मीडिया सामग्री में बदलें',
    'studio.recording': 'रिकॉर्डिंग जारी है...',
    'studio.clicktostart': 'शुरू करने के लिए नीचे क्लिक करें',
    'studio.startrecording': 'रिकॉर्डिंग शुरू करें',
    'studio.stoprecording': 'रोकें',
    'studio.punjabitext': '📝 पंजाबी पाठ:',
    'studio.translate': 'अंग्रेजी में अनुवाद करें',
    'studio.translating': 'अनुवाद किया जा रहा है...',
    'studio.englishtranslation': '🌐 अंग्रेजी अनुवाद:',
    'studio.chooseimage': 'चित्र चुनें',
    'studio.generatecontent': '✨ सामग्री बनाएं',
    'studio.generating': 'बनाया जा रहा है...',
    'studio.generatedcontent': 'बनाई गई सामग्री',
    'studio.copy': 'कॉपी करें',
    'studio.download': 'डाउनलोड करें',
    'studio.share': 'साझा करें',
    'studio.noImage': 'कोई फाइल नहीं चुनी गई',
    'studio.error.recording': 'माइक्रोफोन तक पहुंच में त्रुटि। कृपया अनुमतियां जांचें।',
    'studio.error.translation': 'अनुवाद विफल रहा। कृपया पुनः प्रयास करें।',
    'studio.error.generation': 'सामग्री निर्माण विफल रहा। कृपया पुनः प्रयास करें।',
    'studio.error.noAudio': 'कृपया पहले ऑडियो रिकॉर्ड करें',
    'studio.error.noTranslation': 'कृपया पहले अपने ऑडियो का अनुवाद करें',
    'studio.error.shortRecording': 'रिकॉर्डिंग बहुत छोटी है। कृपया कम से कम 1 सेकंड के लिए रिकॉर्ड करें।',
    'studio.error.transcription': 'ऑडियो का अनुवाद करने में विफल',
    'studio.error.connection': 'सर्वर से कनेक्ट करने में विफल।',
    'studio.error.imageUpload': 'चित्र अपलोड करने में विफल',
    'studio.toast.recordingStarted': 'रिकॉर्डिंग शुरू हुई!',
    'studio.toast.transcribing': 'रिकॉर्डिंग रुकी। लिखित में बदली जा रही...',
    'studio.toast.transcribed': 'ऑडियो सफलतापूर्वक लिखित में बदला!',
    'studio.toast.translated': 'अनुवाद पूरा हुआ!',
    'studio.toast.imageUploaded': 'चित्र सफलतापूर्वक अपलोड हुआ!',
    'studio.toast.generating': 'सामग्री बनाई जा रही है...',
    'studio.toast.generated': 'सामग्री सफलतापूर्वक बनाई!',
    'studio.toast.logout': 'सफलतापूर्वक लॉगआउट',
    'studio.toast.copied': 'क्लिपबोर्ड में कॉपी किया!',
    
    // Sign In
    'signin.welcomeBack': 'वापसी पर स्वागत है',
    'signin.title': 'साइन इन करें',
    'signin.description': 'अपने खाते तक पहुंचने के लिए अपनी साख दर्ज करें',
    'signin.email': 'ईमेल पता',
    'signin.password': 'पासवर्ड',
    'signin.rememberMe': 'मुझे याद रखें',
    'signin.forgotPassword': 'पासवर्ड भूल गए?',
    'signin.noAccount': 'कोई खाता नहीं है?',
    'signin.signUpHere': 'यहां साइन अप करें',
    
    // Sign Up
    'signup.firstName': 'पहला नाम',
    'signup.lastName': 'अंतिम नाम',
    'signup.phone': 'फोन नंबर',
    'signup.location': 'स्थान',
    'signup.craftType': 'शिल्प प्रकार',
    'signup.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'signup.createAccount': 'खाता बनाएं',
    'signup.haveAccount': 'पहले से खाता है?',
    'signup.joinCommunity': 'कारीगर समुदाय में शामिल हों',
    'signup.feature.support': 'समुदाय समर्थन',
    'signup.firstNamePlaceholder': 'पहला नाम दर्ज करें',
    'signup.lastNamePlaceholder': 'अंतिम नाम दर्ज करें',
    'signup.emailPlaceholder': 'अपना ईमेल दर्ज करें',
    'signup.phonePlaceholder': 'अपना फोन नंबर दर्ज करें',
    'signup.locationPlaceholder': 'शहर, राज्य, देश',
    'signup.craftTypePlaceholder': 'अपने शिल्प प्रकार का चयन करें',
    'signup.passwordPlaceholder': 'एक पासवर्ड बनाएं',
    'signup.confirmPasswordPlaceholder': 'अपने पासवर्ड की पुष्टि करें',
    'signup.craft.jewelry': 'आभूषण',
    'signup.craft.textiles': 'वस्त्र',
    'signup.craft.pottery': 'मिट्टी के बर्तन',
    'signup.craft.woodwork': 'लकड़ी का काम',
    'signup.craft.metalwork': 'धातु का काम',
    'signup.craft.other': 'अन्य',
    'signup.journey':'अपनी कारीगर यात्रा शुरू करें',
    'signup.journeyDesc':'उन हज़ारों कारीगरों से जुड़ें जो पहले से ही आकर्षक सामग्री बनाने और अपने व्यवसायों को बढ़ाने के लिए AI का उपयोग कर रहे हैं',
    'signup.feature1': 'मुफ़्त AI सामग्री निर्माण',
    'signup.feature2': 'बहु-भाषा समर्थन',
    'signup.feature3': 'सोशल मीडिया ऑप्टिमाइज़ेशन',
    'signup.feature4': 'समुदाय समर्थन',
    'signup.subtitle':'कारीगर समुदाय में शामिल हों',
    'signup.password': 'पासवर्ड',
    'signup.alreadyHaveAccount':'पहले से ही एक खाता है?',
    'signup.signInHere':'यहां साइन इन करें',
    'signup.title': 'साइन अप',
    'signup.description': 'अपने खाते तक पहुंचने के लिए अपनी साख (क्रेडेंशियल्स) दर्ज करें',
    
    // Footer
    'footer.copyright': '© 2025 कलाकार AI. AI-संचालित सामग्री निर्माण के साथ कारीगरों को सशक्त बनाना।',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};