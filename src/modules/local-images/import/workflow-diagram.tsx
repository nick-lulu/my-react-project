import { Card } from '@/components/ui/card';

// 工作流程图组件
export const WorkflowDiagram = () => {
    return (
        <div className="mt-4 mb-8 overflow-x-auto">
            <div className="flex min-w-[800px] items-center justify-center space-x-4 px-4 py-8">
                {/* 选择图片 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-500 p-3 text-center text-white">
                        <div className="mb-1 font-medium">图片上传/导入</div>
                        <div className="text-xs">选择并上传图片</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-blue-500" />
                </div>

                {/* 连接线 */}
                <div className="h-0.5 w-12 bg-gray-400" />

                {/* 图片审核 - 下一步骤 */}
                <div className="flex flex-col items-center">
                    <div className="mb-2 rounded-lg bg-blue-100 p-3 text-center">
                        <div className="mb-1 font-medium">图片审核</div>
                        <div className="text-xs text-gray-600">审核图片质量和内容</div>
                    </div>
                    <div className="h-6 w-6 rounded-full border-2 border-blue-500 bg-white" />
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
