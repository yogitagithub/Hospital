import { Building2, Users, BookOpen, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

async function getStats() {
  const { count: doctorsCount } = await supabase.from('doctors').select('*', { count: 'exact', head: true });
  const { count: hospitalsCount } = await supabase.from('hospitals').select('*', { count: 'exact', head: true });
  const { count: blogsCount } = await supabase.from('blogs').select('*', { count: 'exact', head: true });
  const { data: testimonials } = await supabase.from('testimonials').select('rating');
  
  const avgRating = testimonials?.length 
    ? (testimonials.reduce((acc, curr) => acc + (curr.rating || 0), 0) / testimonials.length).toFixed(1)
    : "4.8";

  return {
    doctors: doctorsCount || 0,
    hospitals: hospitalsCount || 0,
    blogs: blogsCount || 0,
    rating: avgRating
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Manage your website content from here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Doctors" 
          value={stats.doctors.toString()} 
          icon={<Users className="text-blue-600" size={24} />}
          description="Registered on platform"
        />
        <StatCard 
          title="Total Hospitals" 
          value={stats.hospitals.toString()} 
          icon={<Building2 className="text-green-600" size={24} />}
          description="Partner hospitals"
        />
        <StatCard 
          title="Health Blogs" 
          value={stats.blogs.toString()} 
          icon={<BookOpen className="text-purple-600" size={24} />}
          description="Published articles"
        />
        <StatCard 
          title="Avg Rating" 
          value={stats.rating} 
          icon={<Star className="text-yellow-600" size={24} />}
          description="User satisfaction"
        />
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Recent Activities</h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <p className="text-gray-500 text-center py-8">Welcome to the admin panel. Start managing your data using the sidebar.</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, description }: { title: string; value: string; icon: React.ReactNode; description: string }) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</CardTitle>
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-gray-400 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
