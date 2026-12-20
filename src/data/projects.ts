export type Category = 'design-ecom' | 'web' | 'art';

export type ProjectImage = {
  label: string;
  gradient: string;
  image?: string;
  link?: string;
  credit?: string;
};

export type ProjectCollection = {
  name: string;
  cover: ProjectImage;
  images: ProjectImage[];
};

export type Project = {
  id: string;
  title: string;
  category: Category;
  summary: string;
  role: string;
  tools: string[];
  thumbnail: ProjectImage;
  details: string;
  highlights: string[];
  link?: string;
  gallery?: ProjectImage[];
  skits?: ProjectImage[];
  collections?: ProjectCollection[];
  bannerCollections?: ProjectCollection[];
  paydayCollections?: ProjectCollection[];
  tradeCollections?: ProjectCollection[];
  displayRackCollections?: ProjectCollection[];
  presentationCollections?: ProjectCollection[];
  /** Optional note shown as a small badge on the card */
  note?: string;
};

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'design-ecom', label: 'Graphic Design & E-Commerce' },
  { id: 'web', label: 'Web Development' },
  { id: 'art', label: 'Digital Art' },
];

export const projects: Project[] = [
  {
    id: 'social-pubmats',
    title: 'Social Media Promotional Graphics',
    category: 'design-ecom',
    summary: 'Facebook pubmats designed to promote products with clear messaging and brand-consistent layouts.',
    role: 'Graphic Designer',
    tools: ['Canva', 'Facebook'],
    thumbnail: {
      label: 'Facebook Pubmats',
      gradient: '#efe9e2',
      image: "/images/social/facebook-posting/Dale%20(2).png",
    },
    details:
      'A series of promotional pubmats created for Facebook to highlight product features, offers, and seasonal campaigns. Each piece was designed to be thumb-stopping in the feed while keeping information hierarchy clear and easy to read on mobile.',
    highlights: [
      'Designed product-focused layouts with clear calls to action',
      'Maintained consistent visual branding across multiple posts',
      'Optimized compositions for social feed readability',
    ],
    collections: [
          {
                "name": "Facebook Posting",
                "cover": {
                      "label": "",
                      "gradient": "#efe9e2",
                      "image": "/images/social/facebook-posting/Dale%20(2).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/Dale%20(2).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/DALE%20(3).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/DALE%20(4).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/DALE%20(5).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/DALE%20(6).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/Dale%20(7).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/Dale%20(8).png"
                      },
                      {
                            "label": "",
                            "gradient": "#efe9e2",
                            "image": "/images/social/facebook-posting/Dale.png"
                      }
                ]
          }
    ],
        paydayCollections: [
          {
                "name": "February Payday Sale",
                "cover": {
                      "label": "REVISE (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/FEBRUARY/REVISE%20(2).png"
                },
                "images": [
                      {
                            "label": "REVISE (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY/REVISE%20(2).png"
                      },
                      {
                            "label": "REVISE (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY/REVISE%20(3).png"
                      },
                      {
                            "label": "REVISE (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY/REVISE%20(4).png"
                      },
                      {
                            "label": "REVISE",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY/REVISE.png"
                      }
                ]
          },
          {
                "name": "February Valentine Payday Sale",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/FEBRUARY%20VALENTINE/DALE%20(5).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY%20VALENTINE/DALE%20(5).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY%20VALENTINE/DALE%20(6).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY%20VALENTINE/DALE%20(7).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/FEBRUARY%20VALENTINE/DALE%20(8).png"
                      }
                ]
          },
          {
                "name": "March Payday Sale",
                "cover": {
                      "label": "JAM REVISED (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/MARCH/JAM%20REVISED%20(2).png"
                },
                "images": [
                      {
                            "label": "JAM REVISED (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MARCH/JAM%20REVISED%20(2).png"
                      },
                      {
                            "label": "JAM REVISED (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MARCH/JAM%20REVISED%20(3).png"
                      },
                      {
                            "label": "JAM REVISED (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MARCH/JAM%20REVISED%20(4).png"
                      },
                      {
                            "label": "JAM REVISED",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MARCH/JAM%20REVISED.png"
                      }
                ]
          },
          {
                "name": "May Payday Sale",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/MAY/Dale%20(2).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MAY/Dale%20(2).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MAY/Dale%20(3).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MAY/Dale%20(4).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/MAY/Dale.png"
                      }
                ]
          },
          {
                "name": "October Payday Sale",
                "cover": {
                      "label": "Approved (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/OCTOBER/Approved%20(2).png"
                },
                "images": [
                      {
                            "label": "Approved (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/OCTOBER/Approved%20(2).png"
                      },
                      {
                            "label": "Approved (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/OCTOBER/Approved%20(3).png"
                      },
                      {
                            "label": "Approved (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/OCTOBER/Approved%20(4).png"
                      },
                      {
                            "label": "Approved",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/OCTOBER/Approved.png"
                      }
                ]
          },
          {
                "name": "December Payday Sale",
                "cover": {
                      "label": "JAM Approved (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/payday/DECEMBER/JAM%20Approved%20(2).png"
                },
                "images": [
                      {
                            "label": "JAM Approved (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/DECEMBER/JAM%20Approved%20(2).png"
                      },
                      {
                            "label": "JAM Approved (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/DECEMBER/JAM%20Approved%20(3).png"
                      },
                      {
                            "label": "JAM Approved (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/DECEMBER/JAM%20Approved%20(4).png"
                      },
                      {
                            "label": "JAM Approved",
                            "gradient": "#eceae7",
                            "image": "/images/banners/payday/DECEMBER/JAM%20Approved.png"
                      }
                ]
          }
    ],
    tradeCollections: [
          {
                "name": "Ever Supermarket",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/EVER%20SUPERMARKET/Dale%20(13).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/EVER%20SUPERMARKET/Dale%20(13).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/EVER%20SUPERMARKET/Dale%20(14).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/EVER%20SUPERMARKET/Dale%20(15).png"
                      }
                ]
          },
          {
                "name": "Cat Clinic",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/CAT%20CLINIC/Dale%20(22).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/CAT%20CLINIC/Dale%20(22).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/CAT%20CLINIC/Dale%20(25).png"
                      }
                ]
          },
          {
                "name": "Welcome Home Depot",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(6).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(6).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(7).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(8).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(9).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WELCOME%20HOME%20DEPOT/Dale%20(10).png"
                      }
                ]
          },
          {
                "name": "Pioneer Center Supermart",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(2).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(2).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(3).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(4).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(5).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(16).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(17).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(18).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(19).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/Dale%20(20).png"
                      },
                      {
                            "label": "pioneer (2)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20(2).png"
                      },
                      {
                            "label": "pioneer (3)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20(3).png"
                      },
                      {
                            "label": "pioneer center sm (2)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20center%20sm%20(2).png"
                      },
                      {
                            "label": "pioneer center sm (3)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20center%20sm%20(3).png"
                      },
                      {
                            "label": "pioneer center sm (4)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20center%20sm%20(4).png"
                      },
                      {
                            "label": "pioneer center sm (5)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20center%20sm%20(5).png"
                      },
                      {
                            "label": "pioneer center sm",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer%20center%20sm.png"
                      },
                      {
                            "label": "pioneer",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PIONEER%20CENTER%20SUPERMART/pioneer.png"
                      }
                ]
          },
          {
                "name": "MC Home Depot",
                "cover": {
                      "label": "mc home depot",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/MC%20HOME%20DEPOT/mc%20home%20depot.png"
                },
                "images": [
                      {
                            "label": "mc home depot",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/MC%20HOME%20DEPOT/mc%20home%20depot.png"
                      }
                ]
          },
          {
                "name": "Jumbo Jenra",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/JUMBO%20JENRA/Dale%20(11).png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/JUMBO%20JENRA/Dale%20(11).png"
                      }
                ]
          },
          {
                "name": "Blade",
                "cover": {
                      "label": "290",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/BLADE/290.png"
                },
                "images": [
                      {
                            "label": "290",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/BLADE/290.png"
                      },
                      {
                            "label": "291",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/BLADE/291.png"
                      },
                      {
                            "label": "292",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/BLADE/292.png"
                      },
                      {
                            "label": "293",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/BLADE/293.png"
                      }
                ]
          },
          {
                "name": "San Roque Supermarket",
                "cover": {
                      "label": "239",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/239.png"
                },
                "images": [
                      {
                            "label": "239",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/239.png"
                      },
                      {
                            "label": "240",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/240.png"
                      },
                      {
                            "label": "241",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/241.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/Dale%20(23).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/Dale%20(24).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/Dale%20(26).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/SAN%20ROQUE%20SUPERMARKET/Dale%20(27).png"
                      }
                ]
          },
          {
                "name": "Petshop.ph",
                "cover": {
                      "label": "approved",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/PETSHOP.PH/approved.png"
                },
                "images": [
                      {
                            "label": "approved",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PETSHOP.PH/approved.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PETSHOP.PH/Dale%20(12).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PETSHOP.PH/Dale%20(21).png"
                      },
                      {
                            "label": "Petshop.Ph",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PETSHOP.PH/Petshop.Ph.png"
                      }
                ]
          },
          {
                "name": "Pandayan Bookshop",
                "cover": {
                      "label": "Padayon Bookshop (2)",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/PANDAYAN%20BOOKSHOP/Padayon%20Bookshop%20(2).png"
                },
                "images": [
                      {
                            "label": "Padayon Bookshop (2)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PANDAYAN%20BOOKSHOP/Padayon%20Bookshop%20(2).png"
                      },
                      {
                            "label": "Padayon Bookshop (3)",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PANDAYAN%20BOOKSHOP/Padayon%20Bookshop%20(3).png"
                      },
                      {
                            "label": "Padayon Bookshop",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PANDAYAN%20BOOKSHOP/Padayon%20Bookshop.png"
                      },
                      {
                            "label": "Pandayan Bookshop",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/PANDAYAN%20BOOKSHOP/Pandayan%20Bookshop.png"
                      }
                ]
          },
          {
                "name": "WalterMart",
                "cover": {
                      "label": "356",
                      "gradient": "#eceae7",
                      "image": "/images/social/modern-trade-banners/WALTERMART/356.png"
                },
                "images": [
                      {
                            "label": "356",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WALTERMART/356.png"
                      },
                      {
                            "label": "357",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WALTERMART/357.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/social/modern-trade-banners/WALTERMART/Dale.png"
                      }
                ]
          }
    ],
  },
  {
    id: 'ecommerce-carousels',
    title: 'E-Commerce Listing Carousels & Store Banners',
    category: 'design-ecom',
    summary: 'Swipeable product carousels and storefront banners built for Shopee, Lazada, and TikTok Shop.',
    role: 'Multimedia Designer',
    tools: ['Canva', 'Shopee', 'Lazada', 'TikTok Shop'],
    thumbnail: {
      label: 'Product Carousels',
      gradient: '#e8eeea',
      image: "/images/design/RAINY/19.png",
    },
    details:
      'A collection of e-commerce visuals including swipeable product listing carousels and store banners tailored for marketplace platforms. The designs focus on showcasing product value, building trust, and guiding shoppers through key details at a glance. Work is grouped by campaign/theme (including rainy day, seasonal, and holiday promos).',
    highlights: [
      'Created carousel sequences that highlight features, specs, and use cases',
      'Adapted layouts to platform-specific dimensions and display styles',
      'Designed banners that reinforce storefront identity and promotions',
      'Organized campaign visuals by theme (Rainy Day, Summer, Christmas, Halloween, Valentine, Chinese New Year)',
    ],
    collections: [
          {
                "name": "Rainy Day",
                "cover": {
                      "label": "19",
                      "gradient": "#eceae7",
                      "image": "/images/design/RAINY/19.png"
                },
                "images": [
                      {
                            "label": "19",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/19.png"
                      },
                      {
                            "label": "20",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/20.png"
                      },
                      {
                            "label": "25",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/25.png"
                      },
                      {
                            "label": "26",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/26.png"
                      },
                      {
                            "label": "28",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/28.png"
                      },
                      {
                            "label": "30",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/30.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/DALE%20(13).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/DALE%20(14).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/DALE.png"
                      },
                      {
                            "label": "Deniz (4)",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/Deniz%20(4).png"
                      },
                      {
                            "label": "Deniz (18)",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/Deniz%20(18).png"
                      },
                      {
                            "label": "Deniz (19)",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/Deniz%20(19).png"
                      },
                      {
                            "label": "Deniz (20)",
                            "gradient": "#eceae7",
                            "image": "/images/design/RAINY/Deniz%20(20).png"
                      }
                ]
          },
          {
                "name": "Summer",
                "cover": {
                      "label": "1",
                      "gradient": "#eceae7",
                      "image": "/images/design/SUMMER/1.png"
                },
                "images": [
                      {
                            "label": "1",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/1.png"
                      },
                      {
                            "label": "24",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/24.png"
                      },
                      {
                            "label": "27",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/27.png"
                      },
                      {
                            "label": "29",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/29.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(2).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(4).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(5).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(6).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(7).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/SUMMER/DALE%20(8).png"
                      }
                ]
          },
          {
                "name": "Christmas",
                "cover": {
                      "label": "CHRISTMAS NASH",
                      "gradient": "#eceae7",
                      "image": "/images/design/CHRISTMAS/CHRISTMAS%20NASH.png"
                },
                "images": [
                      {
                            "label": "CHRISTMAS NASH",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/CHRISTMAS%20NASH.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/DALE%20(3).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/DALE%20(9).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/DALE%20(10).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/DALE%20(11).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/DALE%20(12).png"
                      },
                      {
                            "label": "NASH (2)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/NASH%20(2).png"
                      },
                      {
                            "label": "NASH (3)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/NASH%20(3).png"
                      },
                      {
                            "label": "NASH (4)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/NASH%20(4).png"
                      },
                      {
                            "label": "NASH (5)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/NASH%20(5).png"
                      },
                      {
                            "label": "NASH",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHRISTMAS/NASH.png"
                      }
                ]
          },
          {
                "name": "Halloween",
                "cover": {
                      "label": "6",
                      "gradient": "#eceae7",
                      "image": "/images/design/HALLOWEEN/6.png"
                },
                "images": [
                      {
                            "label": "6",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/6.png"
                      },
                      {
                            "label": "7",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/7.png"
                      },
                      {
                            "label": "21",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/21.png"
                      },
                      {
                            "label": "22",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/22.png"
                      },
                      {
                            "label": "23",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/23.png"
                      },
                      {
                            "label": "Deniz (3)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(3).png"
                      },
                      {
                            "label": "Deniz (5)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(5).png"
                      },
                      {
                            "label": "Deniz (6)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(6).png"
                      },
                      {
                            "label": "Deniz (7)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(7).png"
                      },
                      {
                            "label": "Deniz (8)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(8).png"
                      },
                      {
                            "label": "Deniz (13)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(13).png"
                      },
                      {
                            "label": "Deniz (14)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(14).png"
                      },
                      {
                            "label": "Deniz (15)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(15).png"
                      },
                      {
                            "label": "Deniz (16)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(16).png"
                      },
                      {
                            "label": "Deniz (17)",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz%20(17).png"
                      },
                      {
                            "label": "Deniz",
                            "gradient": "#eceae7",
                            "image": "/images/design/HALLOWEEN/Deniz.png"
                      }
                ]
          },
          {
                "name": "Valentine",
                "cover": {
                      "label": "CHRISTMAS NASH (2)",
                      "gradient": "#eceae7",
                      "image": "/images/design/VALENTINE/CHRISTMAS%20NASH%20(2).png"
                },
                "images": [
                      {
                            "label": "CHRISTMAS NASH (2)",
                            "gradient": "#eceae7",
                            "image": "/images/design/VALENTINE/CHRISTMAS%20NASH%20(2).png"
                      },
                      {
                            "label": "NASH (6)",
                            "gradient": "#eceae7",
                            "image": "/images/design/VALENTINE/NASH%20(6).png"
                      },
                      {
                            "label": "NASH (7)",
                            "gradient": "#eceae7",
                            "image": "/images/design/VALENTINE/NASH%20(7).png"
                      },
                      {
                            "label": "NASH (8)",
                            "gradient": "#eceae7",
                            "image": "/images/design/VALENTINE/NASH%20(8).png"
                      },
                      {
                            "label": "NASH (9)",
                            "gradient": "#eceae7",
                            "image": "/images/design/VALENTINE/NASH%20(9).png"
                      }
                ]
          },
          {
                "name": "Chinese New Year",
                "cover": {
                      "label": "Deniz (2)",
                      "gradient": "#eceae7",
                      "image": "/images/design/CHINESE%20NY/Deniz%20(2).png"
                },
                "images": [
                      {
                            "label": "Deniz (2)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHINESE%20NY/Deniz%20(2).png"
                      },
                      {
                            "label": "Deniz (9)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHINESE%20NY/Deniz%20(9).png"
                      },
                      {
                            "label": "Deniz (10)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHINESE%20NY/Deniz%20(10).png"
                      },
                      {
                            "label": "Deniz (11)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHINESE%20NY/Deniz%20(11).png"
                      },
                      {
                            "label": "Deniz (12)",
                            "gradient": "#eceae7",
                            "image": "/images/design/CHINESE%20NY/Deniz%20(12).png"
                      }
                ]
          }
    ],
    bannerCollections: [
          {
                "name": "Rainy Day",
                "cover": {
                      "label": "162",
                      "gradient": "#eceae7",
                      "image": "/images/banners/RAINY/162.png"
                },
                "images": [
                      {
                            "label": "162",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/162.png"
                      },
                      {
                            "label": "163",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/163.png"
                      },
                      {
                            "label": "164",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/164.png"
                      },
                      {
                            "label": "165",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/165.png"
                      },
                      {
                            "label": "166",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/166.png"
                      },
                      {
                            "label": "167",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/167.png"
                      },
                      {
                            "label": "168",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/168.png"
                      },
                      {
                            "label": "169",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/169.png"
                      },
                      {
                            "label": "170",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/170.png"
                      },
                      {
                            "label": "171",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/171.png"
                      },
                      {
                            "label": "173",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/173.png"
                      },
                      {
                            "label": "174",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/174.png"
                      },
                      {
                            "label": "175",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/175.png"
                      },
                      {
                            "label": "176",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/176.png"
                      },
                      {
                            "label": "177",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/177.png"
                      },
                      {
                            "label": "178",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/178.png"
                      },
                      {
                            "label": "179",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY/179.png"
                      }
                ]
          },
          {
                "name": "Rainy Day 2",
                "cover": {
                      "label": "",
                      "gradient": "#eceae7",
                      "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-3.png"
                },
                "images": [
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-3.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-4%20(2).png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-4.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-5.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-6.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-7.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-8.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-9.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-10.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-11.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-12.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-13.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-14.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-15.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-16.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-17.png"
                      },
                      {
                            "label": "",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%202/DALE-SHAWN-RAINY-18.png"
                      }
                ]
          },
          {
                "name": "Rainy Day 3",
                "cover": {
                      "label": "DENIZ (34)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/RAINY%203/DENIZ%20(34).png"
                },
                "images": [
                      {
                            "label": "DENIZ (34)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(34).png"
                      },
                      {
                            "label": "DENIZ (35)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(35).png"
                      },
                      {
                            "label": "DENIZ (36)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(36).png"
                      },
                      {
                            "label": "DENIZ (37)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(37).png"
                      },
                      {
                            "label": "DENIZ (38)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(38).png"
                      },
                      {
                            "label": "DENIZ (39)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(39).png"
                      },
                      {
                            "label": "DENIZ (40)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(40).png"
                      },
                      {
                            "label": "DENIZ (41)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(41).png"
                      },
                      {
                            "label": "DENIZ (42)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(42).png"
                      },
                      {
                            "label": "DENIZ (43)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(43).png"
                      },
                      {
                            "label": "DENIZ (44)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(44).png"
                      },
                      {
                            "label": "DENIZ (45)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(45).png"
                      },
                      {
                            "label": "DENIZ (46)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(46).png"
                      },
                      {
                            "label": "DENIZ (47)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(47).png"
                      },
                      {
                            "label": "DENIZ (48)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(48).png"
                      },
                      {
                            "label": "DENIZ (49)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(49).png"
                      },
                      {
                            "label": "DENIZ (50)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(50).png"
                      },
                      {
                            "label": "DENIZ (51)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/RAINY%203/DENIZ%20(51).png"
                      }
                ]
          },
          {
                "name": "Summer",
                "cover": {
                      "label": "1",
                      "gradient": "#eceae7",
                      "image": "/images/banners/SUMMER/1.png"
                },
                "images": [
                      {
                            "label": "1",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/1.png"
                      },
                      {
                            "label": "2",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/2.png"
                      },
                      {
                            "label": "3",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/3.png"
                      },
                      {
                            "label": "4",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/4.png"
                      },
                      {
                            "label": "5",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/5.png"
                      },
                      {
                            "label": "6",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/6.png"
                      },
                      {
                            "label": "7",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/7.png"
                      },
                      {
                            "label": "8",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/8.png"
                      },
                      {
                            "label": "9",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/9.png"
                      },
                      {
                            "label": "10",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/10.png"
                      },
                      {
                            "label": "11",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/11.png"
                      },
                      {
                            "label": "12",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/12.png"
                      },
                      {
                            "label": "13",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/13.png"
                      },
                      {
                            "label": "14",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/14.png"
                      },
                      {
                            "label": "15",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/15.png"
                      },
                      {
                            "label": "16",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/16.png"
                      },
                      {
                            "label": "17",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER/17.png"
                      }
                ]
          },
          {
                "name": "Summer 2",
                "cover": {
                      "label": "116",
                      "gradient": "#eceae7",
                      "image": "/images/banners/SUMMER%202/116.png"
                },
                "images": [
                      {
                            "label": "116",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/116.png"
                      },
                      {
                            "label": "117",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/117.png"
                      },
                      {
                            "label": "118",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/118.png"
                      },
                      {
                            "label": "119",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/119.png"
                      },
                      {
                            "label": "120",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/120.png"
                      },
                      {
                            "label": "121",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/121.png"
                      },
                      {
                            "label": "122",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/122.png"
                      },
                      {
                            "label": "123",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/123.png"
                      },
                      {
                            "label": "124",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/124.png"
                      },
                      {
                            "label": "125",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/125.png"
                      },
                      {
                            "label": "126",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/126.png"
                      },
                      {
                            "label": "127",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/127.png"
                      },
                      {
                            "label": "128",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/128.png"
                      },
                      {
                            "label": "129",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/129.png"
                      },
                      {
                            "label": "130",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/130.png"
                      },
                      {
                            "label": "131",
                            "gradient": "#eceae7",
                            "image": "/images/banners/SUMMER%202/131.png"
                      }
                ]
          },
          {
                "name": "Valentines",
                "cover": {
                      "label": "NASH - SHOPEE CHRYSLER (21)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(21).png"
                },
                "images": [
                      {
                            "label": "NASH - SHOPEE CHRYSLER (21)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(21).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (22)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(22).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (23)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(23).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (24)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(24).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (25)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(25).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (26)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(26).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (27)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(27).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (28)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(28).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (29)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(29).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (30)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(30).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (31)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(31).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (32)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(32).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (33)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(33).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (34)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(34).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (35)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/VALENTINES/NASH%20-%20SHOPEE%20CHRYSLER%20(35).png"
                      }
                ]
          },
          {
                "name": "Chinese New Year",
                "cover": {
                      "label": "DENIZ (19)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/CHINESE%20NY/DENIZ%20(19).png"
                },
                "images": [
                      {
                            "label": "DENIZ (19)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(19).png"
                      },
                      {
                            "label": "DENIZ (20)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(20).png"
                      },
                      {
                            "label": "DENIZ (21)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(21).png"
                      },
                      {
                            "label": "DENIZ (22)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(22).png"
                      },
                      {
                            "label": "DENIZ (23)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(23).png"
                      },
                      {
                            "label": "DENIZ (24)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(24).png"
                      },
                      {
                            "label": "DENIZ (25)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(25).png"
                      },
                      {
                            "label": "DENIZ (26)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(26).png"
                      },
                      {
                            "label": "DENIZ (27)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(27).png"
                      },
                      {
                            "label": "DENIZ (28)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(28).png"
                      },
                      {
                            "label": "DENIZ (29)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(29).png"
                      },
                      {
                            "label": "DENIZ (30)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(30).png"
                      },
                      {
                            "label": "DENIZ (31)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(31).png"
                      },
                      {
                            "label": "DENIZ (32)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(32).png"
                      },
                      {
                            "label": "DENIZ (33)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHINESE%20NY/DENIZ%20(33).png"
                      }
                ]
          },
          {
                "name": "Christmas",
                "cover": {
                      "label": "216",
                      "gradient": "#eceae7",
                      "image": "/images/banners/CHRISTMAS/216.png"
                },
                "images": [
                      {
                            "label": "216",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/216.png"
                      },
                      {
                            "label": "217",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/217.png"
                      },
                      {
                            "label": "218",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/218.png"
                      },
                      {
                            "label": "219",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/219.png"
                      },
                      {
                            "label": "220",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/220.png"
                      },
                      {
                            "label": "221",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/221.png"
                      },
                      {
                            "label": "222",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/222.png"
                      },
                      {
                            "label": "223",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/223.png"
                      },
                      {
                            "label": "224",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/224.png"
                      },
                      {
                            "label": "225",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/225.png"
                      },
                      {
                            "label": "226",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/226.png"
                      },
                      {
                            "label": "227",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/227.png"
                      },
                      {
                            "label": "228",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/228.png"
                      },
                      {
                            "label": "229",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/229.png"
                      },
                      {
                            "label": "230",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/230.png"
                      },
                      {
                            "label": "231",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/231.png"
                      },
                      {
                            "label": "232",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS/232.png"
                      }
                ]
          },
          {
                "name": "Christmas 2",
                "cover": {
                      "label": "NASH - SHOPEE CHRYSLER (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(2).png"
                },
                "images": [
                      {
                            "label": "NASH - SHOPEE CHRYSLER (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(2).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(3).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(4).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (5)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(5).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (6)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(6).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (7)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(7).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (8)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(8).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (9)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(9).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (10)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(10).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (11)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(11).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (12)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(12).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (13)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(13).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (14)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(14).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (15)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(15).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (16)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(16).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (17)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(17).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (18)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(18).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (19)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(19).png"
                      },
                      {
                            "label": "NASH - SHOPEE CHRYSLER (20)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%202/NASH%20-%20SHOPEE%20CHRYSLER%20(20).png"
                      }
                ]
          },
          {
                "name": "Christmas 3",
                "cover": {
                      "label": "NASH - SHOPEE CHRYSLER",
                      "gradient": "#eceae7",
                      "image": "/images/banners/CHRISTMAS%203/NASH%20-%20SHOPEE%20CHRYSLER.png"
                },
                "images": [
                      {
                            "label": "NASH - SHOPEE CHRYSLER",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASH%20-%20SHOPEE%20CHRYSLER.png"
                      },
                      {
                            "label": "NASSSHHH!!! (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(2).png"
                      },
                      {
                            "label": "NASSSHHH!!! (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(3).png"
                      },
                      {
                            "label": "NASSSHHH!!! (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(4).png"
                      },
                      {
                            "label": "NASSSHHH!!! (5)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(5).png"
                      },
                      {
                            "label": "NASSSHHH!!! (6)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(6).png"
                      },
                      {
                            "label": "NASSSHHH!!! (7)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(7).png"
                      },
                      {
                            "label": "NASSSHHH!!! (8)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(8).png"
                      },
                      {
                            "label": "NASSSHHH!!! (9)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(9).png"
                      },
                      {
                            "label": "NASSSHHH!!! (10)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(10).png"
                      },
                      {
                            "label": "NASSSHHH!!! (11)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(11).png"
                      },
                      {
                            "label": "NASSSHHH!!! (12)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(12).png"
                      },
                      {
                            "label": "NASSSHHH!!! (13)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(13).png"
                      },
                      {
                            "label": "NASSSHHH!!! (14)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(14).png"
                      },
                      {
                            "label": "NASSSHHH!!! (15)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!%20(15).png"
                      },
                      {
                            "label": "NASSSHHH!!!",
                            "gradient": "#eceae7",
                            "image": "/images/banners/CHRISTMAS%203/NASSSHHH!!!.png"
                      }
                ]
          },
          {
                "name": "Halloween",
                "cover": {
                      "label": "181",
                      "gradient": "#eceae7",
                      "image": "/images/banners/HALLOWEEN/181.png"
                },
                "images": [
                      {
                            "label": "181",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/181.png"
                      },
                      {
                            "label": "182",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/182.png"
                      },
                      {
                            "label": "183",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/183.png"
                      },
                      {
                            "label": "184",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/184.png"
                      },
                      {
                            "label": "185",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/185.png"
                      },
                      {
                            "label": "186",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/186.png"
                      },
                      {
                            "label": "187",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/187.png"
                      },
                      {
                            "label": "188",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/188.png"
                      },
                      {
                            "label": "189",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/189.png"
                      },
                      {
                            "label": "190",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/190.png"
                      },
                      {
                            "label": "191",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/191.png"
                      },
                      {
                            "label": "192",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/192.png"
                      },
                      {
                            "label": "193",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/193.png"
                      },
                      {
                            "label": "194",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/194.png"
                      },
                      {
                            "label": "195",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/195.png"
                      },
                      {
                            "label": "196",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/196.png"
                      },
                      {
                            "label": "197",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN/197.png"
                      }
                ]
          },
          {
                "name": "Halloween 2",
                "cover": {
                      "label": "DENIZ (2)",
                      "gradient": "#eceae7",
                      "image": "/images/banners/HALLOWEEN%202/DENIZ%20(2).png"
                },
                "images": [
                      {
                            "label": "DENIZ (2)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(2).png"
                      },
                      {
                            "label": "DENIZ (3)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(3).png"
                      },
                      {
                            "label": "DENIZ (4)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(4).png"
                      },
                      {
                            "label": "DENIZ (5)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(5).png"
                      },
                      {
                            "label": "DENIZ (6)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(6).png"
                      },
                      {
                            "label": "DENIZ (7)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(7).png"
                      },
                      {
                            "label": "DENIZ (8)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(8).png"
                      },
                      {
                            "label": "DENIZ (9)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(9).png"
                      },
                      {
                            "label": "DENIZ (10)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(10).png"
                      },
                      {
                            "label": "DENIZ (11)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(11).png"
                      },
                      {
                            "label": "DENIZ (12)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(12).png"
                      },
                      {
                            "label": "DENIZ (13)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(13).png"
                      },
                      {
                            "label": "DENIZ (14)",
                            "gradient": "#eceae7",
                            "image": "/images/banners/HALLOWEEN%202/DENIZ%20(14).png"
                      }
                ]
          }
    ],
  },
  {
    id: 'product-photography',
    title: 'Product Photography & Visual Editing',
    category: 'design-ecom',
    summary: 'Product shots framed and edited for clean, catalog-ready catalogs and promotional materials.',
    role: 'Photo Editor / Designer',
    tools: ['Canva', 'Basic Photo Editing'],
    thumbnail: {
      label: 'Product Shots',
      gradient: '#eceae7',
      image: "/images/product-photography/27.png",
    },
    details:
      'Product photography and visual editing work prepared for online listings and marketing materials. The focus was on clean framing, balanced lighting, and polished presentation so products look consistent and professional across channels.',
    highlights: [
      'Framed and edited product shots for catalog and promo use',
      'Refined visuals for clarity, consistency, and brand alignment',
      'Prepared assets suitable for both marketplace listings and social posts',
    ],
    collections: [
          {
                "name": "Product Photo Templates",
                "cover": {
                      "label": "27",
                      "gradient": "#eceae7",
                      "image": "/images/product-photography/27.png"
                },
                "images": [
                      {
                            "label": "27",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/27.png"
                      },
                      {
                            "label": "28",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/28.png"
                      },
                      {
                            "label": "29",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/29.png"
                      },
                      {
                            "label": "30",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/30.png"
                      },
                      {
                            "label": "31",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/31.png"
                      },
                      {
                            "label": "32",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/32.png"
                      },
                      {
                            "label": "33",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/33.png"
                      },
                      {
                            "label": "34",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/34.png"
                      },
                      {
                            "label": "35",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/35.png"
                      },
                      {
                            "label": "36",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/36.png"
                      },
                      {
                            "label": "37",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/37.png"
                      },
                      {
                            "label": "38",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/38.png"
                      },
                      {
                            "label": "39",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/39.png"
                      },
                      {
                            "label": "40",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/40.png"
                      },
                      {
                            "label": "41",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/41.png"
                      },
                      {
                            "label": "42",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/42.png"
                      },
                      {
                            "label": "43",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/43.png"
                      },
                      {
                            "label": "44",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/44.png"
                      },
                      {
                            "label": "45",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/45.png"
                      },
                      {
                            "label": "46",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/46.png"
                      },
                      {
                            "label": "47",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/47.png"
                      },
                      {
                            "label": "48",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/48.png"
                      },
                      {
                            "label": "49",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/49.png"
                      },
                      {
                            "label": "50",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/50.png"
                      },
                      {
                            "label": "51",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/51.png"
                      },
                      {
                            "label": "52",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/52.png"
                      },
                      {
                            "label": "54",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/54.png"
                      },
                      {
                            "label": "55",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/55.png"
                      },
                      {
                            "label": "56",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/56.png"
                      },
                      {
                            "label": "57",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/57.png"
                      },
                      {
                            "label": "58",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/58.png"
                      },
                      {
                            "label": "59",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/59.png"
                      },
                      {
                            "label": "60",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/60.png"
                      },
                      {
                            "label": "61",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/61.png"
                      },
                      {
                            "label": "62",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/62.png"
                      },
                      {
                            "label": "63",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/63.png"
                      },
                      {
                            "label": "64",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/64.png"
                      },
                      {
                            "label": "65",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/65.png"
                      },
                      {
                            "label": "66",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/66.png"
                      },
                      {
                            "label": "67",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/67.png"
                      }
                ]
          },
          {
                "name": "Labels",
                "cover": {
                      "label": "Kalamansi Dishwashing Label",
                      "gradient": "#eceae7",
                      "image": "/images/product-photography/labels/KALAMANSI.png"
                },
                "images": [
                      {
                            "label": "Dishwashing Label (Empty Format 2)",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/Empty%20Format%20(2).png"
                      },
                      {
                            "label": "Dishwashing Label (Empty Format 3)",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/Empty%20Format%20(3).png"
                      },
                      {
                            "label": "Dishwashing Label (Empty Format 4)",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/Empty%20Format%20(4).png"
                      },
                      {
                            "label": "Dishwashing Label (Empty Format)",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/Empty%20Format.png"
                      },
                      {
                            "label": "Fabric Conditioner Label",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/FABRIC%20CONDITIONER.png"
                      },
                      {
                            "label": "Kalamansi Dishwashing Label",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/KALAMANSI.png"
                      },
                      {
                            "label": "Lemon Dishwashing Label",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/LEMON.png"
                      },
                      {
                            "label": "Dishwashing Label (Revision 2)",
                            "gradient": "#eceae7",
                            "image": "/images/product-photography/labels/REVISION%202nd.png"
                      }
                ]
          }
    ],
  },
  {
    id: 'motion-ads',
    title: 'Short-Form Motion Graphics & Video Ads',
    category: 'design-ecom',
    summary: 'Static and animated Canva edits crafted for short, attention-grabbing product ads.',
    role: 'Motion / Graphic Designer',
    tools: ['Canva', 'Short-Form Video'],
    thumbnail: {
      label: 'Motion Ads',
      gradient: '#f0eae8',
      image: '/videos/motion-ads/STATIC%20BANNERS.mp4',
    },
    details:
      'Short-form ad creatives combining static graphics and simple motion edits to promote products in a fast, engaging format. These pieces were designed to communicate the offer quickly and fit the pacing of social and marketplace video placements.',
    highlights: [
      'Produced short ad edits with clear product messaging',
      'Used motion and layout to capture attention in the first seconds',
      'Delivered platform-friendly formats for promotional use',
    ],
    gallery: [
          {
                "label": "Static Banners Ad",
                "gradient": "#f0eae8",
                "image": "/videos/motion-ads/STATIC%20BANNERS.mp4"
          },
          {
                "label": "Live TikTok Banner",
                "gradient": "#f0eae8",
                "image": "/videos/motion-ads/LIVE%20TIKTOK%20BANNER.mp4"
          },
          {
                "label": "Dirty Tiles Ad",
                "gradient": "#f0eae8",
                "image": "/videos/motion-ads/DIRTY%20TILES.mp4"
          },
          {
                "label": "Original Soap Static Video Ad",
                "gradient": "#f0eae8",
                "image": "/videos/motion-ads/STATIC%20VIDEO%20-%20ORIGINAL%20SOAP.mp4"
          }
    ],
  },
  {
    id: 'trade-collateral',
    title: 'Trade, Print & Event Collateral',
    category: 'design-ecom',
    summary: 'Banners, booth signage, and handouts/flyers for expos and in-store promos.',
    role: 'Graphic Designer',
    tools: ['Canva', 'Large-Format Print', 'Print Collateral'],
    thumbnail: {
      label: 'Trade & Print Collateral',
      gradient: '#eaedef',
      image: "/images/trade-collateral/flyers/BACK%20(2).png",
    },
    details:
      'Trade, print, and event collateral including banners, booth signage, and handouts/flyers for expos and in-store promos. The materials were designed to be clear at a glance, consistent with the brand, and practical for real-world use.',
    highlights: [
      'Designed banners and booth signage for expos and in-store visibility',
      'Created handouts and flyers to support promotions and product information',
      'Prepared print-ready layouts for large-format and handout materials',
    ],
    collections: [
          {
                "name": "Flyers",
                "cover": {
                      "label": "Flyer Back (2)",
                      "gradient": "#eaedef",
                      "image": "/images/trade-collateral/flyers/BACK%20(2).png"
                },
                "images": [
                      {
                            "label": "Flyer Back (2)",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/BACK%20(2).png"
                      },
                      {
                            "label": "Flyer Back",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/BACK.png"
                      },
                      {
                            "label": "Flyer Front",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/FRONT.png"
                      },
                      {
                            "label": "Naturezyme Flyer (Back 1)",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/Naturezyme%20Flyers%20back%201.png"
                      },
                      {
                            "label": "Naturezyme Flyer (Front 1)",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/Naturezyme%20Flyers%20front%201.png"
                      },
                      {
                            "label": "Naturezyme Flyer (Front 2)",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/Naturezyme%20Flyers%20front%202.png"
                      },
                      {
                            "label": "Revised Naturezyme Flyer",
                            "gradient": "#eaedef",
                            "image": "/images/trade-collateral/flyers/REVISED%20NATUREZYME.png"
                      }
                ]
          }
    ],
    presentationCollections: [
          {
                    "name": "Helmet Spray Presentation",
                    "cover": {
                              "label": "Slide 1",
                              "gradient": "#eaedef",
                              "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_1.png"
                    },
                    "images": [
                              {
                                        "label": "Slide 1",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_1.png"
                              },
                              {
                                        "label": "Slide 2",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_2.png"
                              },
                              {
                                        "label": "Slide 3",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_3.png"
                              },
                              {
                                        "label": "Slide 4",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_4.png"
                              },
                              {
                                        "label": "Slide 5",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_5.png"
                              },
                              {
                                        "label": "Slide 6",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_6.png"
                              },
                              {
                                        "label": "Slide 7",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_7.png"
                              },
                              {
                                        "label": "Slide 8",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_8.png"
                              },
                              {
                                        "label": "Slide 9",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_9.png"
                              },
                              {
                                        "label": "Slide 10",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_10.png"
                              },
                              {
                                        "label": "Slide 11",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_11.png"
                              },
                              {
                                        "label": "Slide 12",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_12.png"
                              },
                              {
                                        "label": "Slide 13",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_13.png"
                              },
                              {
                                        "label": "Slide 14",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_14.png"
                              },
                              {
                                        "label": "Slide 15",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_15.png"
                              },
                              {
                                        "label": "Slide 16",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_16.png"
                              },
                              {
                                        "label": "Slide 17",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_17.png"
                              },
                              {
                                        "label": "Slide 18",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_18.png"
                              },
                              {
                                        "label": "Slide 19",
                                        "gradient": "#eaedef",
                                        "image": "/documents/presentations/helmet-spray/Helmet-Spray-Presentation_page_19.png"
                              }
                    ]
          }
    ],
    displayRackCollections: [
          {
                    "name": "Display Rack Naturzyme",
                    "cover": {
                              "label": "Front (2)",
                              "gradient": "#eaedef",
                              "image": "/images/trade-collateral/display-rack/FRONT%20(2).png"
                    },
                    "images": [
                              {
                                        "label": "Front (2)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/FRONT%20(2).png"
                              },
                              {
                                        "label": "Back (2)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/BACK%20(2).png"
                              },
                              {
                                        "label": "Left Side (2)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/LEFT-SIDE%20(2).png"
                              },
                              {
                                        "label": "Left Side (3)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/LEFT-SIDE%20(3).png"
                              },
                              {
                                        "label": "Right/Left Side (2)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/RIGHT-LEFT-SIDE%20(2).png"
                              },
                              {
                                        "label": "Right Side (2)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/RIGHT-SIDE%20(2).png"
                              },
                              {
                                        "label": "Naturezyme Visualizer",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/Naturezyme-Visualizer.png"
                              }
                    ]
          },
          {
                    "name": "Display Rack Petzyme",
                    "cover": {
                              "label": "Front",
                              "gradient": "#eaedef",
                              "image": "/images/trade-collateral/display-rack/FRONT.png"
                    },
                    "images": [
                              {
                                        "label": "Front",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/FRONT.png"
                              },
                              {
                                        "label": "Back",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/BACK.png"
                              },
                              {
                                        "label": "Left Side",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/LEFT-SIDE.png"
                              },
                              {
                                        "label": "Right/Left Side",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/RIGHT-LEFT-SIDE.png"
                              },
                              {
                                        "label": "Right/Left Side (3)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/RIGHT-LEFT-SIDE%20(3).png"
                              },
                              {
                                        "label": "Right/Left Side (4)",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/RIGHT-LEFT-SIDE%20(4).png"
                              },
                              {
                                        "label": "Petzyme Visualizer",
                                        "gradient": "#eaedef",
                                        "image": "/images/trade-collateral/display-rack/Petzyme%20-%20Blender%20Visualizer.png"
                              }
                    ]
          }
    ],
  },
  {
    id: 'lucio-portfolio-current',
    title: '3D Interactive Freelance Portfolio Website',
    category: 'web',
    summary: 'Current freelance portfolio website with an interactive 3D/workspace-style presentation.',
    role: 'Web Developer (Freelance)',
    tools: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'GSAP', 'Vercel'],
    thumbnail: {
      label: 'Freelance Portfolio Website',
      gradient: '#e8edeb',
      image: '/images/web/lucio-neru-portfolio-site-thumb.png',
    },
    details:
      'A freelance portfolio website built for Lucio Neru, featuring an interactive workspace-style experience. The site presents projects, gallery, skills, and contact information through an engaging visual interface designed to showcase creative work in a memorable way.',
    highlights: [
      'Built an interactive portfolio experience with a creative workspace presentation',
      'Showcased projects, gallery, skills, and contact sections in one site',
      'Used animation/interactive UI to make the portfolio more engaging',
      'Current freelance portfolio website, deployed on Vercel',
    ],
    link: 'https://lucio-neru-portfolio-site.vercel.app/',
  },
  {
    id: 'lucio-portfolio',
    title: 'Freelance Portfolio Website',
    category: 'web',
    summary: 'My first freelance portfolio website — a retro desktop-style interactive art portfolio.',
    role: 'Web Developer (Freelance)',
    tools: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    thumbnail: {
      label: 'Freelance Portfolio Website',
      gradient: '#e8edeb',
      image: '/images/web/lucio-portfolio-thumb.png',
    },
    details:
      'A freelance portfolio website built for Lucio Neru, a PH-based freelance animator and illustrator. The site uses a retro desktop (OS-style) interface where visitors can open windows like About, Works, Links, FAQ, Contact, Music, and Videos. It was designed to feel personal and interactive while showcasing the artist’s work and personality.',
    highlights: [
      'Built a retro desktop-style interface with interactive window/app navigation',
      'Showcased artist profile, works, links, and contact information in a playful format',
      'Included built-in media experiences (music/video player UI) for a more engaging portfolio',
      'First freelance website project, deployed on Vercel',
    ],
    link: 'https://lucio-portfolio-eight.vercel.app/',
  },
  {
    id: 'wonderzyme',
    title: 'Wonderzyme Web Platform',
    category: 'web',
    summary: 'A front-end web build presenting Wonderzyme’s core offerings and product workflows.',
    role: 'Front-End Developer',
    tools: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    thumbnail: {
      label: 'Wonderzyme Platform',
      gradient: '#e8edeb',
      image: '/images/web/wonderzyme-thumb.png',
    },
    details:
      'A front-end web platform built to present Wonderzyme’s offerings and guide users through key product workflows. The work focused on clear information structure, responsive layouts, and a user-friendly interface that communicates the brand effectively.',
    highlights: [
      'Built responsive page layouts for clear product presentation',
      'Structured content to explain offerings and workflows simply',
      'Focused on usable, accessible front-end interactions',
    ],
    link: 'https://wonderzyme.vercel.app/',
  },
  {
    id: 'order-sample-request-system',
    title: 'Order & Sample Request System',
    category: 'web',
    summary: 'A web-based inventory and sample request system with a client ordering portal and an admin dashboard.',
    role: 'Web Developer',
    tools: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel'],
    thumbnail: {
      label: 'Order & Sample Request System',
      gradient: '#eceaef',
      image: '/images/web/inventory-system-thumb.png',
    },
    details:
      'A web-based inventory and sample request system built for handling product requests and order tracking. It includes a client portal where users can browse products by category, search items, add them to a request cart, enter request details, and submit/download a PDF receipt. The admin side provides tools for managing the product catalog, stock entries, and submitted requests. This portfolio demo is based on a real inventory workflow built for Wonderzyme and is presented here as an interactive demo (session-only, no saved data).',
    highlights: [
      'Client portal: browse/search products by category, add items to a request cart, fill request details, and generate a PDF receipt',
      'Admin dashboard: manage product catalog, stock entries, and review submitted requests',
      'Built as a responsive single-page web app with database-backed workflows (Supabase) and deployed on Vercel',
      'Based on a real inventory/order workflow built for Wonderzyme (shown here as a safe portfolio demo)',
    ],
    link: 'https://inventory-system-rho-virid.vercel.app/',
  },
  {
    id: 'portfolio-meta',
    title: 'This Portfolio Website',
    category: 'web',
    summary: 'The responsive portfolio you’re viewing — built with modular components, filtering, and project modals.',
    role: 'Designer & Front-End Developer',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    thumbnail: {
      label: 'Portfolio UI',
      gradient: '#eceee9',
      image: '/images/web/portfolio-thumb.jpg',
    },
    details:
      'A personal portfolio designed and developed to present Dale’s work in a clear, business-ready format. It features a responsive layout, category filtering, accessible modal project views, and an easy-to-edit data structure for future updates.',
    highlights: [
      'Built a modular React + TypeScript component structure',
      'Implemented category filtering and keyboard-friendly modal details',
      'Designed a clean, responsive UI with accessible navigation',
    ],
  },
  {
    id: 'digital-illustration',
    title: 'Digital Illustration & Illustrated Skits',
    category: 'art',
    summary: 'A dedicated gallery of character art and illustrated skits, kept separate from design and web work.',
    role: 'Digital Illustrator',
    tools: ['MediBang Paint Pro', 'FireAlpaca'],
    thumbnail: {
      label: 'Character Art & Studies',
      gradient: '#f1ecef',
      image: '/images/illustrations/Namasa-VOCA-Box-Art.png',
    },
    details:
      'A curated selection of personal digital illustration work and illustrated skits, kept in its own space so it can be appreciated without competing with the design and web projects. The gallery includes character art, study work, commissioned/personal showcase pieces, and short illustrated video skits.',
    highlights: [
      'Character art with attention to expression and silhouette',
      'Custom typography and lettering explorations',
      'Illustrated skits / short visual pieces (voice actor: Eunoe Atoms)',
    ],
    link: 'https://vgen.co/NeruNemuTeto',
    gallery: [
          {
                "label": "nutt_biggin's VOCALOID Box Art Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/Namasa-VOCA-Box-Art.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/nutt_biggin-s-vocaloid-box-art-illustration/7264516b-0e5b-4675-94b5-0c68f7d6d7ec"
          },
          {
                "label": "AyaLuna's VOCALOID Box Art Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/AyaLuna-VOCABOXART.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/ayaluna-s-vocaloid-box-art-illustration/a48593ed-7178-403e-b9af-39eb4daac584"
          },
          {
                "label": "Ayano Aishi - VOCALOID Box Art Style",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/yan-sim-vocaloid.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/ayano-aishi-vocaloid-box-art-style/ad3c911b-a70e-4bb9-9725-e12f1d0ff030"
          },
          {
                "label": "KuraiP's VOCALOID Box Art Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/commission-illustration.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/kuraip-s-vocaloid-box-art-illustration/eddf6fc5-a777-4ffe-b3cf-abedd8379c8d"
          },
          {
                "label": "Megpoid Gumi",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/gumtits.png"
          },
          {
                "label": "Monobata's OC Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/roblox-oc-comm.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/monobata-s-silly-oc-illustration/20a5dad7-1534-4e3d-80aa-bbcbbc583fc0"
          },
          {
                "label": "Emi's Husband's Noelle Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/noelle.png",
                "link": "https://vgen.co/NeruNemuTeto/portfolio/showcase/emi-s-husband-s-character-illustration-design/ec4f77b1-66ad-4304-831b-d1ab2adfbc53"
          },
          {
                "label": "Yumemi Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/yumemi.png"
          },
          {
                "label": "Noah Illustration",
                "gradient": "#f2ecef",
                "image": "/images/illustrations/noah-3.png"
          }
    ],
    skits: [
      {
        label: 'Yuri Wolf',
        gradient: '#efe9ee',
        image: '/videos/illustrated-skits/YURI-WOLF-1.mp4',
        credit: 'Voice actor: Eunoe Atoms',
      },
      {
        label: 'Yuri Pen',
        gradient: '#eceeef',
        image: '/videos/illustrated-skits/2-yuri-pen.mp4',
        credit: 'Social Post',
      },
      {
        label: 'Access to the Internet',
        gradient: '#eef0ea',
        image: '/videos/illustrated-skits/kangel.mp4',
        credit: 'Voiced by: Alekirser',
      },
      {
        label: 'Messages',
        gradient: '#f0ecef',
        image: '/videos/illustrated-skits/kangel-reply.mp4',
        credit: 'Social Post',
      },
      {
        label: "Natsuki's Requests",
        gradient: '#f3ecee',
        image: '/videos/illustrated-skits/silly-natsuki.mp4',
        credit: 'Mukei Yukei by Tamura Meimi',
      },
      {
        label: 'Be Cringe and Free',
        gradient: '#efeceb',
        image: '/videos/illustrated-skits/be-cringe-natsuki.mp4',
        credit: 'Voiced by: Alekirser',
      },
      {
        label: 'Crazy Rats',
        gradient: '#ecebe8',
        image: '/videos/illustrated-skits/yuri_and_the_crazy_rats.mp4',
        credit: 'Voiced by: Alekirser',
      },
      {
        label: "Yuri's Mario Party",
        gradient: '#eceff1',
        image: '/videos/illustrated-skits/whos-a-what-now.mp4',
        credit: 'Voiced by: Eunoe Atoms',
      },
    ],
  },
];
