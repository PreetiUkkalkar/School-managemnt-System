import { 
  UserGroupIcon, 
  ClipboardDocumentCheckIcon, 
  HomeIcon 
} from "@heroicons/react/24/outline";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: HomeIcon, href: "dashboard" },
  { id: "students", label: "Students", icon: UserGroupIcon, href: "students" },
  { id: "tasks", label: "Tasks", icon: ClipboardDocumentCheckIcon, href: "tasks" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div className="w-64 bg-gray-950 text-white h-screen sticky top-0 flex flex-col">

      {/* HEADER */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold tracking-wide">Admin Panel</h1>
        <p className="text-sm text-gray-400 mt-1">School Management</p>
      </div>
      
      {/* NAV */}
      <nav className="mt-6 px-3 space-y-2">

        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.href)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-300 group
            ${
              activePage === item.href
                ? "bg-gradient-to-r from-gray-800 to-gray-700 text-white shadow-lg scale-[1.02]"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            {/* ICON */}
            <item.icon className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:scale-110" />

            {/* TEXT */}
            <span className="font-medium tracking-wide">
              {item.label}
            </span>

            {/* ACTIVE INDICATOR */}
            {activePage === item.href && (
              <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></span>
            )}
          </button>
        ))}

      </nav>

      {/* FOOTER */}
      <div className="mt-auto p-4 text-xs text-gray-500 text-center border-t border-gray-800">
        © 2026 EduManage
      </div>

    </div>
  );
}