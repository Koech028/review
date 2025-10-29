// src/pages/Contact.jsx
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { contactsAPI } from "@/api/contactsAPI";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await contactsAPI.create(formData);
      toast({ title: "Message sent successfully!" });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast({ title: "Failed to send message", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // Only Facebook and Telegram
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/16rYn1ryiL/",
      icon: (
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: "hover:bg-blue-600 hover:text-white"
    },
    {
      name: "Telegram",
      href: "https://t.me/syntheticsPROacademy",
      icon: (
        <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="120" cy="120" r="120" fill="#37AEE2"/>
          <path d="M48 120L192 72L144 192L72 144L48 120Z" fill="white"/>
        </svg>
      ),
      color: "hover:bg-blue-500 hover:text-white"
    }
  ];

  return (
    <>
      <Navigation />
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-lg border border-border">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl font-semibold text-center">
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <p className="text-center mb-6 text-muted-foreground text-sm md:text-base">
                Have a question, project, or partnership idea? Fill out the form below or reach us directly.
              </p>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8 text-center">
                <div className="flex flex-col items-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <Mail className="w-5 h-5 md:w-6 md:h-6 mb-2 text-primary" />
                  <p className="text-xs md:text-sm break-all">info@syntheticindicesreview.com</p>
                </div>
                <div className="flex flex-col items-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <Phone className="w-5 h-5 md:w-6 md:h-6 mb-2 text-primary" />
                  <p className="text-xs md:text-sm">+254740580925</p>
                </div>
                <div className="flex flex-col items-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 mb-2 text-primary" />
                  <p className="text-xs md:text-sm">Nairobi, Kenya</p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 md:p-4 rounded-full bg-muted/50 transition-all duration-300 transform hover:scale-110 ${social.color} text-foreground`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="space-y-3 md:space-y-4">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full text-sm md:text-base"
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full text-sm md:text-base"
                  />
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full text-sm md:text-base resize-vertical min-h-[100px]"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full text-sm md:text-base" 
                  disabled={loading}
                  size="lg"
                >
                  <Send className="w-4 h-4 mr-2" /> 
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;
