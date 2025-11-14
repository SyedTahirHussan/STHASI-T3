'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { mockAnalytics } from '@/lib/mock-drive-data';
import {
  formatFileSize,
  formatDate,
  getFileIcon,
  getFileTypeColor,
} from '@/lib/drive-utils';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  HardDrive,
  FileText,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function DriveAnalytics() {
  const { storageQuota, files } = useDrive();

  const analytics = mockAnalytics;

  // Colors for different file types
  const COLORS = {
    image: '#10b981',
    video: '#8b5cf6',
    document: '#3b82f6',
    pdf: '#ef4444',
    code: '#06b6d4',
    spreadsheet: '#10b981',
    presentation: '#f59e0b',
    audio: '#ec4899',
    archive: '#eab308',
  };

  // Prepare data for charts
  const storageGrowthData = analytics.storageGrowth.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    used: item.used / (1024 * 1024 * 1024), // Convert to GB
  }));

  const uploadTrendData = analytics.recentUploads.map(item => ({
    date: item.date,
    count: item.count,
    size: item.size / (1024 * 1024), // Convert to MB
  }));

  const fileTypeData = analytics.fileTypeDistribution.map(item => ({
    name: item.type.charAt(0).toUpperCase() + item.type.slice(1),
    value: item.count,
    size: item.size,
  }));

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FileText}
          label="Total Files"
          value={analytics.totalFiles.toString()}
          trend="+12%"
          trendUp
        />
        <StatCard
          icon={HardDrive}
          label="Storage Used"
          value={formatFileSize(storageQuota.used)}
          subtitle={`of ${formatFileSize(storageQuota.total)}`}
        />
        <StatCard
          icon={TrendingUp}
          label="Recent Uploads"
          value={analytics.recentUploads[0]?.count.toString() || '0'}
          subtitle="Today"
          trend="+8%"
          trendUp
        />
        <StatCard
          icon={Clock}
          label="Unused Files"
          value={analytics.unusedFiles.length.toString()}
          subtitle="30+ days old"
          trend="warning"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Storage Growth */}
        <div className="border rounded-lg p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Storage Growth
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={storageGrowthData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: number) => [`${value.toFixed(2)} GB`, 'Used']}
              />
              <Line
                type="monotone"
                dataKey="used"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* File Type Distribution */}
        <div className="border rounded-lg p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4">File Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={fileTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {fileTypeData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS] || '#94a3b8'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upload Trends */}
      <div className="border rounded-lg p-6 bg-card">
        <h3 className="text-lg font-semibold mb-4">Upload Activity (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={uploadTrendData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="date" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar dataKey="count" fill="hsl(var(--primary))" name="Files Uploaded" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Most Accessed Files */}
      <div className="border rounded-lg p-6 bg-card">
        <h3 className="text-lg font-semibold mb-4">Most Accessed Files</h3>
        <div className="space-y-3">
          {analytics.mostAccessedFiles.map(({ file, accessCount }, index) => {
            const Icon = getFileIcon(file.type);
            return (
              <div
                key={file.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <span className="text-lg font-bold text-muted-foreground w-6">
                  {index + 1}
                </span>
                <Icon className={cn('w-5 h-5', getFileTypeColor(file.type))} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(file.size)} • Modified {formatDate(file.modifiedAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{accessCount}</p>
                  <p className="text-xs text-muted-foreground">views</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Insights & Warnings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Unused Files */}
        {analytics.unusedFiles.length > 0 && (
          <div className="border rounded-lg p-6 bg-card">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Unused Files
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Files not accessed in the last 30 days
            </p>
            <div className="space-y-2">
              {analytics.unusedFiles.slice(0, 5).map(file => {
                const Icon = getFileIcon(file.type);
                return (
                  <div key={file.id} className="flex items-center gap-2 text-sm">
                    <Icon className={cn('w-4 h-4', getFileTypeColor(file.type))} />
                    <span className="truncate flex-1">{file.name}</span>
                    <span className="text-muted-foreground">{formatFileSize(file.size)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Storage Breakdown */}
        <div className="border rounded-lg p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4">Storage by Type</h3>
          <div className="space-y-3">
            {analytics.fileTypeDistribution.slice(0, 5).map(item => (
              <div key={item.type}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="capitalize">{item.type}</span>
                  <span className="text-muted-foreground">
                    {formatFileSize(item.size)} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor:
                        COLORS[item.type as keyof typeof COLORS] || '#94a3b8',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
}

function StatCard({ icon: Icon, label, value, subtitle, trend, trendUp }: StatCardProps) {
  return (
    <div className="border rounded-lg p-4 bg-card">
      <div className="flex items-start justify-between mb-2">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        {trend && trend !== 'warning' && (
          <span
            className={cn(
              'text-xs font-medium px-2 py-1 rounded-full',
              trendUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
            )}
          >
            {trend}
          </span>
        )}
        {trend === 'warning' && (
          <AlertTriangle className="w-4 h-4 text-yellow-500" />
        )}
      </div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
