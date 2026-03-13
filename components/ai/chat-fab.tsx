"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X, MessageSquare } from "lucide-react"
import AIChatbot from "@/components/ai/chatbot"
import { getCurrentUser, type UserRole } from "@/lib/auth"

export default function ChatFloatingButton() {
  const [open, setOpen] = useState(false)
  const [userRole, setUserRole] = useState<UserRole>("citizen")

  useEffect(() => {
    const user = getCurrentUser()
    if (user?.role) setUserRole(user.role)
    const handleOpen = () => setOpen(true)
    window.addEventListener("open-chat", handleOpen as EventListener)
    return () => {
      window.removeEventListener("open-chat", handleOpen as EventListener)
    }
  }, [])

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              aria-label="Chat with AI Assistant"
              className={`fixed bottom-5 right-5 h-14 w-14 rounded-full p-0 transition-transform disabled:opacity-100
                ${open ? "shadow-lg" : "shadow-none"}
              `}
              style={{
                backgroundColor: "hsl(var(--primary))",
                color: "hsl(var(--primary-foreground))",
              }}
              onClick={() => setOpen(true)}
              onMouseDown={(e) => e.currentTarget.classList.add("scale-95")}
              onMouseUp={(e) => e.currentTarget.classList.remove("scale-95")}
              onMouseLeave={(e) => e.currentTarget.classList.remove("scale-95")}
            >
              <MessageSquare className="h-6 w-6" />
              <span className="sr-only">Chat with AI Assistant</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">Chat with AI Assistant</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="p-0 overflow-hidden bg-card text-card-foreground border shadow-2xl"
          style={{
            width: "min(92vw, 720px)",
            height: "min(80vh, 640px)",
            resize: "both",
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <div className="font-semibold">AI Assistant</div>
            <Button variant="ghost" size="icon" aria-label="Close" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="h-full overflow-auto">
            <AIChatbot userRole={userRole} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}


