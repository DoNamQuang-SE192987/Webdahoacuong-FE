import { Project } from "@/types/admin";

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4491'}/api/projects`, { cache: 'no-store' });
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    return [];
  }
}

export async function CompletedProjects() {
  const projects = await getProjects();

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Dự Án Đã Hoàn Thành</h2>
          <p className="mt-4 text-lg text-slate-600">
            Xem công trình của chúng tôi tại các ngôi nhà đẹp
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md border border-slate-100">
              <div className="relative h-72 w-full overflow-hidden">
                <img 
                  src={project.image?.startsWith('http') ? project.image : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4491'}${project.image}`} 
                  alt={project.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">Chưa có dự án nào.</div>
          )}
        </div>
      </div>
    </section>
  );
}
