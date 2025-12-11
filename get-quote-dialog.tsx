import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

export function GetQuoteDialog({ triggerText = "Get a Quote", className = "" }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "919063022451";
    const text = `Hi Lyf Technologies, I'm interested in *${service || "your services"}*.\n\n*Name:* ${name}\n*Message:* ${message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={className}>{triggerText}</Button>
      </DialogTrigger>
      <DialogContent className="glass border-white/10 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display font-bold text-center">Get a Free Quote</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-gray-300">Name</Label>
            <Input 
              id="name" 
              placeholder="Your Name" 
              className="bg-white/5 border-white/10 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="service" className="text-gray-300">Service Needed</Label>
            <Select onValueChange={setService}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent className="bg-[#0a0a1f] border-white/10 text-white">
                <SelectItem value="Web Designing">Web Designing</SelectItem>
                <SelectItem value="App Development">App Development</SelectItem>
                <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                <SelectItem value="Insurance">Insurance Services</SelectItem>
                <SelectItem value="Software">Custom Software</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message" className="text-gray-300">Message (Optional)</Label>
            <Textarea 
              id="message" 
              placeholder="Tell us a bit about your project..." 
              className="bg-white/5 border-white/10 text-white"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>
        <Button 
          onClick={handleWhatsAppRedirect}
          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold h-12 text-lg shadow-[0_0_20px_-5px_#25D366]"
        >
          <MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp
        </Button>
      </DialogContent>
    </Dialog>
  );
}
