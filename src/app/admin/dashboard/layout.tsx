import { isAdminAuthenticated } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Building2, BookOpen, Settings, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-50 w-full">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="bg-[#11799B] p-1.5 rounded-lg">
              <Building2 className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl text-[#11799B]">MediHelp Admin</span>
          </Link>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <SidebarLink href="/admin/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
          <SidebarLink href="/admin/dashboard/doctors" icon={<Users size={20} />} label="Manage Doctors" />
          <SidebarLink href="/admin/dashboard/hospitals" icon={<Building2 size={20} />} label="Manage Hospitals" />
          <SidebarLink href="/admin/dashboard/blogs" icon={<BookOpen size={20} />} label="Manage Blogs" />
          <SidebarLink href="/admin/dashboard/specialties" icon={<Settings size={20} />} label="Specialties" />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium mb-2">
            <Home size={20} />
            <span>Go to Website</span>
          </Link>
          <form action="/admin/logout" method="POST">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-auto">
        {children}
      </main>
    </div>
  );
}

function SidebarLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 hover:text-[#11799B] rounded-lg transition-colors text-sm font-medium group"
    >
      <span className="text-gray-400 group-hover:text-[#11799B] transition-colors">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
