// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { ArrowLeft, Star, Check } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { useLanguage } from "@/contexts/LanguageContext";

// const SignUp = () => {
//   const navigate = useNavigate();
//   const { t, language } = useLanguage();
  
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     location: "",
//     craftType: "",
//     password: "",
//     confirmPassword: ""
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleSignUp = (e: React.FormEvent) => {
//     e.preventDefault();
//     // TODO: Add actual authentication logic here
//     navigate("/studio");
//   };

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-6xl">
//         <div className="flex items-center justify-between mb-8">
//           <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
//             <ArrowLeft className="w-4 h-4" />
//             {language === 'pa' ? 'ਘਰ ਵਾਪਸ' : language === 'hi' ? 'होम पर वापस जाएं' : 'Back to Home'}
//           </Link>
          
//           {/* Language Switcher */}
//           <button
//             onClick={() => {
//               localStorage.removeItem('kalakaar-language-selected');
//               window.location.href = '/language';
//             }}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-primary transition-colors text-sm"
//           >
//             🌐 {language === 'pa' ? 'ਭਾਸ਼ਾ' : language === 'hi' ? 'भाषा' : 'Language'}
//           </button>
//         </div>

//         <div className="bg-card rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
//           {/* Left Side - Form */}
//           <div className="p-8 md:p-12">
//             <div className="flex flex-col items-center mb-8">
//               <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3">
//                 <Star className="w-6 h-6 text-white fill-white" />
//               </div>
//               <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                 Kalakaar AI
//               </h2>
//               <p className="text-sm text-muted-foreground">
//                 {language === 'pa' ? 'ਕਾਰੀਗਰ ਭਾਈਚਾਰੇ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ' : language === 'hi' ? 'कारीगर समुदाय में शामिल हों' : 'Join the Artisan Community'}
//               </p>
//             </div>

//             <div className="space-y-6">
//               <div>
//                 <h1 className="text-3xl font-bold mb-2">{t('signup.title')}</h1>
//                 <p className="text-muted-foreground">
//                   {t('signup.description')}
//                 </p>
//               </div>

//               <form onSubmit={handleSignUp} className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="firstName" className="flex items-center gap-2">
//                       <span className="text-primary">👤</span>
//                       {t('signup.firstName')}
//                     </Label>
//                     <Input
//                       id="firstName"
//                       placeholder={language === 'pa' ? 'ਪਹਿਲਾ ਨਾਮ ਦਰਜ ਕਰੋ' : language === 'hi' ? 'पहला नाम दर्ज करें' : 'Enter first name'}
//                       value={formData.firstName}
//                       onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="lastName" className="flex items-center gap-2">
//                       <span className="text-primary">👤</span>
//                       {t('signup.lastName')}
//                     </Label>
//                     <Input
//                       id="lastName"
//                       placeholder={language === 'pa' ? 'ਆਖਰੀ ਨਾਮ ਦਰਜ ਕਰੋ' : language === 'hi' ? 'अंतिम नाम दर्ज करें' : 'Enter last name'}
//                       value={formData.lastName}
//                       onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="flex items-center gap-2">
//                     <span className="text-primary">📧</span>
//                     {t('signin.email')}
//                   </Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder={language === 'pa' ? 'ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ' : language === 'hi' ? 'अपना ईमेल दर्ज करें' : 'Enter your email'}
//                     value={formData.email}
//                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="phone" className="flex items-center gap-2">
//                     <span className="text-primary">📱</span>
//                     {t('signup.phone')}
//                   </Label>
//                   <Input
//                     id="phone"
//                     placeholder={language === 'pa' ? 'ਆਪਣਾ ਫੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ' : language === 'hi' ? 'अपना फोन नंबर दर्ज करें' : 'Enter your phone number'}
//                     value={formData.phone}
//                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="location" className="flex items-center gap-2">
//                     <span className="text-primary">📍</span>
//                     {t('signup.location')}
//                   </Label>
//                   <Input
//                     id="location"
//                     placeholder={language === 'pa' ? 'ਸ਼ਹਿਰ, ਰਾਜ, ਦੇਸ਼' : language === 'hi' ? 'शहर, राज्य, देश' : 'City, State, Country'}
//                     value={formData.location}
//                     onChange={(e) => setFormData({ ...formData, location: e.target.value })}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="craftType" className="flex items-center gap-2">
//                     <span className="text-primary">⭐</span>
//                     {t('signup.craftType')}
//                   </Label>
//                   <Select value={formData.craftType} onValueChange={(value) => setFormData({ ...formData, craftType: value })}>
//                     <SelectTrigger>
//                       <SelectValue placeholder={language === 'pa' ? 'ਆਪਣੀ ਸ਼ਿਲਪ ਕਿਸਮ ਚੁਣੋ' : language === 'hi' ? 'अपना शिल्प प्रकार चुनें' : 'Select your craft type'} />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="jewelry">{language === 'pa' ? 'ਗਹਿਣੇ' : language === 'hi' ? 'गहने' : 'Jewelry'}</SelectItem>
//                       <SelectItem value="textiles">{language === 'pa' ? 'ਕੱਪੜਾ' : language === 'hi' ? 'कपड़ा' : 'Textiles'}</SelectItem>
//                       <SelectItem value="pottery">{language === 'pa' ? 'ਮਿੱਟੀ ਦੇ ਬਰਤਨ' : language === 'hi' ? 'मिट्टी के बर्तन' : 'Pottery'}</SelectItem>
//                       <SelectItem value="woodwork">{language === 'pa' ? 'ਲੱਕੜ ਦਾ ਕੰਮ' : language === 'hi' ? 'लकड़ी का काम' : 'Woodwork'}</SelectItem>
//                       <SelectItem value="metalwork">{language === 'pa' ? 'ਧਾਤੂ ਦਾ ਕੰਮ' : language === 'hi' ? 'धातु का काम' : 'Metalwork'}</SelectItem>
//                       <SelectItem value="other">{language === 'pa' ? 'ਹੋਰ' : language === 'hi' ? 'अन्य' : 'Other'}</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="flex items-center gap-2">
//                     <span className="text-primary">🔒</span>
//                     {t('signin.password')}
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       id="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder={language === 'pa' ? 'ਪਾਸਵਰਡ ਬਣਾਓ' : language === 'hi' ? 'पासवर्ड बनाएं' : 'Create a password'}
//                       value={formData.password}
//                       onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                       className="pr-10"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     >
//                       👁️
//                     </button>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="confirmPassword" className="flex items-center gap-2">
//                     <span className="text-primary">🔒</span>
//                     {t('signup.confirmPassword')}
//                   </Label>
//                   <div className="relative">
//                     <Input
//                       id="confirmPassword"
//                       type={showConfirmPassword ? "text" : "password"}
//                       placeholder={language === 'pa' ? 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ' : language === 'hi' ? 'पासवर्ड की पुष्टि करें' : 'Confirm your password'}
//                       value={formData.confirmPassword}
//                       onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
//                       className="pr-10"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     >
//                       👁️
//                     </button>
//                   </div>
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-medium"
//                 >
//                   {t('signup.createAccount')}
//                 </Button>

//                 <p className="text-center text-sm text-muted-foreground">
//                   {t('signup.alreadyHaveAccount')}{" "}
//                   <Link to="/signin" className="text-primary hover:underline font-medium">
//                     {t('signup.signInHere')}
//                   </Link>
//                 </p>
//               </form>
//             </div>
//           </div>

//           {/* Right Side - Gradient Card */}
//           <div className="bg-gradient-to-br from-primary via-secondary to-accent p-12 text-white flex flex-col justify-center">
//             <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 mx-auto">
//               <Star className="w-10 h-10 fill-white" />
//             </div>

//             <h3 className="text-3xl font-bold mb-4 text-center">{t('signup.startJourney')}</h3>
//             <p className="text-white/90 text-center mb-8 text-lg">
//               {t('cta.joinThousands')}
//             </p>

//             <div className="space-y-4">
//               {[
//                 language === 'pa' ? 'ਮੁਫਤ AI ਸਮੱਗਰੀ ਬਣਾਉਣਾ' : language === 'hi' ? 'मुफ्त AI सामग्री निर्माण' : 'Free AI content generation',
//                 language === 'pa' ? 'ਬਹੁ-ਭਾਸ਼ਾ ਸਹਾਇਤਾ' : language === 'hi' ? 'बहु-भाषा समर्थन' : 'Multi-language support',
//                 language === 'pa' ? 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਅਨੁਕੂਲਨ' : language === 'hi' ? 'सोशल मीडिया अनुकूलन' : 'Social media optimization',
//                 language === 'pa' ? 'ਭਾਈਚਾਰਾ ਸਹਾਇਤਾ' : language === 'hi' ? 'समुदाय समर्थन' : 'Community support'
//               ].map((feature) => (
//                 <div key={feature} className="flex items-center gap-3">
//                   <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
//                     <Check className="w-4 h-4" />
//                   </div>
//                   <span className="text-white/90">{feature}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "../pages/LanguageSelection";

const SignUp = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    craftType: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add actual authentication logic here
    navigate("/studio");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {t('nav.backToHome')}
          </Link>
          <LanguageSelector />
        </div>

        <div className="bg-card rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
          {/* Left Side - Form */}
          <div className="p-8 md:p-12">
            <div className="flex flex-col items-center mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3">
                <Star className="w-6 h-6 text-white fill-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t('dashboard.title')}
              </h2>
              <p className="text-sm text-muted-foreground">{t('signup.subtitle')}</p>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{t('signup.title')}</h1>
                <p className="text-muted-foreground">
                  {t('signup.description')}
                </p>
              </div>

              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="flex items-center gap-2">
                      <span className="text-primary">👤</span>
                      {t('signup.firstName')}
                    </Label>
                    <Input
                      id="firstName"
                      placeholder={t('signup.firstNamePlaceholder')}
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="flex items-center gap-2">
                      <span className="text-primary">👤</span>
                      {t('signup.lastName')}
                    </Label>
                    <Input
                      id="lastName"
                      placeholder={t('signup.lastNamePlaceholder')}
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <span className="text-primary">📧</span>
                    {t('signup.email')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t('signup.emailPlaceholder')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <span className="text-primary">📱</span>
                    {t('signup.phone')}
                  </Label>
                  <Input
                    id="phone"
                    placeholder={t('signup.phonePlaceholder')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <span className="text-primary">📍</span>
                    {t('signup.location')}
                  </Label>
                  <Input
                    id="location"
                    placeholder={t('signup.locationPlaceholder')}
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="craftType" className="flex items-center gap-2">
                    <span className="text-primary">⭐</span>
                    {t('signup.craftType')}
                  </Label>
                  <Select value={formData.craftType} onValueChange={(value) => setFormData({ ...formData, craftType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('signup.craftTypePlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jewelry">{t('signup.jewelry')}</SelectItem>
                      <SelectItem value="textiles">{t('signup.textiles')}</SelectItem>
                      <SelectItem value="pottery">{t('signup.pottery')}</SelectItem>
                      <SelectItem value="woodwork">{t('signup.woodwork')}</SelectItem>
                      <SelectItem value="metalwork">{t('signup.metalwork')}</SelectItem>
                      <SelectItem value="other">{t('signup.other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <span className="text-primary">🔒</span>
                    {t('signup.password')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={t('signup.passwordPlaceholder')}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      👁️
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                    <span className="text-primary">🔒</span>
                    {t('signup.confirmPassword')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder={t('signup.confirmPasswordPlaceholder')}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      👁️
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-medium"
                >
                  {t('signup.createAccount')}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  {t('signup.alreadyHaveAccount')}{" "}
                  <Link to="/signin" className="text-primary hover:underline font-medium">
                    {t('signup.signInHere')}
                  </Link>
                </p>
              </form>
            </div>
          </div>

          {/* Right Side - Gradient Card */}
          <div className="bg-gradient-to-br from-primary via-secondary to-accent p-12 text-white flex flex-col justify-center">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 mx-auto">
              <Star className="w-10 h-10 fill-white" />
            </div>

            <h3 className="text-3xl font-bold mb-4 text-center">{t('signup.journey')}</h3>
            <p className="text-white/90 text-center mb-8 text-lg">
              {t('signup.journeyDesc')}
            </p>

            <div className="space-y-4">
              {[
                t('signup.feature1'),
                t('signup.feature2'),
                t('signup.feature3'),
                t('signup.feature4')
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;