import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Download, FileText, BarChart3, Calendar, MapPin, Package } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ReportsSection = () => {
  const { toast } = useToast();
  const [selectedReport, setSelectedReport] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const reportTypes = [
    { 
      id: 'losses-summary', 
      name: 'Relatório Geral de Perdas', 
      description: 'Resumo completo das perdas por período',
      icon: BarChart3
    },
    { 
      id: 'categories-analysis', 
      name: 'Análise por Categoria', 
      description: 'Perdas detalhadas por categoria de produto',
      icon: Package
    },
    { 
      id: 'locations-analysis', 
      name: 'Análise por Filial', 
      description: 'Performance e perdas por localização',
      icon: MapPin
    },
    { 
      id: 'periods-analysis', 
      name: 'Análise Temporal', 
      description: 'Evolução das perdas ao longo do tempo',
      icon: Calendar
    },
    { 
      id: 'occurrences-report', 
      name: 'Relatório de Ocorrências', 
      description: 'Lista detalhada de todas as ocorrências',
      icon: FileText
    }
  ];

  const periods = [
    { id: 'current-month', name: 'Mês Atual' },
    { id: 'last-month', name: 'Mês Anterior' },
    { id: 'last-3-months', name: 'Últimos 3 Meses' },
    { id: 'last-6-months', name: 'Últimos 6 Meses' },
    { id: 'current-year', name: 'Ano Atual' },
    { id: 'custom', name: 'Período Personalizado' }
  ];

  const locations = [
    { id: 'all', name: 'Todas as Filiais' },
    { id: 'loja-centro', name: 'Loja Centro' },
    { id: 'loja-norte', name: 'Loja Norte' },
    { id: 'loja-sul', name: 'Loja Sul' },
    { id: 'loja-oeste', name: 'Loja Oeste' }
  ];

  const handleGeneratePDF = () => {
    if (!selectedReport || !selectedPeriod) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, selecione o tipo de relatório e o período.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Relatório gerado",
      description: "O relatório PDF está sendo gerado e será baixado em instantes."
    });

    // Simular download
    setTimeout(() => {
      const reportName = reportTypes.find(r => r.id === selectedReport)?.name || 'Relatório';
      toast({
        title: "Download iniciado",
        description: `${reportName}.pdf foi baixado com sucesso.`
      });
    }, 2000);
  };

  const handleExportExcel = () => {
    if (!selectedReport) {
      toast({
        title: "Selecione um relatório",
        description: "Por favor, selecione o tipo de relatório para exportar.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Exportação iniciada",
      description: "Os dados estão sendo exportados para Excel."
    });

    setTimeout(() => {
      const reportName = reportTypes.find(r => r.id === selectedReport)?.name || 'Dados';
      toast({
        title: "Exportação concluída",
        description: `${reportName}.xlsx foi baixado com sucesso.`
      });
    }, 1500);
  };

  const quickReports = [
    {
      title: 'Dashboard Executivo',
      description: 'Visão geral das métricas principais',
      period: 'Mês atual',
      size: '2 páginas'
    },
    {
      title: 'Top 10 Perdas',
      description: 'Maiores perdas do período',
      period: 'Últimos 30 dias',
      size: '1 página'
    },
    {
      title: 'Comparativo Mensal',
      description: 'Comparação mês atual vs anterior',
      period: 'Últimos 2 meses',
      size: '3 páginas'
    },
    {
      title: 'Ranking de Filiais',
      description: 'Performance de todas as filiais',
      period: 'Trimestre atual',
      size: '2 páginas'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Download className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">Relatórios e Exportação</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Gerar Relatório Personalizado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-3 block">Tipo de Relatório</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {reportTypes.map((report) => {
                  const Icon = report.icon;
                  return (
                    <div
                      key={report.id}
                      className={`p-4 border border-border rounded-lg cursor-pointer transition-all hover:bg-secondary/50 ${
                        selectedReport === report.id ? 'bg-primary/10 border-primary' : ''
                      }`}
                      onClick={() => setSelectedReport(report.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <Icon className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold text-foreground text-sm">{report.name}</h3>
                          <p className="text-xs text-muted-foreground">{report.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="period">Período *</Label>
                <Select onValueChange={setSelectedPeriod}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o período" />
                  </SelectTrigger>
                  <SelectContent>
                    {periods.map((period) => (
                      <SelectItem key={period.id} value={period.id}>
                        {period.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location">Filial</Label>
                <Select onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas as filiais" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location.id} value={location.id}>
                        {location.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleGeneratePDF} className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Gerar PDF</span>
              </Button>
              <Button variant="outline" onClick={handleExportExcel} className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Exportar Excel</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Relatórios Rápidos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickReports.map((report, index) => (
                  <div key={index} className="p-3 bg-secondary rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground text-sm">{report.title}</h4>
                      <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{report.description}</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{report.period}</span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Estatísticas de Exportação</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Relatórios este mês:</span>
                  <span className="font-semibold text-foreground">23</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Mais exportado:</span>
                  <span className="font-semibold text-foreground">Dashboard Executivo</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Último relatório:</span>
                  <span className="font-semibold text-foreground">Hoje, 14:30</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Formato preferido:</span>
                  <span className="font-semibold text-foreground">PDF (78%)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Agendamento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Configure relatórios automáticos para receber por email
              </p>
              <Button variant="outline" className="w-full text-sm">
                Configurar Agendamento
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportsSection;