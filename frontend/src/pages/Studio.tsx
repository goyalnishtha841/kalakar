// src/pages/Studio.tsx
// import React, { useState, useRef, useCallback, useEffect } from 'react';
// import { Link } from "react-router-dom";
// import { useLanguage } from "@/contexts/LanguageContext";
// import { 
//   Mic, 
//   StopCircle, 
//   Volume2, 
//   Loader2, 
//   Upload, 
//   Sparkles,
//   Star,
//   ArrowLeft,
//   CheckCircle,
//   Image as ImageIcon
// } from "lucide-react";
// import { Button } from '@/components/ui/button'; 
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Progress } from '@/components/ui/progress';
// import { useMicrophoneRecorder } from '@/hooks/useMicrophoneRecorder';

// const API_BASE_URL = 'http://127.0.0.1:5001/api';

// interface CollectedInfo {
//     [key: string]: { punjabi: string, english: string };
// }

// interface GeneratedContent {
//   description: string;
//   captions: string;
//   model_used?: string;
// }

// const Studio: React.FC = () => {
//     // --- Auth State ---
//     const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
//     const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
//     const [authError, setAuthError] = useState<string>('');
    
//     // --- Conversation State ---
//     const [sessionId, setSessionId] = useState<string | null>(null);
//     const [aiQuestion, setAiQuestion] = useState<string>('');
//     const [aiQuestionEn, setAiQuestionEn] = useState<string>('Click "Start Conversation" to begin.');
//     const [isSpeaking, setIsSpeaking] = useState(false);
//     const [isTranscribing, setIsTranscribing] = useState(false);
//     const [progress, setProgress] = useState(0);
//     const [isComplete, setIsComplete] = useState(false);
//     const [collectedInfo, setCollectedInfo] = useState<CollectedInfo | null>(null);
//     const [error, setError] = useState<string>('');
    
//     // --- Image State ---
//     const [imageFile, setImageFile] = useState<File | null>(null);
//     const [imageUrl, setImageUrl] = useState<string | null>(null);
//     const [isUploading, setIsUploading] = useState(false);

//     // --- Generated Content State ---
//     const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
//     const [isGenerating, setIsGenerating] = useState(false);

//     // --- Audio Playback Ref ---
//     const audioRef = useRef<HTMLAudioElement | null>(null);
    
//     // Initialize audio element once on mount
//     useEffect(() => {
//         if (!audioRef.current) {
//             audioRef.current = new Audio();
//         }
//     }, []); 

//     // --- Core Playback Logic ---
//     const playAudio = useCallback((relativeUrl: string | null) => {
//         if (!relativeUrl || !audioRef.current) {
//             setIsSpeaking(false);
//             return;
//         }

//         const fullUrl = `http://127.0.0.1:5001${relativeUrl}`; 
        
//         const handleEnd = () => {
//              setIsSpeaking(false);
//         };
        
//         const handleError = (e: Event | string) => {
//             console.error("Audio Playback Error:", e);
//             setError("Error playing AI audio.");
//             setIsSpeaking(false);
//         };

//         if (audioRef.current) {
//              audioRef.current.src = fullUrl;
             
//              // Clean up previous listeners
//              audioRef.current.removeEventListener('ended', handleEnd);
//              audioRef.current.removeEventListener('error', handleError);
             
//              // Set new listeners
//              audioRef.current.addEventListener('ended', handleEnd);
//              audioRef.current.addEventListener('error', handleError);

//              setIsSpeaking(true);

//              audioRef.current.play().catch(e => {
//                  console.warn("Autoplay blocked:", e);
//                  setIsSpeaking(false);
//              });
//         }
//     }, []);

//     // --- Mic Recorder Setup ---
//     const handleRecordedAudio = useCallback((audioBlob: Blob) => {
//         sendUserAudio(audioBlob);
//     }, [sessionId]);

//     const { isRecording, startRecording, stopRecording, error: micError } = useMicrophoneRecorder(handleRecordedAudio);

//     // Display mic error
//     useEffect(() => {
//         if (micError) setError(micError);
//     }, [micError]);

//     // --- Conversation Handlers ---
//     const startConversation = async () => {
//         try {
//             setError('');
//             const response = await fetch(`${API_BASE_URL}/conversation/start`, {
//                 method: 'POST',
//                 credentials: 'include' 
//             });
            
//             if (!response.ok) {
//                 if (response.status === 401) {
//                     throw new Error("Please log in to continue.");
//                 }
//                 throw new Error(`Start failed: ${response.statusText}`);
//             }
            
//             const data = await response.json();

//             setSessionId(data.session_id);
//             setAiQuestion(data.question);
//             setAiQuestionEn(data.question_en);
//             setProgress(data.progress);
            
//             playAudio(data.audio_url);

//         } catch (err) {
//             console.error("Start Conversation Error:", err);
//             setError(err instanceof Error ? err.message : "Could not start conversation");
//         }
//     };

//     const sendUserAudio = async (audioBlob: Blob) => {
//         if (!sessionId) return;
        
//         setIsTranscribing(true);
//         setError('');

//         try {
//             const formData = new FormData();
//             formData.append('session_id', sessionId);
//             formData.append('audio', audioBlob, 'user_response.webm'); 
            
//             const response = await fetch(`${API_BASE_URL}/conversation/respond`, {
//                 method: 'POST',
//                 credentials: 'include',
//                 body: formData
//             });
            
//             if (!response.ok) throw new Error(`Response failed: ${response.statusText}`);
            
//             const data = await response.json();

//             setIsTranscribing(false);
            
//             if (data.collected_info) {
//                 setCollectedInfo(data.collected_info);
//             }
            
//             setProgress(data.progress);

//             if (data.completed) {
//                 setIsComplete(true);
//                 setAiQuestion(data.message || "Conversation completed!");
//                 setAiQuestionEn("Upload an image to generate your content");
//             } else {
//                 setAiQuestion(data.next_question);
//                 setAiQuestionEn(data.next_question_en);
//                 playAudio(data.audio_url);
//             }

//         } catch (err) {
//             console.error("Respond Error:", err);
//             setError(err instanceof Error ? err.message : "Failed to process response");
//             setIsTranscribing(false);
//         }
//     };
    
//     // --- Image Handling ---
//     const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         if (e.target.files && e.target.files[0]) {
//             setImageFile(e.target.files[0]);
//         }
//     };

//     const uploadImageAndGenerate = async () => {
//         if (!imageFile || !sessionId) return;
        
//         try {
//             setIsUploading(true);
//             setError('');

//             // Upload image first
//             const formData = new FormData();
//             formData.append('image', imageFile);

//             const uploadResponse = await fetch(`${API_BASE_URL}/upload_image`, {
//                 method: 'POST',
//                 credentials: 'include',
//                 body: formData
//             });
            
//             if (!uploadResponse.ok) throw new Error('Image upload failed');
            
//             const uploadData = await uploadResponse.json();
//             setImageUrl(uploadData.image_url);
//             setIsUploading(false);

//             // Generate content
//             setIsGenerating(true);
//             const generateResponse = await fetch(`${API_BASE_URL}/conversation/generate`, {
//                 method: 'POST',
//                 credentials: 'include',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ 
//                     session_id: sessionId,
//                     image_url: uploadData.image_url 
//                 })
//             });

//             if (!generateResponse.ok) throw new Error('Content generation failed');
            
//             const contentData = await generateResponse.json();
//             setGeneratedContent(contentData);
//             setIsGenerating(false);

//         } catch (err) {
//             console.error("Upload/Generate Error:", err);
//             setError(err instanceof Error ? err.message : "Failed to upload or generate");
//             setIsUploading(false);
//             setIsGenerating(false);
//         }
//     };

//     const resetConversation = () => {
//         setSessionId(null);
//         setAiQuestion('');
//         setAiQuestionEn('Click "Start Conversation" to begin.');
//         setProgress(0);
//         setIsComplete(false);
//         setCollectedInfo(null);
//         setImageFile(null);
//         setImageUrl(null);
//         setGeneratedContent(null);
//         setError('');
//     };

//     return (
//         <div className="min-h-screen bg-background">
//             {/* Header */}
//             <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
//                 <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//                     <div className="flex items-center gap-3">
//                         <Link to="/" className="flex items-center gap-3">
//                             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
//                                 <Star className="w-6 h-6 text-white fill-white" />
//                             </div>
//                             <div>
//                                 <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                                     Kalakaar AI
//                                 </h1>
//                                 <p className="text-xs text-muted-foreground">Content Studio</p>
//                             </div>
//                         </Link>
//                     </div>
//                     <Link to="/">
//                         <Button variant="outline">
//                             <ArrowLeft className="w-4 h-4 mr-2" />
//                             Back to Home
//                         </Button>
//                     </Link>
//                 </div>
//             </header>

//             <div className="container mx-auto px-4 py-12">
//                 {/* Hero */}
//                 <div className="text-center mb-8">
//                     <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
//                         <Sparkles className="w-4 h-4 text-primary" />
//                         <span className="text-sm font-medium text-primary">AI-Powered Studio</span>
//                     </div>
//                     <h1 className="text-3xl md:text-4xl font-bold mb-2">
//                         <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
//                             Create Your Content
//                         </span>
//                     </h1>
//                     <p className="text-muted-foreground">
//                         {aiQuestionEn}
//                     </p>
//                 </div>

//                 {/* Error Alert */}
//                 {error && (
//                     <Card className="mb-6 border-destructive">
//                         <CardContent className="pt-6">
//                             <p className="text-destructive text-center">{error}</p>
//                         </CardContent>
//                     </Card>
//                 )}

//                 {/* Progress Bar */}
//                 {sessionId && !isComplete && (
//                     <Card className="mb-6">
//                         <CardContent className="pt-6">
//                             <div className="flex items-center justify-between mb-2">
//                                 <span className="text-sm font-medium">Conversation Progress</span>
//                                 <span className="text-sm font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                                     {progress}%
//                                 </span>
//                             </div>
//                             <Progress value={progress} className="h-2" />
//                         </CardContent>
//                     </Card>
//                 )}

//                 {/* Main Grid */}
//                 <div className="grid md:grid-cols-3 gap-6 mb-6">
                    
//                     {/* Step 1: Record Audio */}
//                     <Card className="border-2 hover:border-primary/50 transition-all">
//                         <CardHeader>
//                             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
//                                 <Mic className="w-6 h-6 text-white" />
//                             </div>
//                             <CardTitle>Step 1: AI Conversation</CardTitle>
//                             <CardDescription>
//                                 {aiQuestion || 'Ready to start your conversation'}
//                             </CardDescription>
//                         </CardHeader>
//                         <CardContent className="space-y-4">
//                             {/* Status Indicators */}
//                             <div className="text-center py-4">
//                                 {isSpeaking && (
//                                     <div className="flex items-center justify-center gap-2 text-primary">
//                                         <Volume2 className="w-5 h-5 animate-pulse" />
//                                         <span className="font-medium">AI Speaking...</span>
//                                     </div>
//                                 )}
//                                 {isTranscribing && (
//                                     <div className="flex items-center justify-center gap-2 text-secondary">
//                                         <Loader2 className="w-5 h-5 animate-spin" />
//                                         <span className="font-medium">Processing...</span>
//                                     </div>
//                                 )}
//                                 {isRecording && (
//                                     <div className="flex items-center justify-center gap-2 text-destructive">
//                                         <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
//                                         <span className="font-medium">Recording...</span>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Recording Button */}
//                             {!sessionId ? (
//                                 <Button 
//                                     className="w-full bg-gradient-to-r from-primary to-secondary text-white"
//                                     onClick={startConversation}
//                                 >
//                                     <Sparkles className="w-4 h-4 mr-2" />
//                                     Start Conversation
//                                 </Button>
//                             ) : isRecording ? (
//                                 <Button 
//                                     className="w-full bg-destructive text-white"
//                                     onClick={stopRecording}
//                                 >
//                                     <StopCircle className="w-4 h-4 mr-2" />
//                                     Stop Recording
//                                 </Button>
//                             ) : (
//                                 <Button 
//                                     className="w-full bg-gradient-to-r from-primary to-secondary text-white"
//                                     onClick={startRecording}
//                                     disabled={isSpeaking || isTranscribing || isComplete}
//                                 >
//                                     <Mic className="w-4 h-4 mr-2" />
//                                     {isSpeaking ? 'AI Speaking...' : 'Start Talking'}
//                                 </Button>
//                             )}

//                             {/* Replay Audio */}
//                             {sessionId && audioRef.current?.src && (
//                                 <Button 
//                                     variant="outline"
//                                     size="sm"
//                                     className="w-full"
//                                     onClick={() => audioRef.current?.play()}
//                                 >
//                                     <Volume2 className="w-4 h-4 mr-2" />
//                                     Replay Question
//                                 </Button>
//                             )}
//                         </CardContent>
//                     </Card>

//                     {/* Step 2: Add Product Photo */}
//                     <Card className="border-2 hover:border-secondary/50 transition-all">
//                         <CardHeader>
//                             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
//                                 <ImageIcon className="w-6 h-6 text-white" />
//                             </div>
//                             <CardTitle>Step 2: Product Photo</CardTitle>
//                             <CardDescription>
//                                 Upload your product image (optional but recommended)
//                             </CardDescription>
//                         </CardHeader>
//                         <CardContent className="space-y-4">
//                             <Input 
//                                 type="file" 
//                                 accept="image/*" 
//                                 onChange={handleImageChange}
//                                 disabled={!isComplete || isUploading}
//                             />
                            
//                             {imageFile && !imageUrl && (
//                                 <p className="text-sm text-muted-foreground">
//                                     Selected: {imageFile.name}
//                                 </p>
//                             )}

//                             {imageUrl && (
//                                 <div className="text-center">
//                                     <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
//                                     <p className="text-sm text-green-600">Image uploaded!</p>
//                                 </div>
//                             )}
//                         </CardContent>
//                     </Card>
                    
//                     {/* Step 3: Generate Content */}
//                     <Card className="border-2 hover:border-accent/50 transition-all">
//                         <CardHeader>
//                             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
//                                 <Sparkles className="w-6 h-6 text-white" />
//                             </div>
//                             <CardTitle>Step 3: Generate</CardTitle>
//                             <CardDescription>
//                                 Create professional content from your conversation
//                             </CardDescription>
//                         </CardHeader>
//                         <CardContent>
//                             <Button 
//                                 className="w-full bg-gradient-to-r from-accent to-primary text-white"
//                                 onClick={uploadImageAndGenerate}
//                                 disabled={!isComplete || !imageFile || isUploading || isGenerating}
//                             >
//                                 {isUploading || isGenerating ? (
//                                     <>
//                                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                                         {isUploading ? 'Uploading...' : 'Generating...'}
//                                     </>
//                                 ) : (
//                                     <>
//                                         <Sparkles className="w-4 h-4 mr-2" />
//                                         Generate Content
//                                     </>
//                                 )}
//                             </Button>
//                         </CardContent>
//                     </Card>
//                 </div>

//                 {/* Generated Content Display */}
//                 {generatedContent && (
//                     <Card className="border-2">
//                         <CardHeader>
//                             <CardTitle className="flex items-center gap-2 text-2xl">
//                                 <Sparkles className="w-6 h-6 text-primary" />
//                                 <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//                                     Your Generated Content
//                                 </span>
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent className="space-y-6">
//                             {imageUrl && (
//                                 <div className="rounded-lg overflow-hidden border-2 border-primary/20">
//                                     <img src={imageUrl} alt="Product" className="w-full h-auto max-h-96 object-cover" />
//                                 </div>
//                             )}

//                             <div>
//                                 <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
//                                     <ImageIcon className="w-5 h-5 text-secondary" />
//                                     Product Description
//                                 </h4>
//                                 <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-4 rounded-lg border border-primary/10">
//                                     <p className="text-foreground leading-relaxed">
//                                         {generatedContent.description}
//                                     </p>
//                                 </div>
//                             </div>

//                             <div>
//                                 <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
//                                     <Sparkles className="w-5 h-5 text-accent" />
//                                     Social Media Captions
//                                 </h4>
//                                 <div className="bg-gradient-to-br from-secondary/5 to-accent/5 p-4 rounded-lg border border-secondary/10 whitespace-pre-line">
//                                     <p className="text-foreground leading-relaxed">
//                                         {generatedContent.captions}
//                                     </p>
//                                 </div>
//                             </div>

//                             <Button
//                                 onClick={resetConversation}
//                                 size="lg"
//                                 className="w-full h-12 bg-gradient-to-r from-primary to-secondary text-white"
//                             >
//                                 <Sparkles className="w-5 h-5 mr-2" />
//                                 Create Another Product
//                             </Button>
//                         </CardContent>
//                     </Card>
//                 )}

//                 {/* Debug Info (Remove in production) */}
//                 {process.env.NODE_ENV === 'development' && (
//                     <details className="mt-6">
//                         <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
//                             Debug Info
//                         </summary>
//                         <pre className="mt-2 p-4 bg-muted rounded-lg text-xs overflow-auto">
//                             {JSON.stringify({sessionId, progress, isComplete, collectedInfo, imageUrl}, null, 2)}
//                         </pre>
//                     </details>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Studio;

import { useState, useRef } from "react";
import { Mic, Image as ImageIcon, Wand2, Share2, LogOut, Square, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "../pages/LanguageSelection";

// API Configuration
const API_BASE_URL = 'http://127.0.0.1:5001';

const Studio = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [punjabiText, setPunjabiText] = useState("");
  const [englishText, setEnglishText] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(audioBlob);
        
        // Automatically transcribe after recording stops
        await transcribeAudio(audioBlob);
        
        // Stop all audio tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success("Recording started!");
    } catch (error) {
      console.error("Error starting recording:", error);
      toast.error(t('studio.error.recording'));
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.info("Recording stopped. Transcribing...");
    }
  };

  const transcribeAudio = async (blob: Blob) => {
    try {
      console.log("Transcribing audio blob of size:", blob.size);
      
      if (blob.size < 100) {
        toast.error("Recording is too short. Please record for at least 1 second.");
        return;
      }

      const formData = new FormData();
      formData.append('audio', blob, 'recording.webm');

      const response = await fetch(`${API_BASE_URL}/api/transcribe`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      console.log("Transcription response:", data);

      if (response.ok) {
        setPunjabiText(data.punjabi_text);
        toast.success("Audio transcribed successfully!");
      } else {
        console.error("Transcription error:", data.error);
        toast.error(data.error || "Failed to transcribe audio");
      }
    } catch (error) {
      console.error("Error transcribing audio:", error);
      toast.error("Failed to connect to server. Make sure backend is running on port 5001.");
    }
  };

  const handleTranslate = async () => {
    if (!punjabiText) {
      toast.error("Please record audio first");
      return;
    }

    setIsTranslating(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ punjabi_text: punjabiText }),
      });

      const data = await response.json();

      if (response.ok) {
        setEnglishText(data.english_text);
        toast.success("Translation completed!");
      } else {
        toast.error(data.error || "Failed to translate");
      }
    } catch (error) {
      console.error("Error translating:", error);
      toast.error(t('studio.error.translation'));
    } finally {
      setIsTranslating(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      
      // Upload image to backend
      const formData = new FormData();
      formData.append('image', file);

      try {
        const response = await fetch(`${API_BASE_URL}/api/upload_image`, {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (response.ok) {
          setImageUrl(data.image_url);
          toast.success("Image uploaded successfully!");
        } else {
          toast.error(data.error || "Failed to upload image");
        }
      } catch (error) {
        console.error("Error uploading image:", error);
        toast.error("Failed to upload image");
      }
    }
  };

  const handleGenerateContent = async () => {
    if (!englishText) {
      toast.error("Please translate your audio first");
      return;
    }

    setIsGenerating(true);
    toast.info(t('studio.generating'));

    try {
      const response = await fetch(`${API_BASE_URL}/api/generate_content`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          english_text: englishText,
          image_url: imageUrl || null,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const formattedContent = `${data.description}\n\n${data.captions}`;
        setGeneratedContent(formattedContent);
        toast.success("Content generated successfully!");
      } else {
        toast.error(data.error || "Failed to generate content");
      }
    } catch (error) {
      console.error("Error generating content:", error);
      toast.error(t('studio.error.generation'));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white text-xl">⭐</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t('dashboard.title')}
              </h1>
              <p className="text-xs text-muted-foreground">{t('studio.title')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Button variant="outline" className="gap-2">
              <Share2 className="w-4 h-4" />
              {t('nav.shareContent')}
            </Button>
            <Button variant="ghost" className="gap-2" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              {t('nav.logout')}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Wand2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">{t('studio.tagline')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">{t('studio.hero.title')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('studio.hero.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Step 1: Record Audio */}
          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3">
                    <Mic className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">{t('studio.step1.title')}</CardTitle>
                  <CardDescription>
                    {t('studio.step1.desc')}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className={`aspect-video rounded-lg flex flex-col items-center justify-center transition-all ${
                  isRecording 
                    ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary animate-pulse' 
                    : 'bg-muted border-2 border-dashed border-muted-foreground/20'
                }`}>
                  <Mic className={`w-12 h-12 mb-3 ${isRecording ? 'text-primary' : 'text-muted-foreground'}`} />
                  <p className="text-sm text-muted-foreground">
                    {isRecording ? t('studio.recording') : t('studio.clicktostart')}
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    onClick={handleStartRecording}
                    disabled={isRecording}
                    className="flex-1 h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-medium disabled:opacity-50"
                  >
                    <Mic className="w-4 h-4 mr-2" />
                    {isRecording ? t('studio.recording') : t('studio.startrecording')}
                  </Button>
                  
                  {isRecording && (
                    <Button
                      onClick={handleStopRecording}
                      variant="destructive"
                      className="h-12 px-6"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      {t('studio.stoprecording')}
                    </Button>
                  )}
                </div>

                {/* Punjabi Text Display */}
                {punjabiText && (
                  <div className="mt-4 p-4 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-primary">{t('studio.punjabitext')}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{punjabiText}</p>
                  </div>
                )}

                {/* Translate Button */}
                {punjabiText && !englishText && (
                  <Button
                    onClick={handleTranslate}
                    disabled={isTranslating}
                    className="w-full h-12 bg-gradient-to-r from-secondary to-accent hover:opacity-90 text-white font-medium"
                  >
                    <Languages className="w-4 h-4 mr-2" />
                    {isTranslating ? t('studio.translating') : t('studio.translate')}
                  </Button>
                )}

                {/* English Text Display */}
                {englishText && (
                  <div className="mt-4 p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-accent/5 border border-secondary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-secondary">{t('studio.englishtranslation')}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{englishText}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Add Product Photo */}
          <Card className="border-2 hover:border-secondary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-3">
                    <ImageIcon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">{t('studio.step2.title')}</CardTitle>
                  <CardDescription>
                    {t('studio.step2.desc')}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="aspect-video rounded-lg bg-muted border-2 border-dashed border-muted-foreground/20 flex flex-col items-center justify-center overflow-hidden">
                  {selectedImage ? (
                    <div className="relative w-full h-full">
                      <img
                        src={URL.createObjectURL(selectedImage)}
                        alt="Product preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="w-12 h-12 text-muted-foreground mb-3" />
                      <p className="text-sm text-muted-foreground">{t('studio.nofileselected')}</p>
                    </>
                  )}
                </div>
                <label htmlFor="image-upload">
                  <Button
                    type="button"
                    className="w-full h-12 bg-gradient-to-r from-secondary to-accent hover:opacity-90 text-white font-medium"
                    onClick={() => document.getElementById('image-upload')?.click()}
                  >
                    📷 {t('studio.chooseimage')}
                  </Button>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Generate Content */}
          <Card className="md:col-span-2 border-2 hover:border-accent/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-3">
                    <Wand2 className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">{t('studio.step3.title')}</CardTitle>
                  <CardDescription>
                    {t('studio.step3.desc')}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button
                  onClick={handleGenerateContent}
                  disabled={!englishText || isGenerating}
                  className="w-full h-14 bg-gradient-to-r from-accent via-secondary to-primary hover:opacity-90 text-white font-medium text-lg disabled:opacity-50"
                >
                  <Wand2 className="w-5 h-5 mr-2" />
                  {isGenerating ? t('studio.generating') : `✨ ${t('studio.generatecontent')}`}
                </Button>

                {generatedContent && (
                  <div className="mt-6 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Wand2 className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg">{t('studio.generatedcontent')}</h3>
                      <span className="ml-auto text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {t('studio.aipowered')}
                      </span>
                    </div>
                    <div className="bg-card p-4 rounded-lg border">
                      <p className="text-foreground whitespace-pre-wrap">{generatedContent}</p>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          navigator.clipboard.writeText(generatedContent);
                          toast.success("Copied to clipboard!");
                        }}
                      >
                        📋 {t('studio.copy')}
                      </Button>
                      <Button
                        className="flex-1 bg-gradient-to-r from-primary to-secondary text-white"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        {t('studio.share')}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Studio;

