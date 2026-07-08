import { ExperienceItem, EducationItem, ProjectItem, BlogPostItem, CertificationItem, LanguageItem } from './types';

export const personalInfo = {
  name: 'Naeem Iftikhar',
  title: 'E-commerce Specialist & Business Manager',
  email: 'Naeem_iftikhar@outlook.com',
  phones: ['+92 333 5892312', '+92 346 8487149'],
  address: '23330 V/P.O Bazargi, Swabi, Khyber Pakhtunkhwa, PK',
  twitter: 'Naeem_eftikhar',
  linkedin: '#', // placeholder as none in CV
  github: '#',
  about: 'Experienced E-commerce Manager with Expertise in Platforms like eBay, Amazon, Meta, Shopify, and WordPress. Skilled in SEO, Listing Optimization, Digital Marketing, and Content Creation to Drive Online Sales and Enhance Brand Visibility. Proficient in Inventory Management, Customer Engagement, and Data Analytics to Ensure Smooth Operations and Informed Decision-Making. Adept at Responsive Web Design, Shopify, and WordPress Customization to Create User-Friendly Online Storefronts. A Creative Problem-Solver with Strong Adaptability and a Passion for Delivering Exceptional Customer Experiences.'
};

export const skills = [
  { name: 'E-commerce Strategy', rating: 95, category: 'E-commerce' },
  { name: 'eBay & Amazon VA', rating: 90, category: 'E-commerce' },
  { name: 'SEO Optimization', rating: 88, category: 'Marketing' },
  { name: 'Digital Marketing', rating: 92, category: 'Marketing' },
  { name: 'Inventory Management', rating: 85, category: 'Business' },
  { name: 'Customer Service', rating: 90, category: 'Business' },
  { name: 'Content Creation', rating: 80, category: 'Marketing' },
  { name: 'Brand Development', rating: 82, category: 'Business' },
  { name: 'Responsive Web Design', rating: 85, category: 'Tech' },
  { name: 'Leadership & Administration', rating: 88, category: 'Business' }
];

export const workHistory: ExperienceItem[] = [
  {
    id: 'exp1',
    role: 'E-Commerce Manager',
    company: 'Himalayan Harvest Co.',
    period: 'Jan 2024 - Feb 2025',
    highlights: [
      'Managed operations on major e-commerce platforms including eBay, Amazon, Shopify, and WordPress, ensuring full compliance with government regulations and marketplace policies.',
      'Designed and executed comprehensive social media marketing campaigns to optimize digital brand presence and drive high-intent store traffic.',
      'Oversaw end-to-end inventory management and utilized key data analytics to streamline operations, reduce stockouts, and inform strategic decisions.',
      'Led continuous website optimization projects and product listing optimizations (titles, bullet points, backend keywords) to maximize organic search rankings.'
    ]
  },
  {
    id: 'exp2',
    role: 'E-Commerce Manager (Shopify Dropshipping)',
    company: 'Self-Employed',
    period: 'Jun 2020 - Dec 2024',
    highlights: [
      'Built, designed, and fully customized Shopify e-commerce storefronts tailored for seamless user navigation and maximum conversion rate.',
      'Curated trending products and optimized listing details to appeal to target audiences, managing suppliers across Alibaba, AliExpress, and CJdropshipping.',
      'Executed highly targeted paid ad campaigns on Meta platforms (Facebook & Instagram), continuously refining ad creatives and targeting to maximize ROAS.',
      'Sustained prompt customer service, processed high-volume orders efficiently, and maintained rigid quality standards to foster customer trust and repeat orders.'
    ]
  },
  {
    id: 'exp3',
    role: 'Sales Executive',
    company: 'Topline Marketing PVT. LTD.',
    period: 'Aug 2020 - Jan 2021',
    highlights: [
      'Formulated and rolled out targeted sales strategies utilizing social media marketing and structured cold calling funnels.',
      'Successfully promoted and closed deals on high-value products and services, including property developments, commercial management, leasing, and investments.',
      'Maintained consistent outreach logs, handled client consultations with professionalism, and systematically nurtured leads from discovery to acquisition.'
    ]
  },
  {
    id: 'exp4',
    role: 'Business Development Officer',
    company: 'Hira School and College System',
    period: 'Jun 2018 - Feb 2019',
    highlights: [
      'Administered school management software and streamlined database systems for students, staff, and payroll logistics.',
      'Supervised official social media accounts, driving local community engagement and implementing brand-aligned promotional campaigns.',
      'Coordinated admissions marketing events, addressed customer inquiries, and championed team support initiatives to secure high student/parent satisfaction.'
    ]
  }
];

export const educationHistory: EducationItem[] = [
  {
    id: 'edu1',
    institution: 'International Islamic University Islamabad',
    degree: 'Bachelor in Bio-Technology',
    period: 'Sep 2019 - Aug 2024',
    location: 'Islamabad'
  },
  {
    id: 'edu2',
    institution: 'Nicon Digi Skills Institute',
    degree: 'Diploma in Information Technology',
    period: 'Feb 2019 - Sep 2019',
    location: 'Rawalpindi'
  },
  {
    id: 'edu3',
    institution: 'National Freelancing and Training Program',
    degree: 'Ecommerce & Freelancing Certification',
    period: 'May 2020 - Sep 2020',
    location: 'Islamabad'
  }
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert1',
    title: 'Technical Support Fundamentals',
    issuer: 'Google LLC (via Coursera)',
    year: 2024
  },
  {
    id: 'cert2',
    title: 'Organizational Leadership',
    issuer: 'Northwestern University (via Coursera)',
    year: 2024
  },
  {
    id: 'cert3',
    title: 'Allied Health Department Certification',
    issuer: 'National Institute of Health',
    year: 2022
  },
  {
    id: 'cert4',
    title: 'Blood Donation Campaign Volunteer',
    issuer: 'Red Crescent Islamabad',
    year: 2024
  }
];

export const languages: LanguageItem[] = [
  { language: 'English', proficiency: 'Professional (Good)' },
  { language: 'Urdu', proficiency: 'Professional (Good)' },
  { language: 'Pashto', proficiency: 'Native / Bilingual' },
  { language: 'Punjabi', proficiency: 'Conversational (Intermediate)' },
  { language: 'Saraiki', proficiency: 'Conversational (Intermediate)' }
];

export const projects: ProjectItem[] = [
  {
    id: 'proj1',
    title: 'eBay & Amazon Listing Optimization Campaign',
    category: 'va',
    description: 'A complete listings audit and strategic SEO overhaul that boosted visibility and sales for top-performing items.',
    longDescription: 'Applying advanced market research, keyword indexing, and catalog architecture, this project involved auditing 150+ listings on eBay and Amazon. Implemented high-converting HTML templates for eBay, structured bullet points for Amazon, backend search terms, and title optimization focusing on buyers intent. Sourced high-quality product assets and improved graphics layout, leading to improved organic reach.',
    technologies: ['eBay Seller Hub', 'Amazon Brand Registry', 'Helium 10', 'Zik Analytics', 'Canva', 'HTML/CSS'],
    metrics: '+35% Conversion Rate | +48% Search Impressions | Top 10 Keyword Rankings',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    ebayAmazonSpecific: true
  },
  {
    id: 'proj2',
    title: 'Shopify Dropshipping Store Scale-up',
    category: 'ecommerce',
    description: 'Designed and scaled an automated dropshipping storefront integrated with global logistics channels.',
    longDescription: 'Created a highly responsive, custom-branded Shopify store from scratch. Curated a winner-product portfolio by conducting strict margin audits and audience demand checks. Synchronized automated fulfillment channels through CJdropshipping and AliExpress. Handled full ad creation and targeting on Facebook & Instagram, allocating budget to high-yield custom-audiences.',
    technologies: ['Shopify Liquid', 'Meta Ads Manager', 'CJdropshipping', 'Alibaba API', 'Google Analytics'],
    metrics: '$12,500/Mo Revenue | 3.2x Meta Ads ROAS | 98.7% Order Fulfillment Accuracy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj3',
    title: 'Multi-Channel Inventory Sync & Admin System',
    category: 'ecommerce',
    description: 'Established a unified operations pipeline synchronizing stock levels and compliance standards across platforms.',
    longDescription: 'Developed a robust, spreadsheet-backed inventory management tracker for Himalayan Harvest Co. that dynamically tracked stock depletion across eBay, Amazon, and their standalone WordPress site. Ensured strict adherence to platform terms and government health regulations. Formulated and implemented high-satisfaction SLA frameworks for customer service inquiries.',
    technologies: ['Excel Advanced', 'Google Sheets CRM', 'WordPress/WooCommerce', 'eBay API', 'Amazon Seller Central'],
    metrics: '0% Stockout Incidents | <12 Hours Avg Response Time | 100% Marketplace Policy Compliance',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    ebayAmazonSpecific: true
  },
  {
    id: 'proj4',
    title: 'Real Estate Social Media & Lead Gen Campaign',
    category: 'marketing',
    description: 'Structured automated sales funnels combining organic Meta social engagement and high-efficiency cold outreach.',
    longDescription: 'Led high-converting lead generation campaigns for premium real estate developments at Topline Marketing. Devised custom ad campaigns targeting high-net-worth individuals interested in property leasing and commercial investment. Built landing pages that collected pre-qualified leads, paired with structured script cold calling protocols.',
    technologies: ['Facebook Lead Ads', 'Meta Business Suite', 'CRM Pipelines', 'Telephony Outreach', 'Canva Graphics'],
    metrics: '120+ Qualified Investors Sourced | 18% Lead-to-Meeting Conversion | 2.4% Average CPL Decrease',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80'
  }
];

export const blogPosts: BlogPostItem[] = [
  {
    id: 'blog1',
    title: 'The Art of Listing Optimization: Scaling on eBay and Amazon in 2026',
    summary: 'Discover the exact listing templates, search indexing metrics, and bullet configurations required to win the marketplace buy-box.',
    content: `E-commerce marketplaces like eBay and Amazon are more competitive than ever. Relying purely on standard titles and default descriptions is a fast track to page 5. To achieve sustainable organic traffic, listings must be designed for both search algorithms (A10 / Cassini) and real human buyers.

### 1. Title Architecture: The Search First Approach
Your title is your primary keyword vehicle. Do not waste space with subjective words like "awesome" or "premium" unless it is a top search term.
* **Amazon Blueprint**: Brand + Model + Core Feature + Material + Size + Color.
* **eBay Blueprint**: Main Keywords + Secondary Keywords + Key Specification (e.g., "Waterproof", "USB-C"). Utilize all 80 characters.

### 2. The Conversion Battle: Bullet Points & Content
Once a buyer clicks your listing, you have 3 seconds to retain them.
* **Bullet 1**: The immediate benefit (Solve the user's primary problem).
* **Bullet 2**: Material specifications & quality metrics (Build instant trust).
* **Bullet 3**: Compatibility details (Eliminate pre-purchase objections).
* **Bullet 4**: Package contents (Clear expectations of what is in the box).
* **Bullet 5**: Customer care & Satisfaction guarantee.

### 3. Backend Keyword Indexing
On Amazon, your backend search terms should never duplicate words already used in the title. Enter synonyms, use abbreviations, and skip punctuation to save characters. On eBay, ensure your Item Specifics are fully filled out, as filters are the main way buyers narrow down search results.`,
    category: 'eBay/Amazon',
    date: 'June 28, 2026',
    readTime: '5 min read',
    author: 'Naeem Iftikhar',
    tags: ['E-commerce SEO', 'eBay', 'Amazon', 'Listing Optimization', 'Virtual Assistant']
  },
  {
    id: 'blog2',
    title: 'Mastering Meta Ads for Shopify: How to Maintain 3x+ ROAS',
    summary: 'A deep-dive analysis of audience segmenting, dynamic creative optimization, and funnel logic for dropshipping stores.',
    content: `Paid customer acquisition can drain budgets rapidly if executed without structured funnels. Over the course of running independent dropshipping brands, I have developed a repeatable, high-ROAS Meta Ads testing framework.

### Phase 1: Dynamic Creative Testing (DCT)
Never assume you know which ad image or copy will perform best. Start with a Dynamic Creative ad set.
* Input 3 highly distinct scroll-stopping video hooks (first 3 seconds are vital).
* Add 2 alternate primary texts (one long-form benefit-driven, one short-form urgency-driven).
* Run this at a low budget for 48 hours to let Meta's machine learning find the winning combinations.

### Phase 2: Lookalike & Custom Audiences
Do not target broad, generic interests forever. Leverage pixel data to build high-converting audiences:
* **95% Video Views**: Build an audience of users who watched nearly your entire product video. Retarget them with a 10% discount.
* **Initiate Checkout / Add to Cart**: Users who fell off at the final mile. Send a gentle reminder highlighting free shipping or money-back guarantees.
* **Purchase Lookalikes**: Once you reach 100 purchases, build a 1% Lookalike audience. This is where scaling becomes highly efficient.

### Phase 3: The Offer is King
If your product has no unique selling proposition (USP), no amount of perfect ad targeting can save it. Ensure your Shopify store has a clean, high-contrast, frictionless layout, offering bundle discounts (Buy 1 Get 1 50% Off) to maximize Average Order Value (AOV).`,
    category: 'Marketing',
    date: 'May 14, 2026',
    readTime: '7 min read',
    author: 'Naeem Iftikhar',
    tags: ['Shopify', 'Dropshipping', 'Meta Ads', 'Social Media Marketing', 'Conversion Rate']
  },
  {
    id: 'blog3',
    title: 'Multi-Channel Inventory Strategy: Protecting Margins & Staying Compliant',
    summary: 'Practical tactics to synchronize inventory and maintain operational compliance across complex marketplace infrastructures.',
    content: `When scaling an e-commerce business from a single store to a multi-channel network (such as running Amazon, eBay, Shopify, and WordPress in parallel), administrative overhead grows exponentially. Stockouts on Amazon and eBay are heavily penalized, lowering search rankings and, in extreme cases, causing account suspension.

### 1. The Risk of Multi-Platform Stockouts
If you sell your last unit of an item on Shopify, but your eBay listing remains active, a buyer might purchase it. Being forced to cancel an order due to being out-of-stock instantly damages your seller health rating.
* **The Solution**: Maintain a centralized inventory database. If your budget is lean, use custom spreadsheets utilizing automation triggers, or sync platforms via low-cost multi-channel integrators. Always set a 'buffer stock' limit of 2-5 units on active marketplaces so listing displays show out-of-stock before you completely run out.

### 2. Complying with Platform Policies & Regulatory Standards
Different marketplaces have distinct rules. What is allowed on a Shopify store might get your eBay account flagged:
* **eBay**: Strict limits on outbound links. Never link to external checkout portals.
* **Amazon**: Extremely strict packaging rules. Never include promotional leaflets prompting users to buy off-platform.
* **Government Compliances**: For agricultural or wellness brands (like Himalayan Harvest Co.), ensure all organic claims, ingredients, and storage guidelines are explicitly backed by laboratory test sheets and fully compliant with import regulations.

### 3. Streamlining Customer Service SLAs
To maintain perfect seller accounts, customer inquiries must be answered within 24 hours. Formulate structured FAQ templates for common questions (shipping time, returns, item specifications). This allows virtual assistants to respond with professional, pre-audited answers within minutes, boosting customer confidence and ratings.`,
    category: 'Business',
    date: 'April 03, 2026',
    readTime: '6 min read',
    author: 'Naeem Iftikhar',
    tags: ['Inventory Control', 'Operations', 'Marketplace Policy', 'Business Administration']
  }
];
