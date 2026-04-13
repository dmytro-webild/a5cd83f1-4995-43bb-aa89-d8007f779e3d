"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="medium"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Rooms",
          id: "rooms",
        },
        {
          name: "Contact",
          id: "contact",
        },
      
        { name: "Blog", id: "/blog" },
]}
      brandName="Grand Aura Hotel"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Where Serenity Meets Elegance"
      description="Experience unparalleled hospitality in the heart of the city. Grand Aura offers a sanctuary of refinement, blending timeless charm with modern luxury for the discerning traveler."
      tag="Luxury Resort & Spa"
      imageSrc="http://img.b2bpic.net/free-photo/view-luxurious-villa-with-modern-architectural-design_23-2151694111.jpg"
      imageAlt="Grand Aura Hotel exterior"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="A Legacy of Hospitality"
      description="Founded on the principles of quiet luxury, Grand Aura Hotel provides a refined experience for those who appreciate attention to detail and personal space."
      bulletPoints={[
        {
          title: "Bespoke Service",
          description: "Dedicated concierge team available 24/7.",
        },
        {
          title: "Culinary Excellence",
          description: "Authentic dining experiences prepared by master chefs.",
        },
        {
          title: "Wellness Sanctuary",
          description: "Full-service spa and fitness retreat.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/empty-hotel-lounge-with-cozy-furniture_482257-67425.jpg"
      imageAlt="Hotel lounge design"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="one-large-right-three-stacked-left"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Grand Suite",
          price: "From $590/night",
          imageSrc: "http://img.b2bpic.net/free-photo/bathrobe-modern-bathtub_1203-1498.jpg",
        },
        {
          id: "2",
          name: "Deluxe King",
          price: "From $350/night",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-modern-bedroom-suite-hotel-with-tv-cabinet_105762-2276.jpg",
        },
        {
          id: "3",
          name: "Classic Queen",
          price: "From $280/night",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-chair-reading-newspaper_23-2148161263.jpg",
        },
        {
          id: "4",
          name: "Junior Suite",
          price: "From $420/night",
          imageSrc: "http://img.b2bpic.net/free-photo/abandoned-sanitarium_181624-18703.jpg",
        },
        {
          id: "5",
          name: "Executive Room",
          price: "From $490/night",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-pregnant-woman-laying-bed_23-2149072928.jpg",
        },
        {
          id: "6",
          name: "Signature Loft",
          price: "From $650/night",
          imageSrc: "http://img.b2bpic.net/free-photo/contemporary-living-room_1150-12613.jpg",
        },
      ]}
      title="Our Signature Accommodations"
      description="Discover comfort in our meticulously designed rooms and suites, each crafted for a restful and memorable stay."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Elena Vance",
          role: "Journalist",
          company: "Global Travel Daily",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-sitting-restaurant-gesture-thump-up_114579-92436.jpg",
        },
        {
          id: "2",
          name: "Marcus Thorne",
          role: "Entrepreneur",
          company: "Innovate Labs",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/old-people-having-fun-beach_23-2149578971.jpg",
        },
        {
          id: "3",
          name: "Sarah Jenkins",
          role: "Creative Director",
          company: "Studio X",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-traveler-cap-with-backpack-camera-takes-pictures-travel-photography_1321-1962.jpg",
        },
        {
          id: "4",
          name: "David Wu",
          role: "Architect",
          company: "Urban Design Corp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-old-man-airport-with-suitcase_1157-33369.jpg",
        },
        {
          id: "5",
          name: "Julia Rossi",
          role: "Chef",
          company: "Culinary Arts Monthly",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-outdoor-portrait-confident-stylish-girl-sunglasses-wearing-cap-dark-jacket-is-putting-her-hands-chest-against-lake-with-boats_291650-2428.jpg",
        },
      ]}
      title="Guest Reflections"
      description="Hear from guests who have found their home away from home at Grand Aura."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Inquire"
      title="Begin Your Journey"
      description="Reach out to our concierge for special inquiries or private booking assistance."
      imageSrc="http://img.b2bpic.net/free-photo/empty-chairs-grass-field-mountains-nature_53876-23280.jpg"
      mediaAnimation="slide-up"
      buttonText="Inquire Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Property",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Accommodations",
              href: "#rooms",
            },
            {
              label: "Wellness Spa",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Concierge",
              href: "#contact",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Grand Aura Hotel. All Rights Reserved."
      bottomRightText="Privacy Policy | Terms of Service"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
