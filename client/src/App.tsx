import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import SimpleContactPage from "./pages/SimpleContactPage";
import AdminPage from "./pages/AdminPage";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        {location.pathname !== "/contact-form" && <Navbar />}
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/projects" component={ProjectsPage} />
            <Route path="/careers" component={CareersPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/contact-form">
              <div className="h-screen">
                <SimpleContactPage />
              </div>
            </Route>
            <Route path="/admin" component={AdminPage} />
            <Route>
              <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            </Route>
          </Switch>
        </main>
        {location.pathname !== "/contact-form" && <Footer />}
      </div>
      <Toaster />
    </>
  );
}

export default App;