import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for appointments (in a real app, this would be a database)
let appointments: any[] = []

export async function GET() {
    try {
        // Return all appointments
        return NextResponse.json({ appointments })
    } catch (error) {
        console.error("Error fetching appointments:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { guestName, guestEmail, guestPhone, date, time, duration, purpose } = body

        // Validate required fields
        if (!guestName || !guestEmail || !guestPhone || !date || !time || !duration || !purpose) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            )
        }

        // Create new appointment
        const newAppointment = {
            id: Date.now().toString(),
            guestName,
            guestEmail,
            guestPhone,
            date,
            time,
            duration,
            purpose,
            status: 'confirmed', // Auto-confirm for demo
            createdAt: new Date().toISOString()
        }

        // Add to appointments array
        appointments.push(newAppointment)

        // Sort appointments by date and time
        appointments.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time}`)
            const dateB = new Date(`${b.date}T${b.time}`)
            return dateA.getTime() - dateB.getTime()
        })

        return NextResponse.json({
            message: "Appointment scheduled successfully",
            appointment: newAppointment
        })
    } catch (error) {
        console.error("Error creating appointment:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function PUT(request: NextRequest) {
    try {
        const body = await request.json()
        const { id, status } = body

        const appointmentIndex = appointments.findIndex(apt => apt.id === id)
        if (appointmentIndex === -1) {
            return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
        }

        appointments[appointmentIndex].status = status

        return NextResponse.json({
            message: "Appointment updated successfully",
            appointment: appointments[appointmentIndex]
        })
    } catch (error) {
        console.error("Error updating appointment:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: "Appointment ID is required" }, { status: 400 })
        }

        const appointmentIndex = appointments.findIndex(apt => apt.id === id)
        if (appointmentIndex === -1) {
            return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
        }

        appointments.splice(appointmentIndex, 1)

        return NextResponse.json({ message: "Appointment deleted successfully" })
    } catch (error) {
        console.error("Error deleting appointment:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
