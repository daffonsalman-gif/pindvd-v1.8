
'use client';

import {
  AlertCircle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Share2,
  Wand2,
  Bell
} from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PhonePreview } from '@/components/dashboard/phone-preview';

const chartData = [
  { date: '15 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '16 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '17 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '18 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '19 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '20 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
  { date: '21 Sep', views: 0, clicks: 0, salesAmount: 0, salesValue: 0 },
];

export default function StatisticsPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Statistics</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>

        <Card>
          <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-2">
            <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2 w-full">
              <p className="text-muted-foreground text-sm font-medium pl-2">
                My PINDVD:
              </p>
              <Input
                defaultValue="https://pindvd.com/daffonm"
                className="bg-transparent border-none focus-visible:ring-0 text-sm"
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                <Share2 className="mr-2 h-4 w-4" />
                Share
                </Button>
                <Button size="sm" className="flex-1 sm:flex-none">
                <Wand2 className="mr-2 h-4 w-4" />
                Customize URL
                </Button>
            </div>
          </CardContent>
        </Card>

        <Alert className="bg-green-50 border-green-200 text-green-800 [&>svg]:text-green-600">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            To see individual statistics for each product you're selling, go to{' '}
            <a href="#" className="font-semibold underline">
              My Pin
            </a>
            , click the three-dot icon, and select the Analytics option.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle>Total Views & Clicks</CardTitle>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Choose Date
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-8 mb-4">
              <div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-yellow-400 mr-2"></span>
                  Views
                </div>
                <p className="text-3xl font-bold">0</p>
              </div>
              <div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-teal-400 mr-2"></span>
                  Clicks
                </div>
                <p className="text-3xl font-bold">0</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-views)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-views)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-clicks)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-clicks)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis
                  hide={true}
                  domain={[0, 'dataMax + 1']}
                />
                <Tooltip
                    contentStyle={{
                        background: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                    }}
                 />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="var(--color-views)"
                  fill="url(#colorViews)"
                  style={{ '--color-views': 'hsl(48, 96%, 59%)' } as React.CSSProperties}
                />
                <Area
                  type="monotone"
                  dataKey="clicks"
                  stroke="var(--color-clicks)"
                  fill="url(#colorClicks)"
                  style={{ '--color-clicks': 'hsl(173, 58%, 39%)' } as React.CSSProperties}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle>Total Sales</CardTitle>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Choose Date
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div>
              <div className="flex items-center text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-yellow-400 mr-2"></span>
                Sales Amount
              </div>
              <p className="text-3xl font-bold">0</p>
              <ResponsiveContainer width="100%" height={150} className="mt-4">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorSalesAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--color-sales-amount)" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="var(--color-sales-amount)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis hide={true} domain={[0, 'dataMax + 1']} />
                    <Tooltip
                        contentStyle={{
                            background: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                        }}
                    />
                    <Area type="monotone" dataKey="salesAmount" stroke="var(--color-sales-amount)" fill="url(#colorSalesAmount)" style={{'--color-sales-amount': 'hsl(48, 96%, 59%)'} as React.CSSProperties} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="border-t pt-8">
              <div className="flex items-center text-sm text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-teal-400 mr-2"></span>
                Sales Value (IDR)
              </div>
              <p className="text-3xl font-bold">0</p>
              <ResponsiveContainer width="100%" height={150} className="mt-4">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorSalesValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--color-sales-value)" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="var(--color-sales-value)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis hide={true} domain={[0, 'dataMax + 1']} />
                    <Tooltip 
                        contentStyle={{
                            background: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                        }}
                    />
                    <Area type="monotone" dataKey="salesValue" stroke="var(--color-sales-value)" fill="url(#colorSalesValue)" style={{'--color-sales-value': 'hsl(173, 58%, 39%)'} as React.CSSProperties} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle>Page Views</CardTitle>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Choose Date
              </Button>
            </div>
          </CardHeader>
          <CardContent className="h-24 flex items-center justify-center">
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle>Social Icon Clicks</CardTitle>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Choose Date
              </Button>
            </div>
          </CardHeader>
          <CardContent className="h-24 flex items-center justify-center">
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="hidden lg:block">
        <PhonePreview />
      </div>
    </div>
  );
}
