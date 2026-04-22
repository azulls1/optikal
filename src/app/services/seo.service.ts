import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  setPageSeo(pageTitle: string, description: string, keywords: string): void {
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  setOpticianJsonLd(): void {
    const existing = this.document.querySelector('script[type="application/ld+json"]');
    if (existing) existing.remove();

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Optician',
      'name': 'Óptica Principal',
      'telephone': '+1-555-0123',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '123 Calle Principal',
        'addressLocality': 'Ciudad',
        'addressRegion': 'Estado',
        'postalCode': '12345',
        'addressCountry': 'MX'
      },
      'openingHours': 'Mo-Fr 09:00-18:00,Sa 09:00-14:00',
      'priceRange': '$$',
      'sameAs': [
        'https://facebook.com/optica-principal',
        'https://instagram.com/optica-principal'
      ]
    });
    this.document.head.appendChild(script);
  }
}
