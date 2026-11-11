// Bootstrap types for the committed schema. After applying migrations locally,
// run `npm run db:types` to regenerate this file from PostgreSQL.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Table<Row, Insert = Partial<Row>, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type Timestamped = {
  created_at: string;
  updated_at: string;
};

export type Market = Timestamped & {
  id: string;
  code: string;
  name: string;
  locale: string;
  currency: string;
  timezone: string;
  is_active: boolean;
};

export type Profile = Timestamped & {
  clerk_user_id: string;
  email: string | null;
  display_name: string | null;
  avatar_url: string | null;
  default_market_id: string | null;
  last_synced_at: string | null;
};

export type Category = Timestamped & {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
};

export type Retailer = Timestamped & {
  id: string;
  market_id: string;
  slug: string;
  legal_name: string | null;
  display_name: string;
  description: string | null;
  website_url: string | null;
  logo_path: string | null;
  status: "pending" | "active" | "suspended" | "archived";
  created_by: string | null;
};

export type RetailerMember = Timestamped & {
  retailer_id: string;
  clerk_user_id: string;
  role: "owner" | "admin" | "editor" | "viewer";
  status: "invited" | "active" | "suspended";
};

export type Offer = Timestamped & {
  id: string;
  retailer_id: string;
  category_id: string;
  market_id: string;
  title: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  currency: string;
  starts_at: string;
  ends_at: string;
  status:
    | "draft"
    | "review"
    | "scheduled"
    | "published"
    | "paused"
    | "expired"
    | "archived";
  terms: string | null;
  source_url: string | null;
  published_at: string | null;
  created_by: string | null;
};

export type OfferAsset = {
  id: string;
  offer_id: string;
  storage_path: string;
  kind: "image" | "document";
  alt_text: string | null;
  sort_order: number;
  created_at: string;
};

export type SavedOffer = {
  clerk_user_id: string;
  offer_id: string;
  created_at: string;
};

export type NotificationPreference = {
  clerk_user_id: string;
  email_enabled: boolean;
  push_enabled: boolean;
  deal_alerts: boolean;
  expiry_reminders: boolean;
  updated_at: string;
};

export type EarlyAccess = {
  email: string;
  role: "consumer" | "merchant";
  store: string | null;
  updates: boolean;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      markets: Table<Market>;
      profiles: Table<
        Profile,
        Partial<Omit<Profile, "clerk_user_id">> & Pick<Profile, "clerk_user_id">
      >;
      categories: Table<Category>;
      retailers: Table<Retailer>;
      retailer_members: Table<RetailerMember>;
      offers: Table<Offer>;
      offer_assets: Table<OfferAsset>;
      saved_offers: Table<SavedOffer>;
      notification_preferences: Table<NotificationPreference>;
      early_access: Table<
        EarlyAccess,
        Partial<Omit<EarlyAccess, "email" | "role">> &
          Pick<EarlyAccess, "email" | "role">
      >;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
