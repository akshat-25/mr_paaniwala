import { CommonModule, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {

  product: any | undefined;
  products: any[] = [];
  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private location: Location
  ) { }
  ngOnInit(): void {
    this.products = [
      {
        id: 1,
        name: 'Swift Model - Black',
        description: 'Triple Purification Technology, RO removes dissolved impurities, heavy metals, and salts. UV kills bacteria and viruses with high-efficiency ultraviolet light. UF filters out physical impurities and microorganisms without affecting essential minerals.',
        imageUrl: 'swift-model-black.JPG',
        additionalImages: [
          'swift-model-black-1.JPG',
          'swift-model-black-2.JPG',
        ]
      },
      {
        id: 2,
        name: 'Swift Model - White',
        description: 'Experience triple-layered protection with the Swift model — combining RO, UV, and UF technologies for crystal-clear, safe drinking water. Sleek, stylish, and powerful, it is designed to fit perfectly into modern homes.',
        imageUrl: 'swift-model-white.JPG',
        additionalImages: [
          'swift-model-white-1.JPG',
          'swift-model-white-2.JPG',
        ]
      },
      {
        id: 3,
        name: 'Arise Model - Black',
        description: 'Advanced RO Filtration – Removes impurities, heavy metals, and TDS, Zinc + Copper + Alkaline – Re-mineralizes water for improved health and immunity, Sleek & Stylish Design – Luxury white-black finish with a soft-touch front panel, Smart LED Indicators – Stay informed with status alerts for purification, power, and tank full',
        price: 39.99,
        imageUrl: 'arise-model-black.JPG',
        additionalImages: [
          'arise-model-black-1.JPG',
          'arise-model-black-2.JPG',
        ]
      },
      {
        id: 4,
        name: 'Arise Model - White',
        description: 'Advanced RO Filtration – Removes impurities, heavy metals, and TDS, Zinc + Copper + Alkaline – Re-mineralizes water for improved health and immunity, Sleek & Stylish Design – Luxury white-black finish with a soft-touch front panel, Smart LED Indicators – Stay informed with status alerts for purification, power, and tank full',
        price: 74.99,
        imageUrl: 'arise-model-white.JPG',
        additionalImages: [
          'arise-model-white-1.JPG',
          'arise-model-white-2.JPG',
        ]
      },
      {
        id: 5,
        name: 'Luxury Model - Black',
        description: 'Advanced RO Filtration – Delivers clean, safe, and great-tasting water, Copper Luxe Finish – Adds a touch of sophistication to your kitchen, Smart LED Indicators – Easy monitoring of power, purification, and tank status, Wall-Mountable Design – Sleek and space-efficient for modern interiors, Luxury Edition Craftsmanship – Built for durability and elegance',
        price: 449.99,
        imageUrl: 'luxury-model-black.JPG',
        additionalImages: [
          'luxury-model-black-1.JPG',
          'luxury-model-black-2.JPG',
        ]
      },
      {
        id: 6,
        name: 'Luxury Model - White',
        description: 'High-Efficiency RO Filtration – Removes impurities, bacteria, and harmful substances, Elegant White Finish – Minimalist design that suits all interiors, Smart LED Display – Quick status check for purification, power, and tank fill, Wall-Mount Friendly – Sleek and space-saving for convenience, Built to Last – Quality materials with a stylish Luxury Edition badge',
        price: 93.99,
        imageUrl: 'luxury-model-white.JPG',
        additionalImages: [
          'luxury-model-white-1.JPG',
          'luxury-model-white-2.JPG',
        ]
      },
      {
        id: 7,
        name: 'Aqua Innovica Model - Black',
        description: 'Aqua Innova offers an advanced 7-stage purification system crafted for families seeking superior water quality and mineral balance. It integrates RO, UV, and UF technologies to ensure deep purification from all types of water sources, while copper infusion and alkaline enhancement improve taste and support overall wellness. This combination delivers clean, mineral-rich, and pH-balanced drinking water. Aqua Innova is built for long-term performance and reliability, supported by a 1-year warranty.',
        price: 93.99,
        imageUrl: 'aqua-innovica-black-4.png',
        additionalImages: [
          'aqua-innovica-black-1.JPG',
          'aqua-innovica-black-2.JPG',
          'aqua-innovica-black-3.JPG'
        ]
      },
      {
        id: 8,
        name: 'Aqua Innovica Model - Blue',
        description: 'Aqua Innova offers an advanced 7-stage purification system crafted for families seeking superior water quality and mineral balance. It integrates RO, UV, and UF technologies to ensure deep purification from all types of water sources, while copper infusion and alkaline enhancement improve taste and support overall wellness. This combination delivers clean, mineral-rich, and pH-balanced drinking water. Aqua Innova is built for long-term performance and reliability, supported by a 1-year warranty.',
        price: 93.99,
        imageUrl: 'aqua-innovica-blue-4.png',
        additionalImages: [
          'aqua-innovica-blue-1.JPG',
          'aqua-innovica-blue-2.JPG',
          'aqua-innovica-blue-3.JPG'
        ]
      },
      {
        id: 9,
        name: 'Aqua Innovica Model - Grey',
        description: 'Aqua Innova offers an advanced 7-stage purification system crafted for families seeking superior water quality and mineral balance. It integrates RO, UV, and UF technologies to ensure deep purification from all types of water sources, while copper infusion and alkaline enhancement improve taste and support overall wellness. This combination delivers clean, mineral-rich, and pH-balanced drinking water. Aqua Innova is built for long-term performance and reliability, supported by a 1-year warranty.',
        price: 93.99,
        imageUrl: 'aqua-innovica-grey-4.png',
        additionalImages: [
          'aqua-innovica-grey-1.JPG',
          'aqua-innovica-grey-2.JPG',
          'aqua-innovica-grey-3.JPG'
        ]
      },
      {
        id: 10,
        name: 'Aroma Model - Black',
        description: 'The Aroma purifier provides a perfect blend of safety, purity, and taste through its efficient 5-stage purification process. With RO and UV protection, it removes dissolved impurities, bacteria, and viruses, making the water safe for daily consumption. The alkaline filter elevates the pH level, improving taste and promoting better hydration. Compact, stylish, and efficient, Aroma is ideal for everyday household use and comes with a 1-year warranty.',
        price: 93.99,
        imageUrl: 'aroma-black-4.png',
        additionalImages: [
          'aroma-black-1.JPG',
          'aroma-black-2.JPG',
          'aroma-black-3.JPG',
        ]
      },
      {
        id: 11,
        name: 'Aroma Model - Copper',
        description: 'The Aroma purifier provides a perfect blend of safety, purity, and taste through its efficient 5-stage purification process. With RO and UV protection, it removes dissolved impurities, bacteria, and viruses, making the water safe for daily consumption. The alkaline filter elevates the pH level, improving taste and promoting better hydration. Compact, stylish, and efficient, Aroma is ideal for everyday household use and comes with a 1-year warranty.',
        price: 93.99,
        imageUrl: 'aroma-copper-4.png',
        additionalImages: [
          'aroma-copper-1.JPG',
          'aroma-copper-2.JPG',
          'aroma-copper-3.JPG',
        ]
      },
      {
        id: 12,
        name: 'Genuis Model - White',
        description: 'The Genius model is designed for those who want the highest level of purification and mineral enhancement. Its robust 7-stage system includes RO, UV, and UF purification combined with copper, alkaline, and zinc enrichment for a complete water-wellness solution. It not only ensures thorough purification but also replenishes essential minerals that support immunity and hydration. Built to handle high TDS levels and demanding water conditions, the Genius purifier delivers exceptional quality and is backed by a 1-year warranty.',
        price: 93.99,
        imageUrl: 'genuis-white-4.png',
        additionalImages: [
          'genius-white-1.JPG',
          'genius-white-2.JPG',
          'genius-white-3.JPG',
        ]
      },
      {
        id: 13,
        name: 'Genuis Model - Black',
        description: 'The Genius model is designed for those who want the highest level of purification and mineral enhancement. Its robust 7-stage system includes RO, UV, and UF purification combined with copper, alkaline, and zinc enrichment for a complete water-wellness solution. It not only ensures thorough purification but also replenishes essential minerals that support immunity and hydration. Built to handle high TDS levels and demanding water conditions, the Genius purifier delivers exceptional quality and is backed by a 1-year warranty.',
        price: 93.99,
        imageUrl: 'genius-black-4.png',
        additionalImages: [
          'genius-black-1.JPG',
          'genius-black-2.JPG',
          'genius-black-3.JPG',
        ]
      },
      {
        id: 14,
        name: 'Olix Model - White',
        description: 'Olix is a dependable 5-stage water purifier designed to provide clean, safe, and copper-enhanced drinking water. Its combination of RO and UV filtration effectively removes contaminants, ensuring complete protection from impurities and harmful microorganisms. The added copper infusion provides natural health benefits and improves overall water quality. With its compact design and strong performance, Olix is well-suited for household use and includes a 1-year warranty.',
        price: 93.99,
        imageUrl: 'olix-white-4.png',
        additionalImages: [
          'olix-white-1.JPG',
          'olix-white-2.JPG',
          'olix-white-3.JPG',
        ]
      },
      {
        id: 15,
        name: 'Olix Model - Blue',
        description: 'Olix is a dependable 5-stage water purifier designed to provide clean, safe, and copper-enhanced drinking water. Its combination of RO and UV filtration effectively removes contaminants, ensuring complete protection from impurities and harmful microorganisms. The added copper infusion provides natural health benefits and improves overall water quality. With its compact design and strong performance, Olix is well-suited for household use and includes a 1-year warranty.',
        price: 93.99,
        imageUrl: 'olix-blue-4.png',
        additionalImages: [
          'olix-blue-1.JPG',
          'olix-blue-2.JPG',
          'olix-blue-3.JPG',
        ]
      }
    ];
    
    this.getProduct();
  }

  getProduct(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
    
    if (this.product) {
      this.selectedImage = this.product.imageUrl;
    }
  }

  setSelectedImage(image: string): void {
    this.selectedImage = image;
  }

  goBack(): void {
    this.location.back();
  }

}
