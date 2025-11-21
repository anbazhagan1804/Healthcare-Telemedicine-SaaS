import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Users } from "lucide-react"

export default function TelehealthPage() {
    return (
        <div className="flex flex-col h-[calc(100vh-10rem)] gap-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Telehealth Session</h2>
                    <p className="text-muted-foreground">Connected with Jackson Lee</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-red-500 text-white animate-pulse">
                        Recording
                    </span>
                    <span className="text-sm font-medium">00:12:45</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
                {/* Main Video Area */}
                <div className="lg:col-span-2 relative bg-black rounded-lg overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white/50 flex flex-col items-center gap-4">
                            <div className="h-24 w-24 rounded-full bg-white/10 flex items-center justify-center">
                                <Users className="h-12 w-12" />
                            </div>
                            <p>Patient Video Feed</p>
                        </div>
                    </div>

                    {/* Self View */}
                    <div className="absolute bottom-4 right-4 w-48 h-36 bg-zinc-800 rounded-lg border border-zinc-700 shadow-lg overflow-hidden">
                        <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs">
                            Your Video
                        </div>
                    </div>

                    {/* Controls Overlay */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur px-6 py-3 rounded-full">
                        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
                            <Mic className="h-5 w-5" />
                        </Button>
                        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
                            <Video className="h-5 w-5" />
                        </Button>
                        <Button variant="destructive" size="icon" className="rounded-full h-12 w-12">
                            <PhoneOff className="h-5 w-5" />
                        </Button>
                        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
                            <MessageSquare className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Sidebar / Notes */}
                <Card className="flex flex-col h-full">
                    <CardContent className="p-0 flex flex-col h-full">
                        <div className="p-4 border-b">
                            <h3 className="font-semibold">Session Notes</h3>
                        </div>
                        <div className="flex-1 p-4 bg-muted/20">
                            <textarea
                                className="w-full h-full bg-transparent resize-none focus:outline-none text-sm"
                                placeholder="Type your notes here..."
                            />
                        </div>
                        <div className="p-4 border-t bg-muted/40">
                            <h3 className="font-semibold mb-2 text-sm">Vitals (Live)</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Heart Rate</p>
                                    <p className="font-medium">78 bpm</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">BP</p>
                                    <p className="font-medium">120/80</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">SpO2</p>
                                    <p className="font-medium">98%</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Temp</p>
                                    <p className="font-medium">98.6°F</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
