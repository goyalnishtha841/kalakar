// import { Link } from "react-router-dom";
// import { Star, Sparkles, Users, Globe, TrendingUp, Shield, Heart, Mic } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// const Dashboard = () => {
//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
//               <Star className="w-6 h-6 text-white fill-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                 Kalakaar AI
//               </h1>
//               <p className="text-xs text-muted-foreground">AI-Powered Content Creation</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             <Link to="/studio">
//               <Button variant="outline">Try Studio</Button>
//             </Link>
//             <Link to="/signin">
//               <Button variant="outline">Sign In</Button>
//             </Link>
//             <Link to="/signup">
//               <Button className="bg-gradient-to-r from-primary to-secondary text-white">
//                 Get Started
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </header>

//       <div className="container mx-auto px-4 py-12">
//         {/* Hero Section */}
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
//             <Sparkles className="w-4 h-4 text-primary" />
//             <span className="text-sm font-medium text-primary">Transform Your Artisan Business</span>
//           </div>
//           <h1 className="text-4xl md:text-6xl font-bold mb-6">
//             Welcome to{" "}
//             <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
//               Kalakaar AI
//             </span>
//           </h1>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
//             Empowering local artisans to create compelling social media content by translating Punjabi product 
//             descriptions into professional English with engaging captions and optimized posts.
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-4">
//             <Link to="/studio">
//               <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-primary to-secondary text-white text-lg">
//                 <Sparkles className="w-5 h-5 mr-2" />
//                 Start Creating Free
//               </Button>
//             </Link>
//             <Link to="/signin">
//               <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
//                 Sign In
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Features Grid */}
//         <div className="grid md:grid-cols-3 gap-6 mb-16">
//           <Card className="border-2 hover:border-primary/50 transition-all">
//             <CardHeader>
//               <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
//                 <Mic className="w-6 h-6 text-white" />
//               </div>
//               <CardTitle>Voice Conversation</CardTitle>
//               <CardDescription>
//                 AI asks questions in Punjabi, you respond naturally - simple and intuitive product creation
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Link to="/studio">
//                 <Button className="w-full bg-gradient-to-r from-primary to-secondary text-white">
//                   Try Voice Studio
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>

//           <Card className="border-2 hover:border-secondary/50 transition-all">
//             <CardHeader>
//               <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
//                 <Globe className="w-6 h-6 text-white" />
//               </div>
//               <CardTitle>Multi-Language Support</CardTitle>
//               <CardDescription>
//                 Seamlessly work with Punjabi and English, bridging the language gap for your business
//               </CardDescription>
//             </CardHeader>
//           </Card>

//           <Card className="border-2 hover:border-accent/50 transition-all">
//             <CardHeader>
//               <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
//                 <TrendingUp className="w-6 h-6 text-white" />
//               </div>
//               <CardTitle>Social Media Optimization</CardTitle>
//               <CardDescription>
//                 Generate engaging captions and posts optimized for maximum reach and engagement
//               </CardDescription>
//             </CardHeader>
//           </Card>
//         </div>

//         {/* How It Works */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
//           <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
//             Three simple steps to transform your product descriptions into professional content
//           </p>

//           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//             <div className="text-center">
//               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-white font-bold">1</span>
//               </div>
//               <h3 className="text-xl font-semibold mb-2">Voice Conversation</h3>
//               <p className="text-muted-foreground">
//                 AI asks questions in Punjabi. Answer naturally with your voice - no typing needed!
//               </p>
//             </div>

//             <div className="text-center">
//               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-white font-bold">2</span>
//               </div>
//               <h3 className="text-xl font-semibold mb-2">Add Photo</h3>
//               <p className="text-muted-foreground">
//                 Upload a product photo to enhance your social media posts (optional).
//               </p>
//             </div>

//             <div className="text-center">
//               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl text-white font-bold">3</span>
//               </div>
//               <h3 className="text-xl font-semibold mb-2">Generate Content</h3>
//               <p className="text-muted-foreground">
//                 Get professional English content with engaging captions ready to share.
//               </p>
//             </div>
//           </div>

//           <div className="text-center mt-12">
//             <Link to="/studio">
//               <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-primary to-secondary text-white">
//                 <Mic className="w-5 h-5 mr-2" />
//                 Try It Now
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Stats Section */}
//         <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-12 mb-16">
//           <div className="grid md:grid-cols-3 gap-8 text-center">
//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Users className="w-8 h-8 text-primary" />
//                 <h3 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                   1000+
//                 </h3>
//               </div>
//               <p className="text-muted-foreground">Active Artisans</p>
//             </div>
//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Sparkles className="w-8 h-8 text-secondary" />
//                 <h3 className="text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
//                   10K+
//                 </h3>
//               </div>
//               <p className="text-muted-foreground">Content Generated</p>
//             </div>
//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Shield className="w-8 h-8 text-accent" />
//                 <h3 className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
//                   100%
//                 </h3>
//               </div>
//               <p className="text-muted-foreground">Free to Start</p>
//             </div>
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="text-center bg-card border-2 rounded-2xl p-12">
//           <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6">
//             <Heart className="w-8 h-8 text-white fill-white" />
//           </div>
//           <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
//           <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
//             Join thousands of artisans who are already using AI to create compelling content and grow their businesses.
//           </p>
//           <Link to="/studio">
//             <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-primary to-secondary text-white text-lg">
//               <Sparkles className="w-5 h-5 mr-2" />
//               Get Started for Free
//             </Button>
//           </Link>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="border-t mt-16 py-8">
//         <div className="container mx-auto px-4 text-center text-muted-foreground">
//           <p>© 2025 Kalakaar AI. Empowering artisans with AI-powered content creation.</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Dashboard;

import { Link } from "react-router-dom";
import { Star, Sparkles, Users, Zap, Globe, TrendingUp, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "../pages/LanguageSelection";


const Dashboard = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Star className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t('dashboard.title')}
              </h1>
              <p className="text-xs text-muted-foreground">{t('dashboard.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Link to="/signin">
              <Button variant="outline">{t('nav.signin')}</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-gradient-to-r from-primary to-secondary text-white">
                {t('nav.signup')}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">{t('dashboard.tagline')}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t('dashboard.welcome')}{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {t('dashboard.title')}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            {t('dashboard.description')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-primary to-secondary text-white text-lg">
                <Sparkles className="w-5 h-5 mr-2" />
                {t('dashboard.cta.free')}
              </Button>
            </Link>
            <Link to="/signin">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                {t('nav.signin')}
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle>{t('features.ai.title')}</CardTitle>
              <CardDescription>
                {t('features.ai.desc')}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-secondary/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <CardTitle>{t('features.multilang.title')}</CardTitle>
              <CardDescription>
                {t('features.multilang.desc')}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-accent/50 transition-all">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <CardTitle>{t('features.social.title')}</CardTitle>
              <CardDescription>
                {t('features.social.desc')}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-4">{t('howitworks.title')}</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {t('howitworks.subtitle')}
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('howitworks.step1.title')}</h3>
              <p className="text-muted-foreground">
                {t('howitworks.step1.desc')}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('howitworks.step2.title')}</h3>
              <p className="text-muted-foreground">
                {t('howitworks.step2.desc')}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('howitworks.step3.title')}</h3>
              <p className="text-muted-foreground">
                {t('howitworks.step3.desc')}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-12 mb-16">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="w-8 h-8 text-primary" />
                <h3 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  1000+
                </h3>
              </div>
              <p className="text-muted-foreground">{t('dashboard.activeArtisans')}</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-8 h-8 text-secondary" />
                <h3 className="text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                  10K+
                </h3>
              </div>
              <p className="text-muted-foreground">{t('dashboard.contentGenerated')}</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-8 h-8 text-accent" />
                <h3 className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  100%
                </h3>
              </div>
              <p className="text-muted-foreground">{t('dashboard.freeToStart')}</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-card border-2 rounded-2xl p-12">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">{t('dashboard.ctaTitle')}</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('dashboard.ctaDesc')}
          </p>
          <Link to="/signup">
            <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-primary to-secondary text-white text-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              {t('dashboard.cta.free')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>{t('dashboard.footer')}</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;