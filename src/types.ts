export type DressStyle = "벨라인" | "머메이드" | "A라인" | "프린세스";

export type Dress = {
  id: string;
  name: string;
  style: DressStyle;
  image: string;
  price: number;
  shopIds: string[];
};

export type Shop = {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  priceRange: { min: number; max: number };
  dressIds: string[];
};

export type SlotTemplate = {
  closedDay: string;
  days: string[];
  times: string[];
};

export type TourBagItem = {
  shopId: string;
  dressId?: string;
};

export type Booking = {
  id: string;
  shopId: string;
  dressIds: string[];
  day: string;
  time: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
};
