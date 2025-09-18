"use client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ContactForm from "@/components/Contact-form";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";

const ContactPage = () => {

  const socialIcons = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ]
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="commonBanner">
          <figure className="banner">
            <Image src="/contact-banner.jpg" alt="contact poster" width={1920} height={360} />
          </figure>
        </div>
        <div className="contact-section py-[60px]">
          <div className="container mx-auto px-4">
            <div className="contact-info-wrapper">
              <div className="contact-info-side">
                <h4>Visit Us at</h4>
                <div className="space-y-3 text-gray-700 mt-6">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-6 h-6" />
                    <span>123 Real Estate Ave, City, State 12345</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-6 h-6" />
                    <Link href="tel:1555123-4567">+1 (555) 123-4567</Link>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-6 h-6" />
                    <Link href="mailto:info@primeproperties.com">info@primeproperties.com</Link>
                  </div>
                </div>
                <div className="flex space-x-4 mt-[50px]">
                  {socialIcons.map((social, index) => {
                    const IconComponent = social.icon
                    return (
                      <a
                        key={index}
                        href={social.href}
                        aria-label={social.label}
                        className="text-gray-400 hover:text-black transition-colors duration-200"
                      >
                        <IconComponent className="w-6 h-6" />
                      </a>
                    )
                  })}
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
          <div className="mt-[60px]">
            <iframe src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d5207.953734570499!2d88.45280848259624!3d22.632176247002967!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1756141511582!5m2!1sen!2sin" width="100%" height="450" style={{border:0}} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
        <Footer />
        <WhatsAppChat />
      </div>
    </>
  )
}

export default ContactPage