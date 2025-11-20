import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductDetailsComponent } from '../product-details/product-details.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  constructor(private router: Router) { }
  products: any[] = [
    {
      id: 1,
      name: 'Swift Model - Black',
      description: 'Experience triple-layered protection with RO + UV + UF in black color',
      imageUrl: 'swift-model-black.JPG',
      additionalImages: [
        'swift-model-black-1.JPG',
        'swift-model-black-2.JPG',
      ]
    },
    {
      id: 2,
      name: 'Swift Model - White',
      description: 'Experience triple-layered protection with RO + UV + UF in white color',
      imageUrl: 'swift-model-white.JPG',
      additionalImages: [
        'swift-model-white-1.JPG',
        'swift-model-white-2.JPG',
      ]
    },
    {
      id: 3,
      name: 'Arise Model - Black',
      description: 'RO technology paired with Zinc Copper Alkaline enrichment in black color',
      price: 39.99,
      imageUrl: 'arise-model-black.JPG'
    },
    {
      id: 4,
      name: 'Arise Model - White',
      description: 'RO technology paired with Zinc Copper Alkaline enrichment in white color',
      price: 74.99,
      imageUrl: 'arise-model-white.JPG'
    },
    {
      id: 5,
      name: 'Luxury Model - Black',
      description: 'It stands out with its bold black and copper finish—a true blend of modern elegance and performance',
      price: 449.99,
      imageUrl: 'luxury-model-black.JPG'
    },
    {
      id: 6,
      name: 'Luxury Model - White',
      description: 'White Edition brings together premium water purification and a timeless, clean aesthetic.',
      price: 93.99,
      imageUrl: 'luxury-model-white.JPG'
    },
    {
      id: 7,
      name: 'Aqua Innovica Model - Black',
      description: 'RO + UV + UF + Copper + Alkaline (7 Stage Purification)',
      price: 93.99,
      imageUrl: 'aqua-innovica-black-1.JPG'
    },
    {
      id: 8,
      name: 'Aqua Innovica Model - Blue',
      description: 'RO + UV + UF + Copper + Alkaline (7 Stage Purification)',
      price: 93.99,
      imageUrl: 'aqua-innovica-blue-1.JPG'
    },
    {
      id: 9,
      name: 'Aqua Innovica Model - Grey',
      description: 'RO + UV + UF + Copper + Alkaline (7 Stage Purification)',
      price: 93.99,
      imageUrl: 'aqua-innovica-grey-1.JPG'
    },
    {
      id: 10,
      name: 'Aroma Model - Black',
      description: 'RO + UV + Alkaline (5 Stage Purification).',
      price: 93.99,
      imageUrl: 'aroma-black-1.JPG'
    },
    {
      id: 11,
      name: 'Aroma Model - Copper',
      description: 'RO + UV + Alkaline (5 Stage Purification)',
      price: 93.99,
      imageUrl: 'aroma-copper-1.JPG'
    },
    {
      id: 12,
      name: 'Genuis Model - White',
      description: 'RO + UV + UF + Copper + Alkaline + Zinc (7 Stage Purification)',
      price: 93.99,
      imageUrl: 'genius-white-1.JPG'
    },
    {
      id: 13,
      name: 'Genuis Model - Black',
      description: 'RO + UV + UF + Copper + Alkaline + Zinc (7 Stage Purification)',
      price: 93.99,
      imageUrl: 'genius-black-1.JPG'
    },
    {
      id: 14,
      name: 'Olix Model - White',
      description: 'RO + UV + Copper (5 Stage Purification)',
      price: 93.99,
      imageUrl: 'olix-white-1.JPG'
    },
    {
      id: 15,
      name: 'Olix Model - Blue',
      description: 'RO + UV + Copper (5 Stage Purification)',
      price: 93.99,
      imageUrl: 'olix-blue-1.JPG'
    }
  ];

  viewProductDetails(productId: number): void {
    this.router.navigate(['/products', productId]);
  }

}
