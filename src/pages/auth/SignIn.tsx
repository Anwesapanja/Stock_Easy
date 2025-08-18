import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroIllustration from "@/assets/hero-illustration.png";

const SignIn = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-16 px-6 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-foreground">StockEasy</h1>
              <p className="text-muted-foreground">
                Now it is very easy to maintain stock.<br />
                Save your time and enjoy the day.
              </p>
              
              <div className="bg-background p-6 rounded-lg shadow-sm max-w-md">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Id</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Enter your password" />
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    SIGN IN
                  </Button>
                  
                  <div className="text-center space-x-4 text-sm">
                    <Link to="/auth/forgot-password" className="text-muted-foreground hover:text-primary">
                      Forget Password?
                    </Link>
                    <span className="text-muted-foreground">|</span>
                    <Link to="/auth/register" className="text-muted-foreground hover:text-primary">
                      Create new account
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={heroIllustration} 
                alt="Medical professionals illustration" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default SignIn;