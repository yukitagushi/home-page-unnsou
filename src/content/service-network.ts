export type Location = {
  number: string;
  name: string;
  address: string;
  services: string;
  mapUrl: string;
  routeUrl: string;
};

export const locations: Location[] = [
  {
    number: "01",
    name: "本社営業所",
    address: "岩手県下閉伊郡岩泉町",
    services: "一般貨物運送、チャーター便、定期便、倉庫保管、配車管理",
    mapUrl: "#",
    routeUrl: "#",
  },
];
