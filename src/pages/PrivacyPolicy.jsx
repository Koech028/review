import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Shield, Lock, Info } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your privacy matters to us. This Privacy Policy explains how SyntheticsPRO collects, uses, and protects your personal information when you visit syntheticindicesreview.com.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <Shield className="w-10 h-10 text-primary mb-3" />
            <CardTitle>Information We Collect</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              <strong>Personal Information:</strong> If you contact us or subscribe to updates, we may collect your name and email address.<br/>
              <strong>Non-Personal Information:</strong> We may automatically collect browser type, device info, IP address, and anonymous usage data through analytics tools such as Google Analytics.<br/>
              <strong>Cookies:</strong> We use cookies to improve your experience, analyze traffic, and personalize content.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <Lock className="w-10 h-10 text-primary mb-3" />
            <CardTitle>How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              • To respond to your inquiries and support requests.<br/>
              • To improve our website’s functionality and user experience.<br/>
              • To send educational updates or newsletters (only with your consent).<br/>
              • To comply with legal or regulatory obligations.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <Info className="w-10 h-10 text-primary mb-3" />
            <CardTitle>Data Protection & Third-Party Services</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We implement reasonable technical and organizational safeguards to protect your information. We do not sell, rent, or trade your data with third parties.<br/>
              We may link to or embed content from external sites (e.g., broker websites, analytics tools, ad networks). These sites have their own privacy policies, and we encourage you to review them separately.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Your Rights & Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-3">
              You can request to:<br/>
              • Access or correct your personal data.<br/>
              • Unsubscribe from any mailing list.<br/>
              • Delete your information from our records.<br/>
              To exercise these rights, contact us at <a href="mailto:info@syntheticindicesreview.com" className="text-primary underline">info@syntheticindicesreview.com</a>.
            </p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

