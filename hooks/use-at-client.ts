"use client"

import { useState, useEffect } from "react"

// Define basic types for the AT client since there aren't official types available for the client-side library yet
interface ATClient {
    call: (to: string, options?: any) => void
    hangup: () => void
    on: (event: string, callback: (payload: any) => void) => void
}

export function useAtClient() {
    const [client, setClient] = useState<ATClient | null>(null)
    const [isReady, setIsReady] = useState(false)

    useEffect(() => {
        // Only run in browser
        if (typeof window === "undefined") return

        let mounted = true

        const initClient = async () => {
            try {
                // Step 1: Get token
                const response = await fetch("/api/capability-token", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                })

                if (!response.ok) throw new Error("Failed to get capability token")

                const data = await response.json()

                if (!mounted) return

                // Step 2: Import library
                // @ts-ignore - The library might not have types
                const module = await import("africastalking-client")
                const Africastalking = module.default || module

                // Step 3: Create client
                if (data.token && typeof Africastalking.Client === 'function') {
                    const atClient = new Africastalking.Client(data.token)
                    setClient(atClient)
                    setIsReady(true)
                } else {
                    console.error("Failed to initialize AT client: Invalid token or library")
                }

            } catch (error) {
                console.error("Failed to initialize Africa's Talking client:", error)
            }
        }

        initClient()

        return () => {
            mounted = false
        }
    }, [])

    return { client, isReady }
}
