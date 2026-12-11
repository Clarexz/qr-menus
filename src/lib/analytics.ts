// Datos de ejemplo — no hay tracking real conectado todavía.
export type DailyViews = { day: string; views: number };
export type TopItem = { name: string; views: number };

export type MockAnalytics = {
  totalScans: number;
  uniqueVisitors: number;
  avgTimeOnMenu: string;
  weeklyViews: DailyViews[];
  topItems: TopItem[];
};

export function getMockAnalytics(): MockAnalytics {
  return {
    totalScans: 428,
    uniqueVisitors: 312,
    avgTimeOnMenu: "1m 42s",
    weeklyViews: [
      { day: "Lun", views: 38 },
      { day: "Mar", views: 45 },
      { day: "Mié", views: 41 },
      { day: "Jue", views: 52 },
      { day: "Vie", views: 78 },
      { day: "Sáb", views: 96 },
      { day: "Dom", views: 78 },
    ],
    topItems: [
      { name: "Alitas 10 pz", views: 96 },
      { name: "Ribs & Wings", views: 84 },
      { name: "Boneless 10 pz", views: 71 },
      { name: "Martes de Alitas para Compartir", views: 58 },
      { name: "Michelada", views: 49 },
    ],
  };
}
