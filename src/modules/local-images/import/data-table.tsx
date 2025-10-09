import { DataTableRow } from './table-row';
import type { ImageImportItem } from './types';

import { Card } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

// 数据表格组件
interface DataTableProps {
    displayData: ImageImportItem[];
    totalCount: number;
}

export const DataTable = ({ displayData, totalCount }: DataTableProps) => {
    return (
        <Card className="mb-8 overflow-hidden">
            <Table>
                <TableCaption>
                    本地图片导入列表 - 显示
                    {' '}
                    {displayData.length}
                    {' '}
                    项结果，共
                    {' '}
                    {totalCount}
                    {' '}
                    项
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>文件名称</TableHead>
                        <TableHead>文件大小</TableHead>
                        <TableHead>文件类型</TableHead>
                        <TableHead>上传时间</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead>店铺</TableHead>
                        <TableHead>分类</TableHead>
                        <TableHead>标签</TableHead>
                        <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {displayData.map((item) => (
                        <DataTableRow key={item.id} item={item} />
                    ))}
                    {displayData.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={9} className="h-24 text-center">
                                没有找到符合条件的文件
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </Card>
    );
};
