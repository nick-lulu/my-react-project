import { useState } from 'react';

// 导入本地组件
import { BatchActionDialog } from './batch-dialog';
import { DataTable } from './data-table';
import { FilterSection } from './filter-section';
import { StatisticCards } from './statistic-cards';
import { calculateStatistics } from './statistics';
import type { ImageImportItem } from './types';
import { demoData } from './types';
import { FileUploadZone } from './upload-zone';
import { WorkflowDiagram } from './workflow-diagram';

// 导入UI组件
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Tabs,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';

// 主组件：本地图片导入页面
function LocalImagesImport() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [storeFilter, setStoreFilter] = useState('all');
    const [activeTab, setActiveTab] = useState('all');
    const [isBatchDialogOpen, setIsBatchDialogOpen] = useState(false);

    // 根据选项卡状态过滤数据
    const filterByTab = (data: ImageImportItem[]) => {
        switch (activeTab) {
            case 'uploading':
                return data.filter(item => item.status === 'uploading' || item.status === 'pending');
            case 'success':
                return data.filter(item => item.status === 'success');
            case 'failed':
                return data.filter(item => item.status === 'failed');
            default:
                return data;
        }
    };

    // 过滤逻辑
    const filteredData = demoData.filter(item => {
        const matchesSearch = item.fileName.toLowerCase().includes(searchTerm.toLowerCase())
            || item.category.toLowerCase().includes(searchTerm.toLowerCase())
            || item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
        const matchesStore = storeFilter === 'all' || item.store.includes(storeFilter);

        return matchesSearch && matchesStatus && matchesStore;
    });

    // 应用选项卡过滤
    const displayData = filterByTab(filteredData);

    // 获取统计数据
    const stats = calculateStatistics(filteredData);

    // 获取所有可用的店铺
    const stores = ['all', ...Array.from(new Set(demoData.map(item => item.store)))];

    return (
        <div className="container mx-auto py-8">
            <h1 className="mb-6 text-3xl font-bold">本地图片导入</h1>

            {/* 工作流程图 */}
            <Card className="mb-8">
                <div className="p-4">
                    <h2 className="mb-2 text-xl font-semibold">工作流程</h2>
                    <p className="mb-4 text-sm text-gray-600">
                        图片导入是处理流程的第一步，上传的图片将进入审核阶段
                    </p>
                    <WorkflowDiagram />
                </div>
            </Card>

            {/* 文件上传区域 */}
            <FileUploadZone />

            {/* 统计卡片 */}
            <StatisticCards
                totalFiles={stats.totalFiles}
                uploadedFiles={stats.uploadedFiles}
                failedFiles={stats.failedFiles}
                pendingFiles={stats.pendingFiles}
                totalSize={stats.totalSize}
            />

            {/* 标签页过滤 */}
            <Tabs defaultValue="all" className="mb-6" value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                    <TabsTrigger value="all">全部文件</TabsTrigger>
                    <TabsTrigger value="uploading">正在上传</TabsTrigger>
                    <TabsTrigger value="success">上传成功</TabsTrigger>
                    <TabsTrigger value="failed">上传失败</TabsTrigger>
                </TabsList>
            </Tabs>

            {/* 过滤器区域 */}
            <FilterSection
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                storeFilter={storeFilter}
                setStoreFilter={setStoreFilter}
                stores={stores}
            />

            {/* 数据表格 */}
            <DataTable displayData={displayData} totalCount={demoData.length} />

            {/* 操作按钮 */}
            <div className="flex justify-end space-x-4">
                <Button
                    variant="outline"
                    onClick={() => setIsBatchDialogOpen(true)}
                >
                    批量操作
                </Button>
                <Button>提交至审核</Button>
            </div>

            {/* 批量操作对话框 */}
            <BatchActionDialog
                isOpen={isBatchDialogOpen}
                onClose={() => setIsBatchDialogOpen(false)}
            />
        </div>
    );
}

// 导出组件用于路由
export const Main = () => <LocalImagesImport />;
