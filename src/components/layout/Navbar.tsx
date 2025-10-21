import { Search, LogOut, User, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden text-gray-400 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </Button>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            type="text"
            placeholder="Search..."
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Avatar className="w-8 h-8 bg-green-500/20 border border-green-500/50">
          <AvatarFallback className="bg-transparent text-green-500">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
        
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-400 hover:text-red-500"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </nav>
  );
}
