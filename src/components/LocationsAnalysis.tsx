import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, TrendingUp, TrendingDown, Users } from 'lucide-react';

const LocationsAnalysis = () => {
  const locationData = [
    { 
      name: 'Loja Centro', 
      totalLoss: 52000, 
      percentage: 35.3, 
      occurrences: 125,
      trend: 'up',
      trendValue: '+15.2%',
      employees: 45,
      area: '850m²'
    },
    { 
      name: 'Loja Norte', 
      totalLoss: 41200, 
      percentage: 27.9, 
      occurrences: 98,
      trend: 'down',
      trendValue: '-3.1%',
      employees: 32,
      area: '720m²'
    },
    { 
      name: 'Loja Sul', 
      totalLoss: 33800, 
      percentage: 22.9, 
      occurrences: 87,
      trend: 'up',
      trendValue: '+8.7%',
      employees: 28,
      area: '650m²'
    },
    { 
      name: 'Loja Oeste', 
      totalLoss: 20350, 
      percentage: 13.8, 
      occurrences: 52,
      trend: 'down',
      trendValue: '-12.3%',
      employees: 25,
      area: '480m²'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <MapPin className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Análise por Localização</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">4</p>
                <p className="text-sm text-muted-foreground">Filiais Ativas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">130</p>
                <p className="text-sm text-muted-foreground">Funcionários Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-foreground">362</p>
                <p className="text-sm text-muted-foreground">Ocorrências Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-warning-foreground">m²</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2.700</p>
                <p className="text-sm text-muted-foreground">Área Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance por Filial</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {locationData.map((location, index) => (
                <div key={index} className="p-4 bg-secondary rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${
                        index === 0 ? 'bg-destructive' :
                        index === 1 ? 'bg-warning' :
                        index === 2 ? 'bg-primary' : 'bg-success'
                      }`} />
                      <h3 className="font-semibold text-foreground">{location.name}</h3>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-foreground">
                        R$ {location.totalLoss.toLocaleString()}
                      </span>
                      <div className={`flex items-center space-x-1 ${
                        location.trend === 'up' ? 'text-destructive' : 'text-success'
                      }`}>
                        {location.trend === 'up' ? 
                          <TrendingUp className="h-4 w-4" /> : 
                          <TrendingDown className="h-4 w-4" />
                        }
                        <span className="text-sm font-medium">{location.trendValue}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Ocorrências</p>
                      <p className="font-semibold text-foreground">{location.occurrences}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Funcionários</p>
                      <p className="font-semibold text-foreground">{location.employees}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Área</p>
                      <p className="font-semibold text-foreground">{location.area}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Perda por m²</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationData.map((location, index) => {
                  const areaValue = parseInt(location.area.replace('m²', ''));
                  const lossPerSqm = (location.totalLoss / areaValue).toFixed(0);
                  
                  return (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">{location.name}</span>
                      <span className="text-sm font-bold text-muted-foreground">
                        R$ {lossPerSqm}/m²
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ranking de Eficiência</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...locationData]
                  .sort((a, b) => a.totalLoss - b.totalLoss)
                  .map((location, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index === 0 ? 'bg-success text-success-foreground' :
                        index === 1 ? 'bg-warning text-warning-foreground' :
                        index === 2 ? 'bg-destructive text-destructive-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-sm font-medium text-foreground">{location.name}</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LocationsAnalysis;