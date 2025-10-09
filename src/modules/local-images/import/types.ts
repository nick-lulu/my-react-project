// 定义图片项数据结构
export interface ImageImportItem {
    id: number;
    fileName: string;
    fileSize: string;
    fileType: string;
    uploadTime: string;
    status: 'uploading' | 'success' | 'failed' | 'pending';
    progress: number;
    store: string;
    category: string;
    tags: string[];
}

// 获取状态对应的颜色和标签
export const getStatusInfo = (status: string) => {
    switch (status) {
        case 'success':
            return { color: 'text-green-500', bgColor: 'bg-green-500', label: '上传成功' };
        case 'uploading':
            return { color: 'text-blue-500', bgColor: 'bg-blue-500', label: '上传中' };
        case 'failed':
            return { color: 'text-red-500', bgColor: 'bg-red-500', label: '上传失败' };
        case 'pending':
            return { color: 'text-yellow-500', bgColor: 'bg-yellow-500', label: '等待上传' };
        default:
            return { color: 'text-gray-500', bgColor: 'bg-gray-500', label: '未知' };
    }
};

// 示例数据
export const demoData: ImageImportItem[] = [
    {
        id: 1,
        fileName: 'nike-air-max-270.jpg',
        fileSize: '2.4 MB',
        fileType: 'image/jpeg',
        uploadTime: '2025-07-27 10:15',
        status: 'success',
        progress: 100,
        store: 'Nike.com CN',
        category: '产品主图',
        tags: ['鞋类', '运动', '新品'],
    },
    {
        id: 2,
        fileName: 'nike-dri-fit-detail.png',
        fileSize: '1.8 MB',
        fileType: 'image/png',
        uploadTime: '2025-07-27 10:12',
        status: 'uploading',
        progress: 65,
        store: 'Nike.com HK',
        category: '细节图',
        tags: ['服装', '运动', '男装'],
    },
    {
        id: 3,
        fileName: 'nike-react-front.jpg',
        fileSize: '3.2 MB',
        fileType: 'image/jpeg',
        uploadTime: '2025-07-27 09:55',
        status: 'failed',
        progress: 30,
        store: 'Nike.com TW',
        category: '产品主图',
        tags: ['鞋类', '跑步'],
    },
    {
        id: 4,
        fileName: 'nike-sportswear-model.jpg',
        fileSize: '4.1 MB',
        fileType: 'image/jpeg',
        uploadTime: '2025-07-27 09:45',
        status: 'success',
        progress: 100,
        store: 'Nike.com CN',
        category: '模特图',
        tags: ['服装', '休闲', '女装'],
    },
    {
        id: 5,
        fileName: 'nike-size-chart.png',
        fileSize: '0.8 MB',
        fileType: 'image/png',
        uploadTime: '2025-07-27 09:30',
        status: 'pending',
        progress: 0,
        store: 'Nike.com HK',
        category: '尺码表',
        tags: ['尺码', '图表'],
    },
];
