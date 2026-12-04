export default function NavbarFooter() {
  return (
    <div className="w-full shrink-0 border-t border-gray-200 px-4 py-5">
      <div className="flex min-w-0 items-center gap-3">
        {/* Profile Image */}
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gray-200">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>

        {/* User Name */}
        <p className="min-w-0 truncate text-sm font-medium text-gray-800">
          Hi, Customer Success
        </p>
      </div>
    </div>
  );
}
