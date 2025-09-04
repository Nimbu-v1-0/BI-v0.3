import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

const PeriodsAnalysis = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const monthlyData = [
    { period: 'Janeiro', losses: 125000, occurrences: 95, avgDaily: 4032 },
    { period: 'Fevereiro', losses: 138000, occurrences: 108, avgDaily: 4928 },
    { period: 'Março', losses: 142000, occurrences: 118, avgDaily: 4580 },
    { period: 'Abril', losses: 135000, occurrences: 102, avgDaily: 4500 },
    { period: 'Maio', losses: 158000, occurrences: 134, avgDaily: 5096 },
    { period: 'Junho', losses: 147350, occurrences: 125, avgDaily: 4911 }
  ];

  const weeklyData = [
    { period: 'Semana 1', losses: 35000, occurrences: 28, avgDaily: 5000 },
    { period: 'Semana 2', losses: 42500, occurrences: 35, avgDaily: 6071 },
    { period: 'Semana 3', losses: 38200, occurrences: 31, avgDaily: 5457 },
    { period: 'Semana 4', losses: 31650, occurrences: 26, avgDaily: 4521 }
  ];

  const dailyData = [
    { period: 'Segunda', losses: 22500, occurrences: 18, peak: '14:00-16:00' },
    { period: 'Terça', losses: 19800, occurrences: 15, peak: '15:00-17:00' },
    { period: 'Quarta', losses: 21200, occurrences: 17, peak: '13:00-15:00' },
    { period: 'Quinta', losses: 24100, occurrences: 20, peak: '16:00-18:00' },
    { period: 'Sexta', losses: 28900, occurrences: 25, peak: '17:00-19:00' },
    { period: 'Sábado', losses: 35600, occurrences: 32, peak: '10:00-12:00' },
    { period: 'Domingo', losses: 31250, occurrences: 28, peak: '14:00-16:00' }
  ];

  const getCurrentData = () => {
    switch (selectedPeriod) {
      case 'weekly': return weeklyData;
      case 'daily': return dailyData;
      default: return monthlyData;
    }
  };

  const currentData = getCurrentData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Calendar className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Análise por Período</h1>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant={selectedPeriod === 'monthly' ? 'default' : 'outline'}
            onClick={() => setSelectedPeriod('monthly')}
            size="sm"
          >
            Mensal
          </Button>
          <Button
            variant={selectedPeriod === 'weekly' ? 'default' : 'outline'}
            onClick={() => setSelectedPeriod('weekly')}
            size="sm"
          >
            Semanal
          </Button>
          <Button
            variant={selectedPeriod === 'daily' ? 'default' : 'outline'}
            onClick={() => setSelectedPeriod('daily')}
            size="sm"
          >
            Diário
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {currentData.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Períodos Analisados
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  R$ {Math.max(...currentData.map(d => d.losses)).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Maior Perda</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-8 w-8 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  R$ {Math.min(...currentData.map(d => d.losses)).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Menor Perda</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-warning-foreground">Ø</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  R$ {Math.round(currentData.reduce((sum, d) => sum + d.losses, 0) / currentData.length).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Média</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução das Perdas - Visão {selectedPeriod === 'monthly' ? 'Mensal' : selectedPeriod === 'weekly' ? 'Semanal' : 'Diária'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {currentData.map((item, index) => {
                const maxValue = Math.max(...currentData.map(d => d.losses));
                const height = (item.losses / maxValue) * 100;
                const isHighest = item.losses === maxValue;
                const isLowest = item.losses === Math.min(...currentData.map(d => d.losses));
                
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div 
                      className={`w-full rounded-t-sm transition-all hover:opacity-80 cursor-pointer ${
                        isHighest ? 'bg-destructive' : 
                        isLowest ? 'bg-success' : 'bg-primary'
                      }`}
                      style={{ height: `${height}%` }}
                      title={`${item.period}: R$ ${item.losses.toLocaleString()}`}
                    />
                    <span className="text-xs text-muted-foreground mt-2 transform -rotate-45 origin-top-left">
                      {item.period}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detalhes por Período</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {currentData.map((item, index) => (
                  <div key={index} className="p-3 bg-secondary rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">{item.period}</span>
                      <span className="text-sm font-bold text-destructive">
                        R$ {item.losses.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>Ocorrências: {item.occurrences}</div>
                      {selectedPeriod === 'daily' && item.peak && (
                        <div>Pico: {item.peak}</div>
                      )}
                      {selectedPeriod !== 'daily' && item.avgDaily && (
                        <div>Média diária: R$ {item.avgDaily.toLocaleString()}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-destructive/10 rounded-lg">
                  <p className="font-medium text-destructive mb-1">
                    Período Crítico
                  </p>
                  <p className="text-muted-foreground">
                    {currentData.find(d => d.losses === Math.max(...currentData.map(item => item.losses)))?.period}
                  </p>
                </div>
                
                <div className="p-3 bg-success/10 rounded-lg">
                  <p className="font-medium text-success mb-1">
                    Melhor Performance
                  </p>
                  <p className="text-muted-foreground">
                    {currentData.find(d => d.losses === Math.min(...currentData.map(item => item.losses)))?.period}
                  </p>
                </div>

                {selectedPeriod === 'daily' && (
                  <div className="p-3 bg-warning/10 rounded-lg">
                    <p className="font-medium text-warning mb-1">
                      Horário de Maior Risco
                    </p>
                    <p className="text-muted-foreground">
                      Entre 14:00 e 18:00
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PeriodsAnalysis;