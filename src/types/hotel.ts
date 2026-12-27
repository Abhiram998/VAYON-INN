export interface HotelConfig {
  name: string;
  brand: string;
  logo: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  mapLocation: string | null;
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    twitter: string | null;
  };
}
