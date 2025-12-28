"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Plus, FileText, Settings, Search, Folder } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AppSidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn("pb-12 h-screen border-r bg-background", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center justify-between mb-2 px-4">
             <h2 className="text-xl font-bold tracking-tight">DigiNotes</h2>
             <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
          </div>
          <div className="px-4 mb-4">
              <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search notes..." className="pl-8" />
              </div>
          </div>
          
          <div className="space-y-1 px-2">
            <Button variant="secondary" className="w-full justify-start">
              <Plus className="mr-2 h-4 w-4" />
              New Note
            </Button>
          </div>
        </div>
        
        <div className="px-3 py-2">
          <h3 className="mb-2 px-4 text-xs font-semibold text-muted-foreground tracking-wider uppercase">
            Library
          </h3>
          <ScrollArea className="h-[300px] px-2">
            <div className="space-y-1">
              {/* Mock Data for now */}
              <Button variant="ghost" className="w-full justify-start">
                <Folder className="mr-2 h-4 w-4" />
                Personal
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Folder className="mr-2 h-4 w-4" />
                Work
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Ideas.md
              </Button>
               <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Project Plan.md
              </Button>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
                <AppSidebar className="border-none" />
            </SheetContent>
        </Sheet>
    )
}
