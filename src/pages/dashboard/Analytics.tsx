import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            <Button className="bg-primary hover:bg-primary/90">All</Button>
            <Button variant="secondary">Last 6 Months</Button>
            <Button variant="secondary">Last 3 Months</Button>
            <Button variant="secondary">Current Month</Button>
            <Button variant="secondary">Current Week</Button>
            <Button variant="secondary">Today</Button>
          </div>
          
          {/* Revenue Chart */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="bg-card p-6 rounded-lg border">
                <div className="mb-6">
                  <div className="h-64 bg-gradient-to-r from-primary/20 to-primary/5 rounded-lg flex items-end justify-between px-4 pb-4">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground mb-1">Revenues in 2020</div>
                      <div className="text-lg font-bold">14.2K</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground mb-1">Revenues in 2021</div>
                      <div className="text-lg font-bold">17.5K</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground mb-1">Revenues in 2022</div>
                      <div className="text-lg font-bold">21.8K</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">28%</div>
                  <div className="text-xs text-muted-foreground">Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-muted-foreground">22%</div>
                  <div className="text-xs text-muted-foreground">Users</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">37%</div>
                  <div className="text-xs text-muted-foreground">Subscribes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-muted-foreground">13%</div>
                  <div className="text-xs text-muted-foreground">Products</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sales Charts */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-bold mb-4">Sales</h3>
              <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/5 rounded-lg"></div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <div className="h-32 flex items-center justify-center">
                <div className="flex space-x-2">
                  {[...Array(6)].map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-primary rounded"
                      style={{ 
                        height: `${Math.random() * 80 + 20}px`, 
                        width: '20px' 
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Analytics;