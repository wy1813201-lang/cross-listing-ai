export interface ListingInput {
  productName: string;
  category: string;
  features: string;
  targetMarket: string;
  platform: string;
}

export interface ListingOutput {
  title: string;
  bulletPoints: string[];
  description: string;
  keywords: string[];
}
