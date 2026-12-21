import { Sidebar } from "@/components/sidebar";
export default function Docs({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap docs">
      <Sidebar />
      {children}
    </div>
  );
}
