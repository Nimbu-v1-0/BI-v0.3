import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import MetricCard from '@/components/MetricCard';
import CategoriesAnalysis from '@/components/CategoriesAnalysis';
import LocationsAnalysis from '@/components/LocationsAnalysis';
import PeriodsAnalysis from '@/components/PeriodsAnalysis';
import OccurrencesManagement from '@/components/OccurrencesManagement';
import ReportsSection from '@/components/ReportsSection';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DollarSign, 
  Package, 
  AlertTriangle, 
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar,
  MapPin
} from 'lucide-react';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  // Sample data for metrics
  const metricsData = [
    {
      title: 'Total de Perdas (Mês)',
      value: 'R$ 147.350,00',
      change: '+12.5%',
      changeType: 'negative' as const,
      icon: <DollarSign className="h-4 w-4" />,
      variant: 'loss' as const
    },
    {
      title: 'Itens Perdidos',
      value: '2.847',
      change: '+8.2%',
      changeType: 'negative' as const,
      icon: <Package className="h-4 w-4" />,
      variant: 'loss' as const
    },
    {
      title: 'Ocorrências Registradas',
      value: '156',
      change: '-3.1%',
      changeType: 'positive' as const,
      icon: <AlertTriangle className="h-4 w-4" />,
      variant: 'warning' as const
    },
    {
      title: '% de Perdas sobre Vendas',
      value: '2.8%',
      change: '+0.3%',
      changeType: 'negative' as const,
      icon: <TrendingDown className="h-4 w-4" />,
      variant: 'loss' as const
    }
  ];

  // Sample chart data
  const categoryData = [
    { name: 'Eletrônicos', value: 45000, percentage: 30.5 },
    { name: 'Roupas', value: 38200, percentage: 25.9 },
    { name: 'Alimentação', value: 28900, percentage: 19.6 },
    { name: 'Casa & Jardim', value: 20100, percentage: 13.6 },
    { name: 'Outros', value: 15150, percentage: 10.3 }
  ];

  const locationData = [
    { name: 'Loja Centro', value: 52000, percentage: 35.3 },
    { name: 'Loja Norte', value: 41200, percentage: 27.9 },
    { name: 'Loja Sul', value: 33800, percentage: 22.9 },
    { name: 'Loja Oeste', value: 20350, percentage: 13.8 }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsData.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center space-y-0">
            <PieChart className="h-5 w-5 text-primary mr-2" />
            <CardTitle>Perdas por Categoria</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-destructive' :
                      index === 1 ? 'bg-warning' :
                      index === 2 ? 'bg-primary' :
                      index === 3 ? 'bg-success' : 'bg-muted-foreground'
                    }`} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">R$ {item.value.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center space-y-0">
            <MapPin className="h-5 w-5 text-primary mr-2" />
            <CardTitle>Perdas por Filial</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {locationData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-destructive' :
                      index === 1 ? 'bg-warning' :
                      index === 2 ? 'bg-primary' : 'bg-success'
                    }`} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">R$ {item.value.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center space-y-0">
          <BarChart3 className="h-5 w-5 text-primary mr-2" />
          <CardTitle>Evolução das Perdas (Últimos 6 Meses)</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="h-64 flex items-end justify-between space-x-4">
            {[
              { month: 'Jul', value: 125000 },
              { month: 'Ago', value: 138000 },
              { month: 'Set', value: 142000 },
              { month: 'Out', value: 135000 },
              { month: 'Nov', value: 158000 },
              { month: 'Dez', value: 147350 }
            ].map((item, index) => {
              const height = (item.value / 180000) * 100;
              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-destructive rounded-t-sm transition-all hover:bg-destructive/80 cursor-pointer"
                    style={{ height: `${height}%` }}
                    title={`${item.month}: R$ ${item.value.toLocaleString()}`}
                  />
                  <span className="text-xs text-muted-foreground mt-2">{item.month}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'categories':
        return <CategoriesAnalysis />;
      case 'locations':
        return <LocationsAnalysis />;
      case 'periods':
        return <PeriodsAnalysis />;
      case 'occurrences':
        return <OccurrencesManagement />;
      case 'reports':
        return <ReportsSection />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="max-w-7xl mx-auto p-6">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;