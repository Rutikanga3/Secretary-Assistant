"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, User, MessageSquare, CalendarDays, X, Send, Bot, Phone, Mail, Clock3 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

interface Appointment {
    id: string
    guestName: string
    guestEmail: string
    guestPhone: string
    date: string
    time: string
    duration: string
    purpose: string
    status: 'pending' | 'confirmed' | 'cancelled'
    createdAt: string
}

interface Message {
    id: string
    guestName: string
    guestEmail: string
    guestPhone: string
    subject: string
    message: string
    priority: 'low' | 'medium' | 'high'
    status: 'unread' | 'read' | 'replied'
    createdAt: string
}

interface DailyItinerary {
    date: string
    appointments: Appointment[]
    messages: Message[]
    summary: string
}

export function SecretaryAssistant() {
    const [isOpen, setIsOpen] = useState(false)
    const [activeTab, setActiveTab] = useState("appointments")
    const [appointments, setAppointments] = useState<Appointment[]>([])
    const [messages, setMessages] = useState<Message[]>([])
    const [dailyItinerary, setDailyItinerary] = useState<DailyItinerary | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [notification, setNotification] = useState<string | null>(null)

    // Form states for appointments
    const [appointmentForm, setAppointmentForm] = useState({
        guestName: "",
        guestEmail: "",
        guestPhone: "",
        date: "",
        time: "",
        duration: "30",
        purpose: ""
    })

    // Form states for messages
    const [messageForm, setMessageForm] = useState({
        guestName: "",
        guestEmail: "",
        guestPhone: "",
        subject: "",
        message: "",
        priority: "medium"
    })

    // Load data on component mount
    useEffect(() => {
        if (!isOpen) return

        const checkReminders = () => {
            const now = new Date()
            appointments.forEach((apt) => {
                if (apt.status !== 'confirmed') return
                const start = new Date(`${apt.date}T${apt.time}`)
                const msUntil = start.getTime() - now.getTime()
                const minutesUntil = Math.round(msUntil / 60000)
                if (minutesUntil === 15) {
                    toast(`Reminder: ${apt.guestName} in 15 minutes`, {
                        description: apt.purpose,
                    })
                }
                if (minutesUntil === 5) {
                    toast(`Starting soon: ${apt.guestName} in 5 minutes`, {
                        description: apt.purpose,
                    })
                }
            })
        }

        // initial and interval
        checkReminders()
        const id = setInterval(checkReminders, 60000)
        return () => clearInterval(id)
    }, [isOpen, appointments])

    const loadAppointments = async () => {
        try {
            const response = await fetch("/api/secretary/appointments")
            if (response.ok) {
                const data = await response.json()
                setAppointments(data.appointments)
            }
        } catch (error) {
            console.error("Error loading appointments:", error)
        }
    }

    const loadMessages = async () => {
        try {
            const response = await fetch("/api/secretary/messages")
            if (response.ok) {
                const data = await response.json()
                setMessages(data.messages)
            }
        } catch (error) {
            console.error("Error loading messages:", error)
        }
    }

    const generateDailyItinerary = async () => {
        try {
            const response = await fetch("/api/secretary/itinerary")
            if (response.ok) {
                const data = await response.json()
                setDailyItinerary(data.itinerary)
            }
        } catch (error) {
            console.error("Error generating itinerary:", error)
        }
    }

    const handleAppointmentSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/secretary/appointments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(appointmentForm),
            })

            if (response.ok) {
                setNotification("Appointment scheduled successfully!")
                setAppointmentForm({
                    guestName: "",
                    guestEmail: "",
                    guestPhone: "",
                    date: "",
                    time: "",
                    duration: "30",
                    purpose: ""
                })
                loadAppointments()
                generateDailyItinerary()
            } else {
                setNotification("Failed to schedule appointment. Please try again.")
            }
        } catch (error) {
            setNotification("Error scheduling appointment. Please try again.")
        } finally {
            setIsLoading(false)
            setTimeout(() => setNotification(null), 3000)
        }
    }

    const handleMessageSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch("/api/secretary/messages", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(messageForm),
            })

            if (response.ok) {
                setNotification("Message sent successfully!")
                setMessageForm({
                    guestName: "",
                    guestEmail: "",
                    guestPhone: "",
                    subject: "",
                    message: "",
                    priority: "medium"
                })
                loadMessages()
                generateDailyItinerary()
            } else {
                setNotification("Failed to send message. Please try again.")
            }
        } catch (error) {
            setNotification("Error sending message. Please try again.")
        } finally {
            setIsLoading(false)
            setTimeout(() => setNotification(null), 3000)
        }
    }

    const sendDailyItinerary = async () => {
        setIsLoading(true)
        try {
            const response = await fetch("/api/secretary/send-itinerary", {
                method: "POST",
            })

            if (response.ok) {
                setNotification("Daily itinerary sent to your email!")
            } else {
                setNotification("Failed to send itinerary. Please try again.")
            }
        } catch (error) {
            setNotification("Error sending itinerary. Please try again.")
        } finally {
            setIsLoading(false)
            setTimeout(() => setNotification(null), 3000)
        }
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const formatTime = (timeString: string) => {
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        })
    }

    return (
        <>
            {/* Floating Button */}
            <Button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 left-6 w-14 h-14 rounded-full shadow-lg z-40 transition-all duration-300 ${isOpen ? "scale-0" : "scale-100"
                    }`}
                size="icon"
                id="secretary-fab"
            >
                <Calendar className="w-6 h-6" />
            </Button>

            {/* Secretary Window */}
            {isOpen && (
                <div className="fixed bottom-6 left-6 w-[500px] max-w-[calc(100vw-2rem)] z-50">
                    <Card className="shadow-2xl border-2">
                        <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Bot className="w-5 h-5" />
                                    Secretary Assistant
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setIsOpen(false)}
                                    className="text-primary-foreground hover:bg-primary-foreground/20"
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </CardHeader>

                        <CardContent className="p-0">
                            {notification && (
                                <Alert className="m-4">
                                    <AlertDescription>{notification}</AlertDescription>
                                </Alert>
                            )}

                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                <TabsList className="grid w-full grid-cols-4">
                                    <TabsTrigger value="appointments">Appointments</TabsTrigger>
                                    <TabsTrigger value="messages">Messages</TabsTrigger>
                                    <TabsTrigger value="itinerary">Daily Itinerary</TabsTrigger>
                                    <TabsTrigger value="schedule">Schedule</TabsTrigger>
                                </TabsList>

                                <TabsContent value="appointments" className="p-4 space-y-4">
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">Schedule New Appointment</h3>
                                        <form onSubmit={handleAppointmentSubmit} className="space-y-3">
                                            <div className="grid grid-cols-2 gap-3">
                                                <Input
                                                    placeholder="Guest Name"
                                                    value={appointmentForm.guestName}
                                                    onChange={(e) => setAppointmentForm({ ...appointmentForm, guestName: e.target.value })}
                                                    required
                                                />
                                                <Input
                                                    placeholder="Email"
                                                    type="email"
                                                    value={appointmentForm.guestEmail}
                                                    onChange={(e) => setAppointmentForm({ ...appointmentForm, guestEmail: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <Input
                                                placeholder="Phone Number"
                                                value={appointmentForm.guestPhone}
                                                onChange={(e) => setAppointmentForm({ ...appointmentForm, guestPhone: e.target.value })}
                                                required
                                            />
                                            <div className="grid grid-cols-3 gap-3">
                                                <Input
                                                    type="date"
                                                    value={appointmentForm.date}
                                                    onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })}
                                                    required
                                                />
                                                <Input
                                                    type="time"
                                                    value={appointmentForm.time}
                                                    onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })}
                                                    required
                                                />
                                                <Select value={appointmentForm.duration} onValueChange={(value) => setAppointmentForm({ ...appointmentForm, duration: value })}>
                                                    <SelectTrigger>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="15">15 min</SelectItem>
                                                        <SelectItem value="30">30 min</SelectItem>
                                                        <SelectItem value="45">45 min</SelectItem>
                                                        <SelectItem value="60">1 hour</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <Textarea
                                                placeholder="Purpose of meeting"
                                                value={appointmentForm.purpose}
                                                onChange={(e) => setAppointmentForm({ ...appointmentForm, purpose: e.target.value })}
                                                required
                                            />
                                            <Button type="submit" disabled={isLoading} className="w-full">
                                                <Calendar className="w-4 h-4 mr-2" />
                                                Schedule Appointment
                                            </Button>
                                        </form>

                                        <div className="mt-6">
                                            <h4 className="font-semibold mb-3">Upcoming Appointments</h4>
                                            <div className="space-y-2 max-h-40 overflow-y-auto">
                                                {appointments.filter(apt => apt.status === 'confirmed').slice(0, 5).map((appointment) => (
                                                    <div key={appointment.id} className="p-3 border rounded-lg">
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <p className="font-medium">{appointment.guestName}</p>
                                                                <p className="text-sm text-muted-foreground">{appointment.purpose}</p>
                                                            </div>
                                                            <Badge variant="outline">
                                                                {formatDate(appointment.date)} at {formatTime(appointment.time)}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="messages" className="p-4 space-y-4">
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">Take a Message</h3>
                                        <form onSubmit={handleMessageSubmit} className="space-y-3">
                                            <div className="grid grid-cols-2 gap-3">
                                                <Input
                                                    placeholder="Guest Name"
                                                    value={messageForm.guestName}
                                                    onChange={(e) => setMessageForm({ ...messageForm, guestName: e.target.value })}
                                                    required
                                                />
                                                <Input
                                                    placeholder="Email"
                                                    type="email"
                                                    value={messageForm.guestEmail}
                                                    onChange={(e) => setMessageForm({ ...messageForm, guestEmail: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <Input
                                                placeholder="Phone Number"
                                                value={messageForm.guestPhone}
                                                onChange={(e) => setMessageForm({ ...messageForm, guestPhone: e.target.value })}
                                                required
                                            />
                                            <Input
                                                placeholder="Subject"
                                                value={messageForm.subject}
                                                onChange={(e) => setMessageForm({ ...messageForm, subject: e.target.value })}
                                                required
                                            />
                                            <Select value={messageForm.priority} onValueChange={(value) => setMessageForm({ ...messageForm, priority: value })}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="low">Low Priority</SelectItem>
                                                    <SelectItem value="medium">Medium Priority</SelectItem>
                                                    <SelectItem value="high">High Priority</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <Textarea
                                                placeholder="Message content"
                                                value={messageForm.message}
                                                onChange={(e) => setMessageForm({ ...messageForm, message: e.target.value })}
                                                required
                                            />
                                            <Button type="submit" disabled={isLoading} className="w-full">
                                                <MessageSquare className="w-4 h-4 mr-2" />
                                                Take Message
                                            </Button>
                                        </form>

                                        <div className="mt-6">
                                            <h4 className="font-semibold mb-3">Recent Messages</h4>
                                            <div className="space-y-2 max-h-40 overflow-y-auto">
                                                {messages.slice(0, 5).map((message) => (
                                                    <div key={message.id} className="p-3 border rounded-lg">
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <p className="font-medium">{message.guestName}</p>
                                                                <p className="text-sm text-muted-foreground">{message.subject}</p>
                                                            </div>
                                                            <Badge variant={message.priority === 'high' ? 'destructive' : message.priority === 'medium' ? 'default' : 'secondary'}>
                                                                {message.priority}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="itinerary" className="p-4 space-y-4">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-lg font-semibold">Daily Itinerary</h3>
                                            <Button onClick={sendDailyItinerary} disabled={isLoading} size="sm">
                                                <Mail className="w-4 h-4 mr-2" />
                                                Send to Email
                                            </Button>
                                        </div>

                                        {dailyItinerary ? (
                                            <div className="space-y-4">
                                                <div className="p-4 bg-muted rounded-lg">
                                                    <h4 className="font-semibold mb-2">Today's Summary</h4>
                                                    <p className="text-sm">{dailyItinerary.summary}</p>
                                                </div>

                                                <div>
                                                    <h4 className="font-semibold mb-2">Appointments ({dailyItinerary.appointments.length})</h4>
                                                    <div className="space-y-2">
                                                        {dailyItinerary.appointments.map((appointment) => (
                                                            <div key={appointment.id} className="p-3 border rounded-lg">
                                                                <div className="flex justify-between items-center">
                                                                    <div>
                                                                        <p className="font-medium">{appointment.guestName}</p>
                                                                        <p className="text-sm text-muted-foreground">{appointment.purpose}</p>
                                                                    </div>
                                                                    <div className="text-right">
                                                                        <p className="text-sm font-medium">{formatTime(appointment.time)}</p>
                                                                        <p className="text-xs text-muted-foreground">{appointment.duration} min</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div>
                                                    <h4 className="font-semibold mb-2">Messages ({dailyItinerary.messages.length})</h4>
                                                    <div className="space-y-2">
                                                        {dailyItinerary.messages.map((message) => (
                                                            <div key={message.id} className="p-3 border rounded-lg">
                                                                <div className="flex justify-between items-start">
                                                                    <div>
                                                                        <p className="font-medium">{message.guestName}</p>
                                                                        <p className="text-sm text-muted-foreground">{message.subject}</p>
                                                                    </div>
                                                                    <Badge variant={message.priority === 'high' ? 'destructive' : message.priority === 'medium' ? 'default' : 'secondary'}>
                                                                        {message.priority}
                                                                    </Badge>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-muted-foreground">No itinerary available for today.</p>
                                        )}
                                    </div>
                                </TabsContent>

                                <TabsContent value="schedule" className="p-4 space-y-4">
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">Quick Actions</h3>

                                        <div className="grid grid-cols-2 gap-3">
                                            <Button onClick={() => setActiveTab("appointments")} variant="outline" className="h-20">
                                                <Calendar className="w-6 h-6 mr-2" />
                                                Schedule Appointment
                                            </Button>
                                            <Button onClick={() => setActiveTab("messages")} variant="outline" className="h-20">
                                                <MessageSquare className="w-6 h-6 mr-2" />
                                                Take Message
                                            </Button>
                                            <Button onClick={sendDailyItinerary} variant="outline" className="h-20">
                                                <Mail className="w-6 h-6 mr-2" />
                                                Send Itinerary
                                            </Button>
                                            <Button onClick={() => setActiveTab("itinerary")} variant="outline" className="h-20">
                                                <CalendarDays className="w-6 h-6 mr-2" />
                                                View Today
                                            </Button>
                                        </div>

                                        <div className="mt-6">
                                            <h4 className="font-semibold mb-3">Today's Stats</h4>
                                            <div className="grid grid-cols-3 gap-3">
                                                <div className="text-center p-3 bg-muted rounded-lg">
                                                    <p className="text-2xl font-bold">{appointments.filter(apt => apt.status === 'confirmed').length}</p>
                                                    <p className="text-sm text-muted-foreground">Appointments</p>
                                                </div>
                                                <div className="text-center p-3 bg-muted rounded-lg">
                                                    <p className="text-2xl font-bold">{messages.filter(msg => msg.status === 'unread').length}</p>
                                                    <p className="text-sm text-muted-foreground">Unread Messages</p>
                                                </div>
                                                <div className="text-center p-3 bg-muted rounded-lg">
                                                    <p className="text-2xl font-bold">{messages.filter(msg => msg.priority === 'high').length}</p>
                                                    <p className="text-sm text-muted-foreground">High Priority</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                    <Toaster richColors position="bottom-left" />
                </div>
            )}
        </>
    )
}
