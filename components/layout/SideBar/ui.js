"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export function FloatingSidebar({
    children,
    avatarSrc,
    avatarFallback = "U",
    onLogout
}) {
    return (
        <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50">
            <div className="bg-background/95 backdrop-blur-sm border rounded-full p-2 shadow-lg">
                <TooltipProvider delayDuration={0}>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-center py-1">
                            <Avatar className="size-12 border-2 border-primary/20">
                                <AvatarImage src={avatarSrc} alt="User avatar" />
                                <AvatarFallback>{avatarFallback}</AvatarFallback>
                            </Avatar>
                        </div>

                        <div className="h-px bg-border mx-2" />

                        {children}

                        <div className="h-px bg-border mx-2" />

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={onLogout}
                                    className="size-12 rounded-full transition-all hover:scale-110"
                                >
                                    <LogOut className="size-5" />
                                    <span className="sr-only">Logout</span>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                                <p>Sair</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </TooltipProvider>
            </div>
        </div>
    );
}

function FloatingSidebarItem({ id, icon: Icon, label, isActive, onClick }) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onClick?.(id)}
                    className={cn(
                        "size-12 rounded-full transition-all hover:scale-110",
                        isActive &&
                        "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                    )}
                >
                    <Icon className="size-5" />
                    <span className="sr-only">{label}</span>
                </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
                <p>{label}</p>
            </TooltipContent>
        </Tooltip>
    );
}

FloatingSidebar.Item = FloatingSidebarItem;