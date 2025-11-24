import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { NavLinks } from "./NavLinks";

export const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger className="md:hidden p-2">
        <Menu className="h-6 w-6" />
      </SheetTrigger>
      <SheetContent side="left" className="w-64">
        <nav className="mt-10 space-y-6">
          <NavLinks />
        </nav>
      </SheetContent>
    </Sheet>
  );
};
