import { useState, useRef, useEffect } from 'react';
import { X, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import pvaLogo from '@/assets/pva-logo.png';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi! How can we help you today? Ask about our drone services, pricing, or service areas.", isUser: false }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote') || lowerMessage.includes('rate') || lowerMessage.includes('how much')) {
      return "Our pricing depends on the project scope and deliverables. For a detailed custom quote, fill out our free quote form at /contact or call us at (281) 961-6324. We offer competitive rates across all our services.";
    }

    if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('do you') || lowerMessage.includes('what can')) {
      return "We offer a full range of aerial and ground services:\n\n• Aerial Photography & Videography (4K drone footage)\n• Ground Photography & Videography\n• Photogrammetry & 2D/3D Mapping\n• GIS Services & Spatial Analysis\n• AR Overlays (Trimble SiteVision)\n• LiDAR Scanning (coming soon)\n\nWant details on a specific service? Or get a free quote at /contact.";
    }

    if (lowerMessage.includes('area') || lowerMessage.includes('location') || lowerMessage.includes('where') || lowerMessage.includes('houston') || lowerMessage.includes('texas') || lowerMessage.includes('dallas') || lowerMessage.includes('austin') || lowerMessage.includes('san antonio')) {
      return "We're based in Houston and serve all of Texas. We frequently work in Houston, Dallas, Austin, San Antonio, and surrounding areas. We also travel for larger projects. Ready to get started? Request a free quote at /contact.";
    }

    if (lowerMessage.includes('photogrammetry') || lowerMessage.includes('3d') || lowerMessage.includes('mapping') || lowerMessage.includes('orthomosaic') || lowerMessage.includes('2d')) {
      return "Photogrammetry creates accurate 2D orthomosaic maps and 3D models from aerial imagery. It's ideal for construction progress tracking, volumetric measurements, and site surveys. Typical turnaround is 3-5 business days. Learn more at /services/photogrammetry/ or request a free quote at /contact.";
    }

    if (lowerMessage.includes('lidar') || lowerMessage.includes('scan') || lowerMessage.includes('point cloud')) {
      return "Our LiDAR services use the Zenmuse L2 sensor for highly accurate terrain mapping, vegetation analysis, and detailed 3D point clouds. Great for infrastructure, utilities, and forestry projects. Learn more at /services/lidar-virtual-tours/ or get a free quote at /contact.";
    }

    if (lowerMessage.includes('aerial') || lowerMessage.includes('drone') || lowerMessage.includes('photo') || lowerMessage.includes('video') || lowerMessage.includes('footage')) {
      return "We provide professional 4K drone photography and videography for construction, real estate, events, and marketing. Our FAA Part 107 certified pilots capture stunning aerial footage with DJI Mavic 3 and Matrice platforms. See our work at /projects or get a free quote at /contact.";
    }

    if (lowerMessage.includes('gis') || lowerMessage.includes('spatial') || lowerMessage.includes('geographic')) {
      return "Our GIS services include spatial data analysis, custom map creation, data layer integration, and CAD integration. Brian holds a Certificate in GIS from UCLA Extension. Learn more at /services/gis-services/ or request a free quote at /contact.";
    }

    if (lowerMessage.includes('ar') || lowerMessage.includes('augment') || lowerMessage.includes('trimble') || lowerMessage.includes('sitevision') || lowerMessage.includes('pix4d')) {
      return "We offer Trimble SiteVision and Pix4Dcatch augmented reality services for visualizing underground utilities, BIM models, and proposed designs overlaid on the real-world job site. Learn more at /services/ar-overlays/ or get a free quote at /contact.";
    }

    if (lowerMessage.includes('time') || lowerMessage.includes('turnaround') || lowerMessage.includes('deliver') || lowerMessage.includes('fast') || lowerMessage.includes('quick') || lowerMessage.includes('how long')) {
      return "Standard turnaround times:\n\n• Photos/Video: 24-48 hours\n• Photogrammetry: 3-5 business days\n• LiDAR: 3-5 business days\n\nRush options available for urgent projects. Get a free quote at /contact.";
    }

    if (lowerMessage.includes('faa') || lowerMessage.includes('certified') || lowerMessage.includes('license') || lowerMessage.includes('legal') || lowerMessage.includes('insur')) {
      return "All our pilots are FAA Part 107 certified for commercial drone operations. We carry $2M in liability insurance and are fully compliant with all federal and local regulations. Brian also holds a Certificate in GIS from UCLA Extension.";
    }

    if (lowerMessage.includes('construction') || lowerMessage.includes('progress')) {
      return "Construction progress documentation is one of our specialties. We offer weekly/monthly aerial documentation, orthomosaic maps for progress comparison, 3D models for stakeholder presentations, and volumetric calculations. See examples in our portfolio at /projects or request a free quote at /contact.";
    }

    if (lowerMessage.includes('real estate') || lowerMessage.includes('property') || lowerMessage.includes('home') || lowerMessage.includes('listing')) {
      return "Our real estate aerial photography showcases properties from stunning perspectives. We offer drone photos, videos, virtual tours, and twilight shots that help properties sell faster. See our portfolio at /projects or get a free quote at /contact.";
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('call') || lowerMessage.includes('email') || lowerMessage.includes('reach') || lowerMessage.includes('talk')) {
      return "You can reach us at:\n\n• Phone: (281) 961-6324\n• Email: info@peakvalleyaerials.com\n• Or fill out our contact form at /contact\n\nWe typically respond within a few hours during business hours (Mon-Fri, 7AM-7PM).";
    }

    if (lowerMessage.includes('portfolio') || lowerMessage.includes('work') || lowerMessage.includes('example') || lowerMessage.includes('sample') || lowerMessage.includes('project')) {
      return "You can browse our full portfolio of aerial photography, photogrammetry, and mapping projects at /projects. We also have a dedicated gallery page at /gallery showcasing our best imagery. Want to discuss your project? Get a free quote at /contact.";
    }

    if (lowerMessage.includes('about') || lowerMessage.includes('who') || lowerMessage.includes('company') || lowerMessage.includes('team') || lowerMessage.includes('brian')) {
      return "Peak Valley Aerials is a Houston-based drone photography and aerial data company founded by Brian Austin. With over a decade of photography experience, a Certificate in GIS, and FAA Part 107 certification, we serve construction, engineering, and real estate clients across Texas. Learn more at /about.";
    }

    if (lowerMessage.includes('equipment') || lowerMessage.includes('drone') || lowerMessage.includes('camera') || lowerMessage.includes('gear')) {
      return "We use enterprise-grade equipment:\n\n• DJI Mavic 3 Cine for aerial photography\n• DJI Matrice 4E with Zenmuse cameras\n• Zenmuse L2 LiDAR sensor\n• Trimble SiteVision for AR\n• Pix4Dmapper for photogrammetry processing\n\nGet a free quote at /contact.";
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('good')) {
      return "Hello! Welcome to Peak Valley Aerials. How can I help you today? Feel free to ask about our services, pricing, or anything else. You can also get a free quote at /contact.";
    }

    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're welcome! If you need anything else, feel free to ask. You can also get a free quote at /contact or call us at (281) 961-6324.";
    }

    return "Thanks for your message! I can help with questions about our services, pricing, turnaround times, service areas, and more. For a personalized response, you can:\n\n• Call: (281) 961-6324\n• Get a free quote: /contact\n• Browse our work: /projects";
  };

  const renderMessageText = (text: string) => {
    // Convert /path links to clickable links
    const parts = text.split(/(\/[a-z][a-z0-9\-\/]*)/g);
    return parts.map((part, i) => {
      if (part.match(/^\/[a-z][a-z0-9\-\/]*$/)) {
        return (
          <a
            key={i}
            href={part}
            className="text-primary underline hover:no-underline font-medium"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(false);
              window.location.href = part;
            }}
          >
            {part === '/contact' ? 'Get Free Quote' : part}
          </a>
        );
      }
      return part;
    });
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const aiResponse: Message = {
        id: Date.now() + 1,
        text: getAIResponse(inputValue),
        isUser: false
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/12819616324?text=Hi%20Peak%20Valley%20Aerials!%20I%27m%20interested%20in%20your%20drone%20services.', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Panel */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[370px] max-w-[calc(100vw-3rem)] bg-background border border-border rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1.5">
                <img src={pvaLogo} alt="PVA" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Peak Valley Aerials</h3>
                <p className="text-xs text-primary-foreground/70">Typically replies instantly</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="h-[320px] overflow-y-auto p-4 space-y-3 bg-muted/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!message.isUser && (
                  <div className="w-7 h-7 rounded-full bg-white border border-border flex items-center justify-center mr-2 mt-1 flex-shrink-0 p-1">
                    <img src={pvaLogo} alt="" className="w-full h-full object-contain" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                    message.isUser
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-background border border-border text-foreground rounded-bl-sm'
                  }`}
                >
                  {message.isUser ? message.text : renderMessageText(message.text)}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* WhatsApp Button */}
          <div className="px-4 py-2 border-t border-border bg-background">
            <Button
              onClick={openWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white"
            >
              <Phone className="h-4 w-4 mr-2" />
              Chat on WhatsApp
            </Button>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-background flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1"
            />
            <Button
              onClick={handleSend}
              size="icon"
              disabled={!inputValue.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      {isOpen ? (
        <Button
          onClick={() => setIsOpen(false)}
          size="icon"
          className="w-14 h-14 rounded-full shadow-lg transition-all duration-300 bg-muted text-foreground hover:bg-muted/80"
        >
          <X className="h-6 w-6" />
        </Button>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 pl-5 pr-2 py-2"
        >
          <span className="text-sm font-medium whitespace-nowrap">Chat with us</span>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1.5">
            <img src={pvaLogo} alt="" className="w-full h-full object-contain" />
          </div>
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
