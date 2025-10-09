import { Card } from '@/components/ui/card';

// 统计卡片组件接口
interface StatisticCardsProps {
    totalFiles: number;
    uploadedFiles: number;
    failedFiles: number;
    pendingFiles: number;
    totalSize: string;
}

// 统计卡片组件
export const StatisticCards = ({
    totalFiles,
    uploadedFiles,
    failedFiles,
    pendingFiles,
    totalSize,
}: StatisticCardsProps) => {
    return (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">总文件数</h2>
                <p className="text-4xl font-bold">
                    {totalFiles}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">已上传</h2>
                <p className="text-4xl font-bold text-green-500">
                    {uploadedFiles}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">失败</h2>
                <p className="text-4xl font-bold text-red-500">
                    {failedFiles}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">等待上传</h2>
                <p className="text-4xl font-bold text-yellow-500">
                    {pendingFiles}
                </p>
            </Card>

            <Card className="p-6">
                <h2 className="mb-2 text-lg font-semibold">总大小</h2>
                <p className="text-4xl font-bold text-blue-500">
                    {totalSize}
                </p>
            </Card>
        </div>
    );
};
