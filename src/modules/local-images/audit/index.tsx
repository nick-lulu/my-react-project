import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Tabs,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';

// 定义审核项数据结构
interface ImageAuditItem {
    id: number;
    imageName: string;
    imageType: string;
    uploadTime: string;
    uploader: string;
    store: string;
    status: 'pending' | 'approved' | 'rejected';
    priority: 'high' | 'medium' | 'low';
    nextStep: string;
    comments: string;
}

// 示例数据
const demoData: ImageAuditItem[] = [
    {
        id: 1,
        imageName: '产品主图_Nike Air Max 270',
        imageType: '产品主图',
        uploadTime: '2025-07-25 14:30',
        uploader: '张三',
        store: 'Nike.com CN',
        status: 'pending',
        priority: 'high',
        nextStep: '等待审核',
        comments: '',
    },
    {
        id: 2,
        imageName: '细节图_Nike Dri-FIT',
        imageType: '细节图',
        uploadTime: '2025-07-25 13:15',
        uploader: '李四',
        store: 'Nike.com HK',
        status: 'approved',
        priority: 'medium',
        nextStep: '准备发布',
        comments: '图片质量良好，细节清晰',
    },
    {
        id: 3,
        imageName: '模特图_Nike Sportswear',
        imageType: '模特图',
        uploadTime: '2025-07-24 16:45',
        uploader: '王五',
        store: 'Nike.com CN',
        status: 'rejected',
        priority: 'low',
        nextStep: '需重新上传',
        comments: '图片分辨率不足，背景需要调整',
    },
    {
        id: 4,
        imageName: '产品展示_Nike React',
        imageType: '产品展示',
        uploadTime: '2025-07-24 11:20',
        uploader: '赵六',
        store: 'Nike.com TW',
        status: 'pending',
        priority: 'high',
        nextStep: '等待审核',
        comments: '',
    },
    {
        id: 5,
        imageName: '尺码表_Nike Free',
        imageType: '尺码表',
        uploadTime: '2025-07-23 09:50',
        uploader: '钱七',
        store: 'Nike.com HK',
        status: 'approved',
        priority: 'medium',
        nextStep: '准备发布',
        comments: '尺码信息准确，可以发布',
    },
];

// 获取状态对应的颜色和标签
const getStatusInfo = (status: string) => {
    switch (status) {
        case 'approved':
            return { color: 'bg-green-500', label: '已批准' };
        case 'pending':
            return { color: 'bg-yellow-500', label: '待审核' };
        case 'rejected':
            return { color: 'bg-red-500', label: '已拒绝' };
        default:
            return { color: 'bg-gray-500', label: '未知' };
    }
};

// 获取优先级对应的颜色和标签
const getPriorityInfo = (priority: string) => {
    switch (priority) {
        case 'high':
            return { color: 'text-red-500', label: '高' };
        case 'medium':
            return { color: 'text-orange-500', label: '中' };
        case 'low':
            return { color: 'text-blue-500', label: '低' };
        default:
            return { color: 'text-gray-500', label: '未知' };
    }
};

// 工作流程图组件
const WorkflowDiagram = () => {
    return (
        <div className="mt-4 mb-8 overflow-x-auto">
            <div className="flex min-w-[800px] items-center justify-center space-x-4 px-4 py-8">
                {/* 图片上传 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">图片上传</div>
                        <div className="text-xs text-gray-600">本地图片导入系统</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 图片审核 - 当前步骤 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-500 p-3 text-center text-white">
                        <div className="mb-1 font-medium">图片审核</div>
                        <div className="text-xs">审核图片质量和内容</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-blue-500" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 工单创建 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">工单创建</div>
                        <div className="text-xs text-gray-600">生成处理工单</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 图片校对 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">图片校对</div>
                        <div className="text-xs text-gray-600">专业人员校对</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 质量检查 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">质量检查</div>
                        <div className="text-xs text-gray-600">最终质量控制</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 发布上线 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">发布上线</div>
                        <div className="text-xs text-gray-600">图片正式发布</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
                </div>
            </div>
        </div>
    );
};

// 统计卡片组件接口
interface StatisticCardsProps {
    totalItems: number;
    pendingItems: number;
    approvedItems: number;
    rejectedItems: number;
}

// 统计卡片组件
const StatisticCards = ({
    totalItems,
    pendingItems,
    approvedItems,
    rejectedItems,
}: StatisticCardsProps) => {
    return (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">总图片数</h2>
                <p className="text-4xl font-bold">
                    {totalItems}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">待审核</h2>
                <p className="text-4xl font-bold text-yellow-500">
                    {pendingItems}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">已批准</h2>
                <p className="text-4xl font-bold text-green-500">
                    {approvedItems}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">已拒绝</h2>
                <p className="text-4xl font-bold text-red-500">
                    {rejectedItems}
                </p>
            </Card>
        </div>
    );
};

// 表格行渲染组件
const DataTableRow = ({ item }: { item: ImageAuditItem }) => {
    const statusInfo = getStatusInfo(item.status);
    const priorityInfo = getPriorityInfo(item.priority);

    return (
        <TableRow key={item.id}>
            <TableCell className="font-medium">{item.imageName}</TableCell>
            <TableCell>{item.imageType}</TableCell>
            <TableCell>{item.uploadTime}</TableCell>
            <TableCell>{item.uploader}</TableCell>
            <TableCell>{item.store}</TableCell>
            <TableCell>
                <span className={`rounded-full px-2 py-1 text-xs text-white ${statusInfo.color}`}>
                    {statusInfo.label}
                </span>
            </TableCell>
            <TableCell>
                <span className={`font-medium ${priorityInfo.color}`}>
                    {priorityInfo.label}
                </span>
            </TableCell>
            <TableCell>{item.nextStep}</TableCell>
            <TableCell className="max-w-xs truncate">{item.comments}</TableCell>
            <TableCell className="text-right">
                <div className="flex space-x-2">
                    <Button size="sm" variant="outline">查看</Button>
                    <Button size="sm">审核</Button>
                </div>
            </TableCell>
        </TableRow>
    );
};

// 主组件：本地图片审核页面
function LocalImagesAudit() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [storeFilter, setStoreFilter] = useState('all');
    const [activeTab, setActiveTab] = useState('all');

    // 根据选项卡状态过滤数据
    const filterByTab = (data: ImageAuditItem[]) => {
        switch (activeTab) {
            case 'pending':
                return data.filter(item => item.status === 'pending');
            case 'approved':
                return data.filter(item => item.status === 'approved');
            case 'rejected':
                return data.filter(item => item.status === 'rejected');
            default:
                return data;
        }
    };

    // 过滤逻辑
    const filteredData = demoData.filter(item => {
        const matchesSearch = item.imageName.toLowerCase().includes(searchTerm.toLowerCase())
            || item.imageType.toLowerCase().includes(searchTerm.toLowerCase())
            || item.uploader.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
        const matchesStore = storeFilter === 'all' || item.store.includes(storeFilter);

        return matchesSearch && matchesStatus && matchesStore;
    });

    // 应用选项卡过滤
    const displayData = filterByTab(filteredData);

    // 计算统计信息
    const totalItems = filteredData.length;
    const pendingItems = filteredData.filter(item => item.status === 'pending').length;
    const approvedItems = filteredData.filter(item => item.status === 'approved').length;
    const rejectedItems = filteredData.filter(item => item.status === 'rejected').length;

    // 获取所有可用的店铺
    const stores = ['all', ...Array.from(new Set(demoData.map(item => item.store)))];

    return (
        <div className="container mx-auto py-8">
            <h1 className="mb-6 text-3xl font-bold">本地图片审核</h1>

            {/* 工作流程图 */}
            <Card className="mb-8">
                <div className="p-4">
                    <h2 className="mb-2 text-xl font-semibold">工作流程</h2>
                    <p className="mb-4 text-sm text-gray-600">
                        本地图片审核是处理流程中的重要环节，审核通过后将进入工单创建阶段
                    </p>
                    <WorkflowDiagram />
                </div>
            </Card>

            {/* 统计卡片 */}
            <StatisticCards
                totalItems={totalItems}
                pendingItems={pendingItems}
                approvedItems={approvedItems}
                rejectedItems={rejectedItems}
            />

            {/* 标签页过滤 */}
            <Tabs defaultValue="all" className="mb-6" value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                    <TabsTrigger value="all">全部图片</TabsTrigger>
                    <TabsTrigger value="pending">待审核</TabsTrigger>
                    <TabsTrigger value="approved">已批准</TabsTrigger>
                    <TabsTrigger value="rejected">已拒绝</TabsTrigger>
                </TabsList>
            </Tabs>

            {/* 过滤器区域 */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row">
                <div className="md:w-1/3">
                    <Input
                        placeholder="搜索图片名称、类型或上传者..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="md:w-1/3">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger>
                            <SelectValue placeholder="选择状态" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">所有状态</SelectItem>
                            <SelectItem value="pending">待审核</SelectItem>
                            <SelectItem value="approved">已批准</SelectItem>
                            <SelectItem value="rejected">已拒绝</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="md:w-1/3">
                    <Select value={storeFilter} onValueChange={setStoreFilter}>
                        <SelectTrigger>
                            <SelectValue placeholder="选择店铺" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">所有店铺</SelectItem>
                            {stores.filter(store => store !== 'all').map(store => (
                                <SelectItem key={store} value={store}>{store}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* 数据表格 */}
            <Card className="mb-8 overflow-hidden">
                <Table>
                    <TableCaption>
                        本地图片审核列表 - 显示
                        {' '}
                        {displayData.length}
                        {' '}
                        项结果，共
                        {' '}
                        {demoData.length}
                        {' '}
                        项
                    </TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>图片名称</TableHead>
                            <TableHead>图片类型</TableHead>
                            <TableHead>上传时间</TableHead>
                            <TableHead>上传者</TableHead>
                            <TableHead>所属店铺</TableHead>
                            <TableHead>状态</TableHead>
                            <TableHead>优先级</TableHead>
                            <TableHead>下一步骤</TableHead>
                            <TableHead>备注</TableHead>
                            <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {displayData.map((item) => (
                            <DataTableRow key={item.id} item={item} />
                        ))}
                        {displayData.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={10} className="h-24 text-center">
                                    没有找到符合条件的图片
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </Card>

            {/* 操作按钮 */}
            <div className="flex justify-end space-x-4">
                <Button variant="outline">批量审核</Button>
                <Button>刷新数据</Button>
            </div>
        </div>
    );
}

// 导出组件用于路由
export const Main = () => <LocalImagesAudit />;
