import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export default MainLayout;
