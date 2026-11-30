import { lazy } from "react";

// Every route except the landing page is code-split, so "/" only downloads what it renders.
export const LoginCard = lazy(() => import("@/pages/dwh/login/page"));
export const RegisterCard = lazy(() => import("@/pages/dwh/register/page"));
export const DWHLayout = lazy(() => import("@/pages/dwh/layout"));
export const CustomerPage = lazy(() => import("@/pages/dwh/customer/page"));
export const DashboardPage = lazy(() => import("@/pages/dwh/dashboard/page"));
export const OrderPage = lazy(() => import("@/pages/dwh/orders/page"));
export const PartsStoragePage = lazy(() => import("@/pages/dwh/partsstorage/page"));
export const RoleManagementPage = lazy(() => import("@/pages/dwh/rolemanagement/page"));
export const WareHousePage = lazy(() => import("@/pages/dwh/warehouse/page"));
export const LegalPage = lazy(() => import("@/pages/legal/page"));
export const ChatPage = lazy(() => import("@/pages/chat/ChatPage"));
export const SessionProvider = lazy(() =>
    import("@/context/SessionProvider").then((m) => ({ default: m.SessionProvider })),
);
