"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Upload, FileText, Check, Sparkles, Zap, Shield, CreditCard, ArrowRight, Menu, X, Eraser } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar isScrolled={isScrolled} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      <main>
        <HeroSection />
        <FeaturesSection />
        <UploadSection />
        <PricingSection />
      </main>

      <Footer />
    </div>
  );
}

function Navbar({ isScrolled, mobileMenuOpen, setMobileMenuOpen }: { isScrolled: boolean; mobileMenuOpen: boolean; setMobileMenuOpen: (v: boolean) => void }) {
  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-b" : "bg-transparent")}>
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            <Eraser size={20} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            ScriptEraser
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="#upload" className="text-sm font-medium hover:text-primary transition-colors">Try Demo</Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-sm">Sign In</Button>
          <Link href="#upload" className={cn(buttonVariants(), "rounded-full")}>
            Get Started
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b"
          >
            <div className="flex flex-col p-4 gap-4">
              <Link href="#features" onClick={() => setMobileMenuOpen(false)}>Features</Link>
              <Link href="#upload" onClick={() => setMobileMenuOpen(false)}>Try Demo</Link>
              <Link href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
              <hr />
              <Button variant="outline" className="w-full">Sign In</Button>
              <Link href="#upload" onClick={() => setMobileMenuOpen(false)} className={cn(buttonVariants(), "w-full")}>
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground text-xs font-semibold uppercase tracking-wide mb-6">
            <Sparkles size={12} />
            <span>AI-Powered Handwriting Removal</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Clear the Ink,<br />
            <span className="text-primary">Keep the Content.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Instantly remove handwriting, notes, and scribbles from your documents and homework papers while strictly preserving the original printed text and layout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#upload" className={cn(buttonVariants({ size: "lg" }), "rounded-full text-base px-8 h-12 shadow-lg shadow-primary/20")}>
              Start Erasing Now
            </Link>
            <Link href="#features" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full text-base px-8 h-12")}>
              View Examples
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-background bg-zinc-200 flex items-center justify-center text-xs font-medium`}>U{i}</div>
              ))}
            </div>
            <p>Trusted by 10,000+ students & pros</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg aspect-[3/4] rounded-2xl shadow-2xl overflow-hidden border bg-zinc-100"
        >
          <div className="absolute inset-0 bg-zinc-200 flex items-center justify-center">
            {/* Image Comparison Component Placeholder */}
             <ImageComparison />
          </div>
        </motion.div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 -z-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -z-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-50" />
    </section>
  );
}

function ImageComparison() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
  
    const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
      if (!isDragging || !containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = ('touches' in event ? event.touches[0].clientX : event.clientX) - rect.left;
      const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      
      setSliderPosition(percentage);
    };
  
    return (
      <div 
        ref={containerRef}
        className="relative w-full h-full select-none cursor-ew-resize group"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      >
        <Image 
          src="/hero-after.png" 
          alt="Clean Document" 
          fill 
          className="object-cover"
          priority
        />
        
        <div 
          className="absolute inset-0 overflow-hidden" 
          style={{ width: `${sliderPosition}%` }}
        >
          <Image 
            src="/hero-before.png" 
            alt="Original Document" 
            fill 
            className="object-cover object-left" 
            priority
          />
        </div>
  
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg z-10 flex items-center justify-center"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary">
            <div className="flex gap-0.5">
                <div className="w-0.5 h-3 bg-current/50 rounded-full" />
                <div className="w-0.5 h-3 bg-current/50 rounded-full" />
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm pointer-events-none">
          Original
        </div>
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm pointer-events-none">
          Cleaned
        </div>
      </div>
    );
  }

function FeaturesSection() {
    const features = [
      {
        icon: <Zap className="w-6 h-6 text-yellow-500" />,
        title: "Lightning Fast",
        description: "Get clean documents in seconds. Our optimized AI model processes pages instantly."
      },
      {
        icon: <Shield className="w-6 h-6 text-green-500" />,
        title: "Privacy First",
        description: "Your files are processed securely and automatically deleted after 1 hour."
      },
      {
        icon: <FileText className="w-6 h-6 text-blue-500" />,
        title: "Quality Preserved",
        description: "We only remove the handwriting. Printed text, lines, and diagrams stay razor sharp."
      },
      {
        icon: <CreditCard className="w-6 h-6 text-purple-500" />,
        title: "Affordable Pricing",
        description: "Pay as you go with credits or subscribe for unlimited access. No hidden fees."
      }
    ];
  
    return (
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose ScriptEraser?</h2>
            <p className="text-muted-foreground">The most advanced handwriting removal tool on the market, built for students, teachers, and professionals.</p>
          </div>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-background rounded-xl border flex items-center justify-center mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

function UploadSection() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null);
        }
    };

    const handleProcess = async () => {
        if (!file) return;
        setIsProcessing(true);
        setResult(null);

        const uploadFile = async (token?: string) => {
             const formData = new FormData();
            formData.append("file", file);

            const headers: Record<string, string> = {};
            if (token) {
                headers['x-huggingface-token'] = token;
            }

            const response = await fetch("/api/remove-handwriting", {
                method: "POST",
                headers: headers,
                body: formData,
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Failed to process image");
            }

            const blob = await response.blob();
            return URL.createObjectURL(blob);
        }

        try {
            const url = await uploadFile();
            setResult(url);
        } catch (error: any) {
            console.error("Error:", error);
            
            if (error.message && error.message.includes("Missing Hugging Face Token")) {
                const token = window.prompt("Please enter your Hugging Face API Token to use the AI model:");
                if (token) {
                    try {
                        const url = await uploadFile(token);
                        setResult(url);
                        return; // Success on retry
                    } catch (retryError) {
                        alert("Retry failed:" + retryError);
                    }
                }
            } else {
                 alert(error.message || "Failed to process image. Please try again.");
            }
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <section id="upload" className="py-24">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-xl overflow-hidden border">
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 md:p-12 flex flex-col justify-center">
                            <h2 className="text-3xl font-bold mb-4">Try it for free</h2>
                            <p className="text-muted-foreground mb-8">
                                Upload a document to see the magic happen. 
                                <br/> 
                                <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                                    Demo Mode
                                </span>
                            </p>
                            
                            <div 
                                className="border-2 border-dashed border-input hover:border-primary/50 transition-colors rounded-xl p-8 text-center cursor-pointer bg-muted/20"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                                    <Upload className="w-6 h-6 text-primary" />
                                </div>
                                <p className="font-medium">Click to upload or drag & drop</p>
                                <p className="text-xs text-muted-foreground mt-2">JPG, PNG up to 10MB</p>
                            </div>

                            {file && (
                                <div className="mt-6">
                                    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg mb-4">
                                        <div className="w-10 h-10 bg-background rounded overflow-hidden relative">
                                            {preview && <Image src={preview} alt="Preview" fill className="object-cover" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{file.name}</p>
                                            <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                        <button onClick={() => { setFile(null); setPreview(null); setResult(null); }} className="text-muted-foreground hover:text-foreground">
                                            <X size={16} />
                                        </button>
                                    </div>
                                    <Button onClick={handleProcess} disabled={isProcessing} className="w-full h-12 text-base shadow-lg shadow-primary/20">
                                        {isProcessing ? (
                                            <>
                                                <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                                                Erasing Handwriting...
                                            </>
                                        ) : (
                                            "Remove Handwriting"
                                        )}
                                        
                                    </Button>
                                </div>
                            )}
                        </div>

                        <div className="bg-zinc-900 flex items-center justify-center p-8 relative min-h-[400px]">
                             {/* Background Grid */}
                             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                             
                             {result ? (
                                 <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="relative w-full aspect-[3/4] max-w-[300px] bg-white rounded-lg shadow-2xl overflow-hidden"
                                 >
                                     <Image src={result} alt="Result" fill className="object-cover" />
                                     <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                                         <a href={result} download="clean-document.png" className="contents">
                                            <Button size="sm" variant="secondary" className="shadow-lg pointer-events-auto">Download Result</Button>
                                         </a>
                                     </div>
                                 </motion.div>
                             ) : (
                                <div className="text-center text-zinc-500">
                                    <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto mb-4">
                                        <FileText size={32} className="opacity-50 text-white" />
                                    </div>
                                    <p>Result will appear here</p>
                                </div>
                             )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function PricingSection() {
    return (
        <section id="pricing" className="py-20 bg-muted/30">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-muted-foreground">Start for free, then choose a plan that fits your needs.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Free Plan */}
                    <div className="bg-card p-8 rounded-2xl border shadow-sm">
                        <div className="mb-6">
                            <h3 className="font-semibold text-xl">Starter</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold">$0</span>
                                <span className="text-muted-foreground ml-1">/mo</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">Perfect for trying it out.</p>
                        </div>
                        <ul className="space-y-3 mb-8">
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> 3 Images per month</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Standard Quality</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> 48h Support</li>
                        </ul>
                        <Link href="#upload" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                            Get Started
                        </Link>
                    </div>

                    {/* Pro Plan (Best Value) */}
                    <div className="bg-card p-8 rounded-2xl border-2 border-primary shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                        <div className="mb-6">
                            <h3 className="font-semibold text-xl text-primary">Pro Subscription</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold">$9</span>
                                <span className="text-muted-foreground ml-1">/mo</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">For students & power users.</p>
                        </div>
                         <ul className="space-y-3 mb-8">
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Unlimited Images</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> High Resolution</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Priority Support</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Bulk Upload</li>
                        </ul>
                        <Link href="#upload" className={cn(buttonVariants(), "w-full")}>
                            Subscribe Now
                        </Link>
                    </div>

                    {/* Credit Pack */}
                    <div className="bg-card p-8 rounded-2xl border shadow-sm">
                        <div className="mb-6">
                            <h3 className="font-semibold text-xl">Credit Pack</h3>
                            <div className="mt-2 flex items-baseline">
                                <span className="text-3xl font-bold">$15</span>
                                <span className="text-muted-foreground ml-1">/pack</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">Pay as you go. No sub.</p>
                        </div>
                         <ul className="space-y-3 mb-8">
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> 50 Credits</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Credits never expire</li>
                             <li className="flex items-center text-sm"><Check className="w-4 h-4 text-primary mr-2" /> Share with team</li>
                        </ul>
                        <Link href="#upload" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                            Buy Credits
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-background border-t py-12">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-primary-foreground">
                                <Eraser size={14} />
                            </div>
                            <span className="font-bold">ScriptEraser</span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            The smartest way to digitized your handwritten notes and homework. Clean, clear, and ready to share.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#features">Features</Link></li>
                            <li><Link href="#pricing">Pricing</Link></li>
                            <li><Link href="#">API</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                         <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#">About</Link></li>
                            <li><Link href="#">Blog</Link></li>
                            <li><Link href="#">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>&copy; 2024 ScriptEraser Inc. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
