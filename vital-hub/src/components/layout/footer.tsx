import Link from "next/link"
import { Activity } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container py-12 md:py-16 lg:py-20">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                            <Activity className="h-6 w-6" />
                            <span>VitalHub</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Empowering healthcare with trust, precision, and care. The complete platform for modern medicine.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Product</h4>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">CareSync</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">DiagnosticAI</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">MediConnect</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">HealthPulse</Link>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Company</h4>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Careers</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Security</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Legal</h4>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary">HIPAA Compliance</Link>
                    </div>
                </div>

                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} VitalHub Inc. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
