import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  QrCode, 
  Lock, 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Users, 
  BarChart3,
  Shield,
  CheckCircle2,
  AlertCircle,
  Globe,
  Smartphone,
  Eye,
  Download
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [demoStep, setDemoStep] = useState('register') // register, validate, success
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    whatsapp: '',
    code: ''
  })
  const [gpsStatus, setGpsStatus] = useState('capturing') // capturing, captured, error
  const [accessCode] = useState('123456')
  
  // Dados simulados para o dashboard
  const mockAnalytics = {
    totalAccesses: 247,
    uniqueVisitors: 189,
    locationsTracked: 247,
    recentAccesses: [
      {
        id: 1,
        email: 'joao.silva@construtora.com',
        phone: '(11) 99999-1234',
        location: 'Av. Paulista, 1000 - São Paulo, SP',
        time: '2025-10-16 14:35',
        device: 'iPhone 13 - Safari'
      },
      {
        id: 2,
        email: 'maria.santos@obra.com',
        phone: '(21) 98888-5678',
        location: 'Rua das Flores, 500 - Rio de Janeiro, RJ',
        time: '2025-10-16 13:22',
        device: 'Samsung Galaxy - Chrome'
      },
      {
        id: 3,
        email: 'carlos.oliveira@engenharia.com',
        phone: '(31) 97777-9012',
        location: 'Av. Afonso Pena, 3000 - Belo Horizonte, MG',
        time: '2025-10-16 11:10',
        device: 'Xiaomi - Chrome'
      }
    ]
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    setTimeout(() => setGpsStatus('captured'), 1000)
    setTimeout(() => setDemoStep('validate'), 2000)
  }

  const handleValidateSubmit = (e) => {
    e.preventDefault()
    if (formData.code === accessCode) {
      setDemoStep('success')
    }
  }

  const resetDemo = () => {
    setDemoStep('register')
    setFormData({ email: '', phone: '', whatsapp: '', code: '' })
    setGpsStatus('capturing')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  QR Access Control
                </h1>
                <p className="text-xs text-muted-foreground">Sistema de Controle de Acesso</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6">
              <Button 
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
              >
                Início
              </Button>
              <Button 
                variant={activeTab === 'demo' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('demo')}
              >
                Demo
              </Button>
              <Button 
                variant={activeTab === 'analytics' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('analytics')}
              >
                Analytics
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Home Tab */}
        {activeTab === 'home' && (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center space-y-6 py-12">
              <Badge className="mb-4" variant="secondary">
                <Lock className="w-3 h-3 mr-1" />
                Sistema de Controle de Acesso
              </Badge>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Controle Quem Acessa
                <br />
                Seus QR Codes
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Sistema completo de rastreamento com cadastro obrigatório, validação por código 
                e captura de GPS. Saiba <strong>quem</strong>, <strong>quando</strong> e <strong>de onde</strong> acessou.
              </p>
              <div className="flex gap-4 justify-center pt-4">
                <Button size="lg" onClick={() => setActiveTab('demo')}>
                  Ver Demo Interativa
                </Button>
                <Button size="lg" variant="outline" onClick={() => setActiveTab('analytics')}>
                  Ver Analytics
                </Button>
              </div>
            </section>

            {/* Features Grid */}
            <section className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 hover:border-blue-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Lock className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle>Cadastro Obrigatório</CardTitle>
                  <CardDescription>
                    Email, telefone e WhatsApp são coletados antes de liberar o acesso
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-purple-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle>Código de Acesso</CardTitle>
                  <CardDescription>
                    Código de 6 dígitos enviado por email com validade de 15 minutos
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-green-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Rastreamento GPS</CardTitle>
                  <CardDescription>
                    Captura automática e obrigatória da localização GPS do visitante
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-orange-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-orange-600" />
                  </div>
                  <CardTitle>Dashboard Analytics</CardTitle>
                  <CardDescription>
                    Visualize todos os acessos em mapa interativo com estatísticas
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-red-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                  <CardTitle>Segurança Avançada</CardTitle>
                  <CardDescription>
                    Limite de tentativas, expiração de código e validação em tempo real
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-cyan-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                    <Download className="w-6 h-6 text-cyan-600" />
                  </div>
                  <CardTitle>Exportação CSV</CardTitle>
                  <CardDescription>
                    Exporte todos os dados de acesso para relatórios e auditorias
                  </CardDescription>
                </CardHeader>
              </Card>
            </section>

            {/* Stats Section */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold mb-2">247</div>
                  <div className="text-blue-100">Total de Acessos</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">189</div>
                  <div className="text-blue-100">Visitantes Únicos</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">100%</div>
                  <div className="text-blue-100">Rastreamento GPS</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Demo Tab */}
        {activeTab === 'demo' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold">Demo Interativa</h2>
              <p className="text-muted-foreground">
                Experimente o fluxo completo de controle de acesso
              </p>
            </div>

            {/* Demo Steps */}
            <div className="flex justify-center gap-4 mb-8">
              <div className={`flex items-center gap-2 ${demoStep === 'register' ? 'text-blue-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${demoStep === 'register' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="font-medium">Cadastro</span>
              </div>
              <div className="flex-1 h-0.5 bg-gray-200 self-center max-w-[100px]"></div>
              <div className={`flex items-center gap-2 ${demoStep === 'validate' ? 'text-blue-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${demoStep === 'validate' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="font-medium">Validação</span>
              </div>
              <div className="flex-1 h-0.5 bg-gray-200 self-center max-w-[100px]"></div>
              <div className={`flex items-center gap-2 ${demoStep === 'success' ? 'text-green-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${demoStep === 'success' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="font-medium">Sucesso</span>
              </div>
            </div>

            {/* Step 1: Register */}
            {demoStep === 'register' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Acesso Controlado
                  </CardTitle>
                  <CardDescription>
                    QR Code: <strong>Projeto Edifício Central</strong>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className={`p-4 rounded-lg ${gpsStatus === 'captured' ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                    <div className="flex items-center gap-2">
                      {gpsStatus === 'captured' ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          <span className="text-green-700 font-medium">✓ Localização GPS capturada</span>
                        </>
                      ) : (
                        <>
                          <MapPin className="w-5 h-5 text-yellow-600 animate-pulse" />
                          <span className="text-yellow-700 font-medium">📍 Capturando localização GPS...</span>
                        </>
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(00) 00000-0000"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="whatsapp">WhatsApp</Label>
                      <Input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        placeholder="(00) 00000-0000"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Solicitar Código de Acesso
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Validate */}
            {demoStep === 'validate' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Código Enviado
                  </CardTitle>
                  <CardDescription>
                    Verifique seu email: <strong>{formData.email}</strong>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-700">
                      <Clock className="w-5 h-5" />
                      <span className="font-medium">⏱️ Código válido por 15 minutos</span>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-2">💡 Dica para a demo:</p>
                    <p className="text-2xl font-mono font-bold text-gray-700">{accessCode}</p>
                  </div>

                  <form onSubmit={handleValidateSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="code">Código de Acesso *</Label>
                      <Input
                        id="code"
                        name="code"
                        type="text"
                        placeholder="000000"
                        maxLength={6}
                        className="text-center text-2xl font-mono tracking-widest"
                        value={formData.code}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Validar Código
                    </Button>

                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full"
                      onClick={() => alert('Código reenviado! (demo)')}
                    >
                      Reenviar Código
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Success */}
            {demoStep === 'success' && (
              <Card className="border-2 border-green-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-6 h-6" />
                    Acesso Liberado!
                  </CardTitle>
                  <CardDescription>
                    QR Code: <strong>Projeto Edifício Central</strong>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                    <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-green-700 mb-2">
                      ✅ Código Validado com Sucesso!
                    </h3>
                    <p className="text-green-600">
                      Seu acesso foi registrado e o conteúdo foi liberado.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                    <h4 className="font-semibold mb-3">📊 Dados Registrados:</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:</span>
                        <span className="font-medium">{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Telefone:</span>
                        <span className="font-medium">{formData.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Localização:</span>
                        <span className="font-medium">-23.550520, -46.633308</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Endereço:</span>
                        <span className="font-medium">Av. Paulista, 1000 - SP</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Data/Hora:</span>
                        <span className="font-medium">16/10/2025 14:35</span>
                      </div>
                    </div>
                  </div>

                  <Button onClick={resetDemo} variant="outline" className="w-full">
                    Reiniciar Demo
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold">Dashboard de Analytics</h2>
              <p className="text-muted-foreground">
                Visualize todos os acessos registrados com detalhes completos
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total de Acessos</CardTitle>
                  <Users className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{mockAnalytics.totalAccesses}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    +12% em relação ao mês anterior
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Visitantes Únicos</CardTitle>
                  <Mail className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{mockAnalytics.uniqueVisitors}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Por email único
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Localizações Rastreadas</CardTitle>
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{mockAnalytics.locationsTracked}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    100% com GPS ativo
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>🗺️ Mapa de Acessos</CardTitle>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Mapa Completo
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center space-y-2">
                    <Globe className="w-12 h-12 text-gray-400 mx-auto" />
                    <p className="text-muted-foreground">
                      Mapa interativo com marcadores de todos os acessos
                    </p>
                    <p className="text-sm text-muted-foreground">
                      (Integração com Google Maps API)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Access Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>📋 Histórico de Acessos</CardTitle>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.recentAccesses.map((access) => (
                    <div key={access.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{access.email}</p>
                            <p className="text-sm text-muted-foreground">{access.phone}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">{access.time}</Badge>
                      </div>
                      <div className="ml-13 space-y-1 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{access.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Smartphone className="w-4 h-4" />
                          <span>{access.device}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              © 2025 QR Access Control - Sistema de Controle de Acesso via QR Code
            </p>
            <p className="text-xs text-muted-foreground">
              Desenvolvido para QR Builder Pro
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

