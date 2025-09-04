import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, TrendingUp, TrendingDown } from 'lucide-react';

const CategoriesAnalysis = () => {
  const categoryData = [
    { 
      name: 'Eletrônicos', 
      totalLoss: 45000, 
      percentage: 30.5, 
      occurrences: 45,
      trend: 'up',
      trendValue: '+8.2%',
      avgTicket: 1000
    },
    { 
      name: 'Roupas', 
      totalLoss: 38200, 
      percentage: 25.9, 
      occurrences: 92,
      trend: 'down',
      trendValue: '-2.1%',
      avgTicket: 415
    },
    { 
      name: 'Alimentação', 
      totalLoss: 28900, 
      percentage: 19.6, 
      occurrences: 156,
      trend: 'up',
      trendValue: '+12.5%',
      avgTicket: 185
    },
    { 
      name: 'Casa & Jardim', 
      totalLoss: 20100, 
      percentage: 13.6, 
      occurrences: 38,
      trend: 'down',
      trendValue: '-5.8%',
      avgTicket: 529
    },
    { 
      name: 'Outros', 
      totalLoss: 15150, 
      percentage: 10.3, 
      occurrences: 67,
      trend: 'up',
      trendValue: '+3.2%',
      avgTicket: 226
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Package className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Análise por Categoria de Produto</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Perdas por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-4 h-4 rounded-full ${
                      index === 0 ? 'bg-destructive' :
                      index === 1 ? 'bg-warning' :
                      index === 2 ? 'bg-primary' :
                      index === 3 ? 'bg-success' : 'bg-muted-foreground'
                    }`} />
                    <div>
                      <h3 className="font-semibold text-foreground">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.occurrences} ocorrências</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-foreground">
                        R$ {category.totalLoss.toLocaleString()}
                      </span>
                      <div className={`flex items-center space-x-1 ${
                        category.trend === 'up' ? 'text-destructive' : 'text-success'
                      }`}>
                        {category.trend === 'up' ? 
                          <TrendingUp className="h-4 w-4" /> : 
                          <TrendingDown className="h-4 w-4" />
                        }
                        <span className="text-sm font-medium">{category.trendValue}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{category.percentage}% do total</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ticket Médio por Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryData.map((category, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">{category.name}</span>
                    <span className="text-sm font-bold text-muted-foreground">
                      R$ {category.avgTicket.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resumo Geral</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total de Categorias:</span>
                  <span className="font-semibold text-foreground">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Categoria Crítica:</span>
                  <span className="font-semibold text-destructive">Eletrônicos</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total de Ocorrências:</span>
                  <span className="font-semibold text-foreground">398</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CategoriesAnalysis;