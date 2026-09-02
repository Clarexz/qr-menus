import { getMenu } from "@/lib/menu";
import DashboardSidebar from "@/components/DashboardSidebar";
import { ToastProvider } from "@/components/Toast";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menu = await getMenu();

  return (
    <ToastProvider>
      <div className="flex min-h-screen w-full flex-col bg-cream md:flex-row md:items-start overflow-x-hidden">
        <DashboardSidebar businessName={menu.business.name} />
        <div className="flex-1 min-w-0 w-full overflow-x-hidden">
          {children}
        </div>
      </div>
    </ToastProvider>
  );
}
