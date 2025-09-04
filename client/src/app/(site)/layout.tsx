import Header from "@/components/Layout/header";
import Footer from "@/components/Layout/footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col justify-between min-h-screen">
            <Header />
            <main className="mt-20 flex-1">{children}</main>
            <Footer />
        </div>
    );
}
