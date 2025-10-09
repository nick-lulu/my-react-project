import type { ImageImportItem } from './types';
import { getStatusInfo } from './types';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TableCell, TableRow } from '@/components/ui/table';

// 表格行渲染组件
export const DataTableRow = ({ item }: { item: ImageImportItem }) => {
    const statusInfo = getStatusInfo(item.status);
    
    return (
        <TableRow key={item.id}>
            <TableCell className="font-medium">{item.fileName}</TableCell>
            <TableCell>{item.fileSize}</TableCell>
            <TableCell>{item.fileType}</TableCell>
            <TableCell>{item.uploadTime}</TableCell>
            <TableCell>
                <div className="flex items-center space-x-2">
                    <span className={`font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                    </span>
                    {item.status === 'uploading' && (
                        <Progress value={item.progress} className="h-2 w-20" />
                    )}
                </div>
            </TableCell>
            <TableCell>{item.store}</TableCell>
            <TableCell>{item.category}</TableCell>
            <TableCell>
                <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="rounded-full bg-gray-100 px-2 py-0.5 text-xs"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </TableCell>
            <TableCell className="text-right">
                <div className="flex justify-end space-x-2">
                    {item.status === 'failed' && (
                        <Button size="sm" variant="outline">重试</Button>
                    )}
                    <Button size="sm">查看</Button>
                </div>
            </TableCell>
        </TableRow>
    );
};
