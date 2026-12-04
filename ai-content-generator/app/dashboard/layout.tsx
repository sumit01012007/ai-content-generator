import React from "react";
import SideNav from "./_components/SideNav";
import Header from "./_components/Header";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 md:block">
        <SideNav />
      </aside>

      {/* Main Content */}
      <div className="md:ml-64 min-h-screen">
        <Header />
        <div className="md:hidden">
          <SideNav mobile />
        </div>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
