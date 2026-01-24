import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4">
            <div className="text-center space-y-6 max-w-md">
                <h1 className="text-9xl font-extrabold tracking-tighter text-primary/10">404</h1>
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight">Halaman Tidak Ditemukan</h2>
                    <p className="text-muted-foreground">
                        Maaf, halaman yang Anda cari tidak dapat ditemukan. Mungkin telah dipindahkan atau dihapus.
                    </p>
                </div>

                <div className="pt-4">
                    <Link href="/">
                        <Button size="lg" className="font-semibold rounded-full px-8">
                            Kembali ke Beranda
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
