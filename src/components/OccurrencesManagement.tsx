import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Plus, Search, Filter, Eye, Edit2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Occurrence {
  id: string;
  date: string;
  time: string;
  type: string;
  product: string;
  value: number;
  location: string;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  responsible: string;
  description: string;
}

const OccurrencesManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isNewOccurrenceOpen, setIsNewOccurrenceOpen] = useState(false);
  
  const [newOccurrence, setNewOccurrence] = useState({
    type: '',
    product: '',
    value: '',
    location: '',
    responsible: '',
    description: ''
  });

  const [occurrences] = useState<Occurrence[]>([
    {
      id: 'OCC-001',
      date: '2024-01-15',
      time: '14:30',
      type: 'Furto',
      product: 'Smartphone Samsung Galaxy',
      value: 1299.99,
      location: 'Loja Centro',
      status: 'investigating',
      responsible: 'João Silva',
      description: 'Produto encontrado em falta durante inventário. Suspeita de furto interno.'
    },
    {
      id: 'OCC-002',
      date: '2024-01-14',
      time: '16:45',
      type: 'Quebra',
      product: 'TV LED 55 polegadas',
      value: 2199.90,
      location: 'Loja Norte',
      status: 'resolved',
      responsible: 'Maria Santos',
      description: 'Produto danificado durante transporte interno.'
    },
    {
      id: 'OCC-003',
      date: '2024-01-13',
      time: '11:20',
      type: 'Vencimento',
      product: 'Lote produtos alimentícios',
      value: 450.00,
      location: 'Loja Sul',
      status: 'closed',
      responsible: 'Pedro Costa',
      description: 'Produtos vencidos não identificados a tempo.'
    },
    {
      id: 'OCC-004',
      date: '2024-01-12',
      time: '09:15',
      type: 'Roubo',
      product: 'Notebook Dell',
      value: 2899.99,
      location: 'Loja Centro',
      status: 'open',
      responsible: 'Ana Lima',
      description: 'Roubo registrado durante horário comercial. Câmeras sendo analisadas.'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'investigating': return 'outline';
      case 'resolved': return 'default';
      case 'closed': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'open': return 'Aberto';
      case 'investigating': return 'Investigando';
      case 'resolved': return 'Resolvido';
      case 'closed': return 'Fechado';
      default: return status;
    }
  };

  const filteredOccurrences = occurrences.filter(occurrence => {
    const matchesSearch = occurrence.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         occurrence.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         occurrence.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || occurrence.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleNewOccurrence = () => {
    if (!newOccurrence.type || !newOccurrence.product || !newOccurrence.value) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Ocorrência registrada",
      description: "Nova ocorrência foi registrada com sucesso."
    });

    setNewOccurrence({
      type: '',
      product: '',
      value: '',
      location: '',
      responsible: '',
      description: ''
    });
    setIsNewOccurrenceOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Gerenciamento de Ocorrências</h1>
        </div>
        
        <Dialog open={isNewOccurrenceOpen} onOpenChange={setIsNewOccurrenceOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Nova Ocorrência</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Nova Ocorrência</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Tipo de Perda *</Label>
                <Select onValueChange={(value) => setNewOccurrence({...newOccurrence, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="furto">Furto</SelectItem>
                    <SelectItem value="roubo">Roubo</SelectItem>
                    <SelectItem value="quebra">Quebra</SelectItem>
                    <SelectItem value="vencimento">Vencimento</SelectItem>
                    <SelectItem value="erro-operacional">Erro Operacional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="location">Filial *</Label>
                <Select onValueChange={(value) => setNewOccurrence({...newOccurrence, location: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a filial" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="loja-centro">Loja Centro</SelectItem>
                    <SelectItem value="loja-norte">Loja Norte</SelectItem>
                    <SelectItem value="loja-sul">Loja Sul</SelectItem>
                    <SelectItem value="loja-oeste">Loja Oeste</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="product">Produto/Descrição *</Label>
                <Input
                  id="product"
                  value={newOccurrence.product}
                  onChange={(e) => setNewOccurrence({...newOccurrence, product: e.target.value})}
                  placeholder="Descreva o produto afetado"
                />
              </div>

              <div>
                <Label htmlFor="value">Valor da Perda (R$) *</Label>
                <Input
                  id="value"
                  type="number"
                  value={newOccurrence.value}
                  onChange={(e) => setNewOccurrence({...newOccurrence, value: e.target.value})}
                  placeholder="0,00"
                />
              </div>

              <div>
                <Label htmlFor="responsible">Responsável</Label>
                <Input
                  id="responsible"
                  value={newOccurrence.responsible}
                  onChange={(e) => setNewOccurrence({...newOccurrence, responsible: e.target.value})}
                  placeholder="Nome do responsável"
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="description">Descrição Detalhada</Label>
                <Textarea
                  id="description"
                  value={newOccurrence.description}
                  onChange={(e) => setNewOccurrence({...newOccurrence, description: e.target.value})}
                  placeholder="Descreva os detalhes da ocorrência..."
                  rows={3}
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setIsNewOccurrenceOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleNewOccurrence}>
                Registrar Ocorrência
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {occurrences.filter(o => o.status === 'open').length}
                </p>
                <p className="text-sm text-muted-foreground">Ocorrências Abertas</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center">
                <Eye className="h-4 w-4 text-warning-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {occurrences.filter(o => o.status === 'investigating').length}
                </p>
                <p className="text-sm text-muted-foreground">Investigando</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-success rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-success-foreground">✓</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {occurrences.filter(o => o.status === 'resolved').length}
                </p>
                <p className="text-sm text-muted-foreground">Resolvidas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">{occurrences.length}</p>
                <p className="text-sm text-muted-foreground">Total de Ocorrências</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Lista de Ocorrências</CardTitle>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar ocorrências..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="open">Abertos</SelectItem>
                  <SelectItem value="investigating">Investigando</SelectItem>
                  <SelectItem value="resolved">Resolvidos</SelectItem>
                  <SelectItem value="closed">Fechados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredOccurrences.map((occurrence) => (
              <div key={occurrence.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="font-mono text-xs">
                      {occurrence.id}
                    </Badge>
                    <Badge variant={getStatusColor(occurrence.status)}>
                      {getStatusLabel(occurrence.status)}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {occurrence.date} às {occurrence.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Ver
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit2 className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Tipo</p>
                    <p className="font-medium text-foreground">{occurrence.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Produto</p>
                    <p className="font-medium text-foreground">{occurrence.product}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Valor</p>
                    <p className="font-semibold text-destructive">R$ {occurrence.value.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Local</p>
                    <p className="font-medium text-foreground">{occurrence.location}</p>
                  </div>
                </div>
                
                {occurrence.description && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-1">Descrição</p>
                    <p className="text-sm text-foreground">{occurrence.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OccurrencesManagement;