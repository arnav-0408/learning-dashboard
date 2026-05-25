export interface Course {
  id: string;
  title: string;
  progress: number;    // 0–100
  icon_name: string;   // matches a Lucide icon name
  created_at: string;
}

export interface NavItem {
  id:    string;
  label: string;
  icon:  string;
}
