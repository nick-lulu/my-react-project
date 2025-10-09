import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

// 图片资源类型定义
interface ImageResource {
    id: string;
    name: string;
    category: string;
    format: string;
    size: string;
    uploadDate: string;
    downloadCount: number;
    thumbnail: string;
}

// 示例图片资源数据
const demoImageResources: ImageResource[] = [
    {
        id: '001',
        name: 'Nike Air Max 270 - Main View',
        category: '产品图片',
        format: 'PNG',
        size: '2.4 MB',
        uploadDate: '2025-06-15',
        downloadCount: 45,
        thumbnail: '/Images/air-jordan.png',
    },
    {
        id: '002',
        name: 'Nike Dri-FIT T-shirt - Front',
        category: '产品图片',
        format: 'JPG',
        size: '1.8 MB',
        uploadDate: '2025-06-18',
        downloadCount: 32,
        thumbnail: '/Images/air-jordan.png',
    },
    {
        id: '003',
        name: 'Logo - White Background',
        category: '品牌素材',
        format: 'SVG',
        size: '0.5 MB',
        uploadDate: '2025-05-20',
        downloadCount: 78,
        thumbnail: '/Images/air-jordan.png',
    },
    {
        id: '004',
        name: '夏季营销活动 - Banner',
        category: '营销素材',
        format: 'PNG',
        size: '3.2 MB',
        uploadDate: '2025-07-01',
        downloadCount: 23,
        thumbnail: '/Images/air-jordan.png',
    },
    {
        id: '005',
        name: '新品发布会 - 封面图',
        category: '营销素材',
        format: 'JPG',
        size: '4.1 MB',
        uploadDate: '2025-06-28',
        downloadCount: 15,
        thumbnail: '/Images/air-jordan.png',
    },
];

function ImageResourceDownload() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('全部');

    // 过滤图片资源
    const filteredResources = demoImageResources.filter(resource => {
        const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === '全部' || resource.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // 获取所有可用的分类
    const categories = ['全部', ...Array.from(new Set(demoImageResources.map(r => r.category)))];

    // 模拟下载函数
    const handleDownload = (id: string) => {
        console.log(`下载资源ID: ${id}`);
        // 这里可以实现实际下载逻辑
        alert(`开始下载资源: ${demoImageResources.find(r => r.id === id)?.name}`);
    };

    return (
        <div className="container mx-auto py-8">
            <h1 className="mb-6 text-3xl font-bold">图片资源下载中心</h1>

            {/* 搜索和过滤区域 */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row">
                <div className="md:w-1/2">
                    <Input
                        type="text"
                        placeholder="搜索图片资源..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full"
                    />
                </div>
                <div className="md:w-1/2">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? 'default' : 'outline'}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 资源统计卡片 */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card className="p-6">
                    <h2 className="mb-2 text-lg font-semibold">总资源数</h2>
                    <p className="text-4xl font-bold">{demoImageResources.length}</p>
                </Card>

                <Card className="p-6">
                    <h2 className="mb-2 text-lg font-semibold">总下载次数</h2>
                    <p className="text-4xl font-bold">
                        {demoImageResources.reduce((sum, item) => sum + item.downloadCount, 0)}
                    </p>
                </Card>

                <Card className="p-6">
                    <h2 className="mb-2 text-lg font-semibold">资源分类</h2>
                    <p className="text-4xl font-bold">
                        {new Set(demoImageResources.map(r => r.category)).size}
                    </p>
                </Card>
            </div>

            {/* 图片资源列表 */}
            <Card className="overflow-hidden">
                <Table>
                    <TableCaption>
                        可用的图片资源列表 -
                        {filteredResources.length}
                        {' '}
                        项
                    </TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>缩略图</TableHead>
                            <TableHead>资源名称</TableHead>
                            <TableHead>分类</TableHead>
                            <TableHead>格式</TableHead>
                            <TableHead>大小</TableHead>
                            <TableHead>上传日期</TableHead>
                            <TableHead>下载次数</TableHead>
                            <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredResources.map((resource) => (
                            <TableRow key={resource.id}>
                                <TableCell>
                                    <img
                                        src={resource.thumbnail}
                                        alt={resource.name}
                                        className="h-10 w-10 rounded object-cover"
                                    />
                                </TableCell>
                                <TableCell className="font-medium">{resource.name}</TableCell>
                                <TableCell>{resource.category}</TableCell>
                                <TableCell>{resource.format}</TableCell>
                                <TableCell>{resource.size}</TableCell>
                                <TableCell>{resource.uploadDate}</TableCell>
                                <TableCell>{resource.downloadCount}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        size="sm"
                                        onClick={() => handleDownload(resource.id)}
                                    >
                                        下载
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            {/* 上传新资源按钮 */}
            <div className="mt-8 flex justify-end">
                <Button>上传新图片资源</Button>
            </div>
        </div>
    );
}

// 导出组件用于路由
const Main = () => {
    return <ImageResourceDownload />;
};

export { ImageResourceDownload, Main };
