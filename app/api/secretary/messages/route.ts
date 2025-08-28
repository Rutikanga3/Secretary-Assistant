import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for messages (in a real app, this would be a database)
let messages: any[] = []

export async function GET() {
    try {
        // Return all messages
        return NextResponse.json({ messages })
    } catch (error) {
        console.error("Error fetching messages:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { guestName, guestEmail, guestPhone, subject, message, priority } = body

        // Validate required fields
        if (!guestName || !guestEmail || !guestPhone || !subject || !message || !priority) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            )
        }

        // Create new message
        const newMessage = {
            id: Date.now().toString(),
            guestName,
            guestEmail,
            guestPhone,
            subject,
            message,
            priority,
            status: 'unread',
            createdAt: new Date().toISOString()
        }

        // Add to messages array
        messages.push(newMessage)

        // Sort messages by creation date (newest first)
        messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

        return NextResponse.json({
            message: "Message recorded successfully",
            messageData: newMessage
        })
    } catch (error) {
        console.error("Error creating message:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function PUT(request: NextRequest) {
    try {
        const body = await request.json()
        const { id, status } = body

        const messageIndex = messages.findIndex(msg => msg.id === id)
        if (messageIndex === -1) {
            return NextResponse.json({ error: "Message not found" }, { status: 404 })
        }

        messages[messageIndex].status = status

        return NextResponse.json({
            message: "Message updated successfully",
            messageData: messages[messageIndex]
        })
    } catch (error) {
        console.error("Error updating message:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: "Message ID is required" }, { status: 400 })
        }

        const messageIndex = messages.findIndex(msg => msg.id === id)
        if (messageIndex === -1) {
            return NextResponse.json({ error: "Message not found" }, { status: 404 })
        }

        messages.splice(messageIndex, 1)

        return NextResponse.json({ message: "Message deleted successfully" })
    } catch (error) {
        console.error("Error deleting message:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
