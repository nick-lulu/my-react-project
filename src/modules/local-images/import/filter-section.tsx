import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface FilterSectionProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    statusFilter: string;
    setStatusFilter: (value: string) => void;
    storeFilter: string;
    setStoreFilter: (value: string) => void;
    stores: string[];
}

// 过滤器组件
export const FilterSection = ({
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    storeFilter,
    setStoreFilter,
    stores,
}: FilterSectionProps) => {
    return (
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
            <div className="md:w-1/3">
                <Input
                    placeholder="搜索文件名称、类型或标签..."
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
                        <SelectItem value="success">上传成功</SelectItem>
                        <SelectItem value="uploading">上传中</SelectItem>
                        <SelectItem value="failed">上传失败</SelectItem>
                        <SelectItem value="pending">等待上传</SelectItem>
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
    );
};
