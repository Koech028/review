import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FileText, AlertTriangle, Scale } from "lucide-react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms and Conditions</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            By accessing or using syntheticindicesreview.com, you agree to these Terms and Conditions. Please read them carefully.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <FileText className="w-10 h-10 text-primary mb-3" />
            <CardTitle>1. Use of Content</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              All information on this Website is for educational and informational purposes only. We are not a licensed financial institution or broker, and we do not offer trading, investment, or financial advice. Always perform your own due diligence before opening an account or trading online.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <Scale className="w-10 h-10 text-primary mb-3" />
            <CardTitle>2. Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              All text, graphics, logos, and media belong to SyntheticsPRO unless otherwise stated. You may share our content for personal use or education, but you must credit SyntheticsPRO with a link back to our site.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <FileText className="w-10 h-10 text-primary mb-3" />
            <CardTitle>3. External Links and Affiliates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Our reviews and articles may contain links to third-party websites or affiliate programs. We are not responsible for the content, privacy, or accuracy of those websites. Some links may generate a commission — this supports our work without extra cost to you.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <AlertTriangle className="w-10 h-10 text-primary mb-3" />
            <CardTitle>4. User Responsibilities</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              By using this Website, you agree not to:
              <ul className="list-disc list-inside mt-2">
                <li>Misuse or distribute our content without permission.</li>
                <li>Post or transmit harmful, fraudulent, or illegal materials.</li>
                <li>Violate any applicable laws or advertising policies.</li>
              </ul>
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <Scale className="w-10 h-10 text-primary mb-3" />
            <CardTitle>5. Disclaimer of Liability</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Trading synthetic indices involves risk. SyntheticsPRO and its authors are not liable for any financial loss or damage resulting from actions taken based on information provided on this Website.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <FileText className="w-10 h-10 text-primary mb-3" />
            <CardTitle>6. Changes to These Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We may update these Terms at any time. Continued use of the Website means you accept the updated Terms.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>7. Contact Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              For questions or concerns, please reach us at <a href="mailto:info@syntheticindicesreview.com" className="text-primary underline">info@syntheticindicesreview.com</a>.
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default TermsAndConditions;
