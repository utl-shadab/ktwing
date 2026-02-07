import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-6">
            <h1 className="text-[150px] font-heading font-bold text-luxury-gold leading-none opacity-20 select-none">404</h1>
            <h2 className="text-3xl font-heading font-bold text-foreground -mt-10 mb-4">Lost in the Arena?</h2>
            <p className="text-foreground/60 max-w-md mb-8">
                The page you are looking for has been moved or does not exist.
                Let's get you back to the game.
            </p>
            <Link href="/">
                <Button variant="primary" size="lg">
                    Back to Home
                </Button>
            </Link>
        </div>
    );
}
