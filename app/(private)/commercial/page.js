"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PaperclipIcon, SendIcon, MicIcon } from "lucide-react";

export default function ChatScreen({
    openChats = [],
    resolvedChats = [],
    currentChat = null,
    messages = [],
    onSendMessage,
    onSendFile,
    onSendAudio,
    onMarkResolved,
    onTabChange,
}) {
    return (
        <div className="flex h-screen bg-background animate-fadeSlideIn">
            {/* Left Panel - Chat List */}
            <Card className="w-[600px] h-full rounded-none border-r flex flex-col">
                {/* Tabs */}
                <Tabs defaultValue="open" className="w-full" onValueChange={onTabChange}>
                    <TabsList className="w-full grid grid-cols-2 rounded-none h-14">
                        <TabsTrigger
                            value="open"
                            className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-none"
                        >
                            ABERTOS
                        </TabsTrigger>
                        <TabsTrigger
                            value="resolved"
                            className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-none"
                        >
                            RESOLVIDOS
                        </TabsTrigger>
                    </TabsList>

                    {/* Open Chats */}
                    <TabsContent value="open" className="flex-1 overflow-auto m-0 p-0">
                        <div className="border-b px-4 py-3">
                            <div className="text-sm font-medium">ATENDENDO</div>
                        </div>
                        <div className="divide-y">
                            {openChats.map((chat, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-4 hover:bg-accent cursor-pointer"
                                >
                                    <Avatar className="w-12 h-12">
                                        <AvatarFallback className="bg-muted">
                                            {chat.name?.substring(0, 2).toUpperCase() || "??"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="font-medium text-sm">{chat.name}</div>
                                            <div className="text-xs text-muted-foreground whitespace-nowrap">
                                                {chat.time}
                                            </div>
                                        </div>
                                        <div className="text-sm text-muted-foreground truncate mt-1">
                                            {chat.lastMessage}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t px-4 py-3 mt-4">
                            <div className="text-sm font-medium">AGUARDANDO</div>
                        </div>
                    </TabsContent>

                    {/* Resolved Chats */}
                    <TabsContent value="resolved" className="flex-1 overflow-auto m-0 p-0">
                        <div className="divide-y">
                            {resolvedChats.map((chat, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-4 hover:bg-accent cursor-pointer"
                                >
                                    <Avatar className="w-12 h-12">
                                        <AvatarFallback className="bg-muted">
                                            {chat.name?.substring(0, 2).toUpperCase() || "??"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="font-medium text-sm">{chat.name}</div>
                                            <div className="text-xs text-muted-foreground whitespace-nowrap">
                                                {chat.time}
                                            </div>
                                        </div>
                                        <div className="text-sm text-muted-foreground truncate mt-1">
                                            {chat.lastMessage}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </Card>

            {/* Right Panel - Chat Area */}
            <div className="flex-1 flex flex-col bg-blue-100">
                {/* Chat Header */}
                {currentChat && (
                    <div className="bg-muted border-b px-6 py-4 flex items-center gap-3">
                        <Avatar className="w-12 h-12">
                            <AvatarFallback>
                                {currentChat.name?.substring(0, 2).toUpperCase() || "??"}
                            </AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{currentChat.name}</div>
                    </div>
                )}

                {/* Messages Area */}
                <div className="flex-1 overflow-auto p-6">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex mb-4 ${message.sent ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`max-w-[70%] rounded-lg px-4 py-2 ${message.sent
                                    ? "bg-muted text-foreground"
                                    : "bg-background text-foreground"
                                    }`}
                            >
                                {message.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="px-6 py-2 flex justify-end gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs"
                        onClick={onMarkResolved}
                    >
                        Botão marcar resolvido
                    </Button>
                    <Button variant="ghost" size="sm" className="text-xs">
                        Botão sugestão de IA
                    </Button>
                </div>

                {/* Input Area */}
                <div className="border-t bg-background p-4">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0"
                            onClick={onSendFile}
                        >
                            <PaperclipIcon className="w-5 h-5" />
                        </Button>
                        <div className="flex-1 relative">
                            <Input
                                placeholder="Botão para enviar files"
                                className="pr-10"
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 -translate-y-1/2"
                                onClick={onSendMessage}
                            >
                                <SendIcon className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="text-xs text-muted-foreground whitespace-nowrap">
                            Enviar msg e áudio
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0"
                            onClick={onSendAudio}
                        >
                            <MicIcon className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}