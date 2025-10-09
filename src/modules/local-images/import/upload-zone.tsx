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

// 文件上传区域组件
export const FileUploadZone = () => {
    return (
        <Card className="mb-8">
            <div className="border-b p-4">
                <h3 className="text-lg font-medium">上传图片文件</h3>
                <p className="text-sm text-gray-500">支持 JPG, PNG, GIF 格式，单文件最大 10MB</p>
            </div>
            <div className="flex items-center justify-center p-8">
                <div className="flex w-full max-w-2xl flex-col items-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mb-4 h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                    </svg>
                    <p className="mb-2 text-lg font-semibold text-gray-700">
                        点击上传文件或拖放至此区域
                    </p>
                    <p className="text-sm text-gray-500">
                        批量上传图片，可以设置公共标签和分类
                    </p>
                    <div className="mt-6 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                        <Button>选择文件</Button>
                        <Button variant="outline">从云端导入</Button>
                    </div>
                </div>
            </div>
            <div className="border-t p-4">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex-1">
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择店铺" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cn">Nike.com CN</SelectItem>
                                <SelectItem value="hk">Nike.com HK</SelectItem>
                                <SelectItem value="tw">Nike.com TW</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1">
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="选择图片分类" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="main">产品主图</SelectItem>
                                <SelectItem value="detail">细节图</SelectItem>
                                <SelectItem value="model">模特图</SelectItem>
                                <SelectItem value="size">尺码表</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1">
                        <Input placeholder="添加标签，用逗号分隔" />
                    </div>
                    <div>
                        <Button>开始上传</Button>
                    </div>
                </div>
            </div>
        </Card>
    );
};
