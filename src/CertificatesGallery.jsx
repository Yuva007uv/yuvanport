import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CertificatesGallery.css';

gsap.registerPlugin(ScrollTrigger);

const certificateImages = [
  '/certi/IMG-20250719-WA0000.jpg.jpeg',
  '/certi/IMG-20250730-WA0002.jpg.jpeg',
  '/certi/IMG-20260127-WA0009.jpg.jpeg',
  '/certi/IMG_20260328_080751.jpg.jpeg',
  '/certi/IMG_20260328_081122.jpg.jpeg',
  '/certi/IMG_20260328_081226.jpg.jpeg',
  '/certi/IMG_20260328_081326.jpg.jpeg',
  '/certi/IMG_20260503_143357.jpg.jpeg',
  '/certi/yuvanshankar.png'
];

export default function CertificatesGallery() {
  const galleryRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const cards = galleryRef.current.querySelectorAll('.cert-card');
    
    // Initial state: hidden slightly down
    gsap.set(cards, { 
      y: 50,
      opacity: 0
    });

    // Clean staggered fade-up animation
    gsap.to(cards, {
      scrollTrigger: {
        trigger: galleryRef.current,
        start: 'top 80%',
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if(t.vars.trigger === galleryRef.current) t.kill();
      });
    };
  }, []);

  return (
    <div className="stack-card-content certificates-section-content" id="certificates" ref={galleryRef}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '16px' }}>
          My Achievements
        </div>
        <div style={{ flex: 1, height: '2px', backgroundColor: '#ff3333' }}></div>
      </div>
      
      <h2 className="section-title contact-section-red-title" style={{ marginBottom: '60px' }}>
        Certifi<span>cates</span>
      </h2>

      <div className="cert-gallery-container">
        {certificateImages.map((src, idx) => (
          <div key={idx} className="cert-card" onClick={() => setSelectedImage(src)}>
            <img src={src} alt={`Certificate ${idx + 1}`} className="cert-img" />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="cert-modal" onClick={() => setSelectedImage(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedImage(null)}>×</button>
            <img src={selectedImage} alt="Certificate Fullscreen" className="cert-modal-img" />
          </div>
        </div>
      )}

      <div className="cert-pdf-container">
        <a 
          href="/certi/n8n Participation Certificate - Yuvanshankar M (1).pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px', zIndex: 10, position: 'relative' }}
        >
          View n8n Certificate
          <span style={{ fontSize: '1.2rem' }}>↗</span>
        </a>
      </div>
    </div>
  );
}
