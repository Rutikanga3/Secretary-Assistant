import { type NextRequest, NextResponse } from "next/server"

// In a real app, this would be database queries
// For demo purposes, we'll simulate the data here
let appointments: any[] = [
    {
        id: "1",
        guestName: "John Doe",
        guestEmail: "john@example.com",
        guestPhone: "+1234567890",
        date: new Date().toISOString().split('T')[0],
        time: "10:00",
        duration: "30",
        purpose: "Project discussion",
        status: 'confirmed',
        createdAt: new Date().toISOString()
    }
]

let messages: any[] = [
    {
        id: "1",
        guestName: "Jane Smith",
        guestEmail: "jane@example.com",
        guestPhone: "+0987654321",
        subject: "Collaboration opportunity",
        message: "I'd like to discuss a potential collaboration on a new project.",
        priority: 'high',
        status: 'unread',
        createdAt: new Date().toISOString()
    }
]

export async function GET() {
    try {
        const today = new Date().toISOString().split('T')[0]

        // Filter appointments for today
        const todaysAppointments = appointments.filter(apt => apt.date === today && apt.status === 'confirmed')

        // Filter messages from today
        const todaysMessages = messages.filter(msg => {
            const messageDate = new Date(msg.createdAt).toISOString().split('T')[0]
            return messageDate === today
        })

        // Generate summary
        const summary = generateSummary(todaysAppointments, todaysMessages)

        const itinerary = {
            date: today,
            appointments: todaysAppointments,
            messages: todaysMessages,
            summary
        }

        return NextResponse.json({ itinerary })
    } catch (error) {
        console.error("Error generating itinerary:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

function generateSummary(appointments: any[], messages: any[]): string {
    const appointmentCount = appointments.length
    const messageCount = messages.length
    const highPriorityMessages = messages.filter(msg => msg.priority === 'high').length

    let summary = `You have ${appointmentCount} appointment${appointmentCount !== 1 ? 's' : ''} scheduled for today`

    if (appointmentCount > 0) {
        const firstAppointment = appointments[0]
        const time = new Date(`2000-01-01T${firstAppointment.time}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        })
        summary += `, starting with ${firstAppointment.guestName} at ${time}`
    }

    summary += `. You have ${messageCount} message${messageCount !== 1 ? 's' : ''} to review`

    if (highPriorityMessages > 0) {
        summary += `, including ${highPriorityMessages} high priority message${highPriorityMessages !== 1 ? 's' : ''}`
    }

    summary += "."

    return summary
}

// Helper function to sync data from other routes (in a real app, this would be database queries)
export function syncData(appointmentData: any[], messageData: any[]) {
    appointments = appointmentData
    messages = messageData
}
