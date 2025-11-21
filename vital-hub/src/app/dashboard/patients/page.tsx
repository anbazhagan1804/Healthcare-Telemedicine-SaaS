import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, MoreHorizontal } from "lucide-react"

// Mock data
const patients = [
    { id: "P001", name: "Olivia Martin", status: "Stable", lastVisit: "2023-10-23", diagnosis: "Hypertension" },
    { id: "P002", name: "Jackson Lee", status: "Critical", lastVisit: "2023-10-22", diagnosis: "Arrhythmia" },
    { id: "P003", name: "Isabella Nguyen", status: "Recovering", lastVisit: "2023-10-21", diagnosis: "Post-op Care" },
    { id: "P004", name: "William Kim", status: "Stable", lastVisit: "2023-10-20", diagnosis: "Routine Checkup" },
    { id: "P005", name: "Sofia Davis", status: "Stable", lastVisit: "2023-10-19", diagnosis: "Diabetes Type 2" },
]

export default function PatientsPage() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Patients</h2>
                <Button>Add Patient</Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Patient List</CardTitle>
                    <CardDescription>
                        Manage your patients and view their status.
                    </CardDescription>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search patients..."
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Diagnosis</TableHead>
                                <TableHead>Last Visit</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {patients.map((patient) => (
                                <TableRow key={patient.id}>
                                    <TableCell className="font-medium">{patient.name}</TableCell>
                                    <TableCell>
                                        <Badge variant={patient.status === "Critical" ? "destructive" : "secondary"}>
                                            {patient.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{patient.diagnosis}</TableCell>
                                    <TableCell>{patient.lastVisit}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Actions</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
