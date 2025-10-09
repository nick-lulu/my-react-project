import type { ImageImportItem } from './types';

// 计算统计数据的函数
export const calculateStatistics = (filteredData: ImageImportItem[]) => {
    const totalFiles = filteredData.length;
    const uploadedFiles = filteredData.filter(item => item.status === 'success').length;
    const failedFiles = filteredData.filter(item => item.status === 'failed').length;
    const pendingFiles = filteredData.filter(item => (
        item.status === 'pending' || item.status === 'uploading'
    )).length;

    const totalSize = filteredData.reduce((sum, item) => {
        // 从文件大小中提取数字
        const size = parseFloat(item.fileSize.split(' ')[0]);
        const unit = item.fileSize.split(' ')[1];

        // 转换为MB以便计算总和
        let sizeInMB = size;
        if (unit === 'KB') sizeInMB = size / 1024;
        else if (unit === 'GB') sizeInMB = size * 1024;

        return sum + sizeInMB;
    }, 0);

    // 格式化总大小
    const formattedTotalSize = totalSize >= 1024
        ? `${(totalSize / 1024).toFixed(2)} GB`
        : `${totalSize.toFixed(2)} MB`;

    return {
        totalFiles,
        uploadedFiles,
        failedFiles,
        pendingFiles,
        totalSize: formattedTotalSize,
    };
};
