import {
    PieChart,
    Database,
    ImagePlus,
    FileText,
    Download,
    Settings,
    BookOpen,
    Image,
    Zap,
    Globe,
    ChevronDown,
    ChevronRight,
    BarChart2,
    Clock,
    FileCheck,
    AlertCircle,
    RefreshCw,
    List,
    Package,
    Upload,
    FileImage,
    Puzzle,
    FolderInput,
    FileOutput,
    Shield,
    Ruler,
    Tags,
    ClipboardCheck,
    MessageSquare,
    FilePlus,
    FileSymlink,
    Scan,
    Ruler as RulerAlt,
    Table,
    Palette,
    ShoppingBag,
    AlertOctagon,
    CheckSquare,
    FileEdit,
    Book,
    FileWarning,
    SearchIcon,
} from 'lucide-react';
import { useState } from 'react';
import type { ComponentType, FC } from 'react';
import { Link } from 'react-router-dom';
import iconNike from '@/assets/images/nike-filled.svg';

type Menu = {
    label: string;
    icon: ComponentType<any>;
    key: string;
    link: string;
    children: Menu[];
};

const menus: Menu[] = [
    {
        label: 'Nuxeo',
        icon: SearchIcon,
        key: 'nuxeo',
        link: '',
        children: [
            { label: 'Document List', icon: FileText, key: 'document-list', link: '/document-list', children: [] },
        ],
    },
    {
        label: '报表',
        icon: PieChart,
        key: 'reports',
        link: '/reports',
        children: [
            { label: 'Image Readiness', icon: BarChart2, key: 'image-readiness', link: '/reports/image-readiness', children: [] },
            { label: 'LeadTime', icon: Clock, key: 'leadtime', link: '/reports/leadtime', children: [] },
            { label: 'Copy Readiness', icon: FileCheck, key: 'copy-readiness', link: '/reports/copy-readiness', children: [] },
            { label: 'Error Log Sync', icon: AlertCircle, key: 'error-log-sync', link: '/reports/error-log-sync', children: [] },
            { label: 'Update Image TL', icon: RefreshCw, key: 'update-image-tl', link: '/reports/update-image-tl', children: [] },
            { label: 'Update Copy TL', icon: RefreshCw, key: 'update-copy-tl', link: '/reports/update-copy-tl', children: [] },
        ],
    },
    {
        label: '主数据',
        icon: Database,
        key: 'master-data',
        link: '/master-data',
        children: [
            { label: 'TL 列表', icon: List, key: 'tl-list', link: '/master-data/tl-list', children: [] },
            { label: '触发调样', icon: Package, key: 'trigger-sample', link: '/master-data/trigger-sample', children: [] },
            { label: '拍样上传', icon: Upload, key: 'sample-upload', link: '/master-data/sample-upload', children: [] },
            { label: '图片管理', icon: FileImage, key: 'image-management', link: '/master-data/image-management', children: [] },
            { label: '文案管理', icon: FileText, key: 'copy-management', link: '/master-data/copy-management', children: [] },
            { label: '产品功能', icon: Puzzle, key: 'product-features', link: '/master-data/product-features', children: [] },
            { label: '素材上传', icon: FolderInput, key: 'material-upload', link: '/master-data/material-upload', children: [] },
            { label: '资产交付管理', icon: FileOutput, key: 'asset-delivery', link: '/master-data/asset-delivery', children: [] },
            { label: '资产保密管理', icon: Shield, key: 'asset-security', link: '/master-data/asset-security', children: [] },
            { label: '尺码表', icon: Ruler, key: 'size-chart', link: '/master-data/size-chart', children: [] },
            { label: '属性管理', icon: Tags, key: 'attribute-management', link: '/master-data/attribute-management', children: [] },
            { label: '试穿报告', icon: ClipboardCheck, key: 'fit-report', link: '/master-data/fit-report', children: [] },
            { label: '卖点信息', icon: MessageSquare, key: 'selling-points', link: '/master-data/selling-points', children: [] },
            { label: '属性&关键字上传', icon: FilePlus, key: 'attribute-keywords', link: '/master-data/attribute-keywords', children: [] },
            { label: '资料文件上传', icon: FileSymlink, key: 'document-upload', link: '/master-data/document-upload', children: [] },
            { label: '平铺测量数据', icon: Scan, key: 'flat-measurement', link: '/master-data/flat-measurement', children: [] },
            { label: 'Size & Fit', icon: RulerAlt, key: 'size-and-fit', link: '/master-data/size-and-fit', children: [] },
            { label: '店铺管理', icon: Table, key: 'store-management', link: '/master-data/store-management', children: [] },
            { label: 'H/W Table', icon: Table, key: 'hw-table', link: '/master-data/hw-table', children: [] },
            { label: '颜色翻译', icon: Palette, key: 'color-translation', link: '/master-data/color-translation', children: [] },
        ],
    },
    {
        label: '图片校对',
        icon: ImagePlus,
        key: 'image-proofing',
        link: '/image-proofing',
        children: [
            { label: '订单管理', icon: ShoppingBag, key: 'order', link: '/image-proofing/order', children: [] },
            { label: 'Error Ticket', icon: AlertOctagon, key: 'error-ticket', link: '/image-proofing/error-ticket', children: [] },
            { label: '图片校对', icon: CheckSquare, key: 'proof', link: '/image-proofing/proof', children: [] },
            { label: '图片 QC', icon: List, key: 'qc', link: '/image-proofing/qc', children: [] },
            { label: '任务管理', icon: ClipboardCheck, key: 'task', link: '/image-proofing/task', children: [] },
        ],
    },
    {
        label: '文案校对',
        icon: FileText,
        key: 'copy-proofing',
        link: '/copy-proofing',
        children: [
            { label: 'CN 订单管理', icon: ShoppingBag, key: 'cn-order', link: '/copy-proofing/cn-order', children: [] },
            { label: 'CN 翻译校对', icon: FileEdit, key: 'cn-proof', link: '/copy-proofing/cn-proof', children: [] },
            { label: 'CN 文案QC', icon: CheckSquare, key: 'cn-qc', link: '/copy-proofing/cn-qc', children: [] },
            { label: 'CN 文案回传', icon: Upload, key: 'cn-upload', link: '/copy-proofing/cn-upload', children: [] },
            { label: 'CN 任务管理', icon: ClipboardCheck, key: 'cn-task', link: '/copy-proofing/cn-task', children: [] },
            { label: 'TM 版本合并', icon: RefreshCw, key: 'tm-merge', link: '/copy-proofing/tm-merge', children: [] },
            { label: 'HK 英文上传', icon: Upload, key: 'hk-en-upload', link: '/copy-proofing/hk-en-upload', children: [] },
            { label: 'HK 翻译上传', icon: Upload, key: 'hk-zh-upload', link: '/copy-proofing/hk-zh-upload', children: [] },
            { label: 'HK 订单管理', icon: ShoppingBag, key: 'hk-order', link: '/copy-proofing/hk-order', children: [] },
            { label: 'HK 翻译校对', icon: FileEdit, key: 'hk-proof', link: '/copy-proofing/hk-proof', children: [] },
            { label: 'HK 文案 QC', icon: CheckSquare, key: 'hk-qc', link: '/copy-proofing/hk-qc', children: [] },
            { label: 'HK 任务管理', icon: ClipboardCheck, key: 'hk-task', link: '/copy-proofing/hk-task', children: [] },
        ],
    },
    {
        label: '资源下载',
        icon: Download,
        key: 'resource-download',
        link: '/resource-download',
        children: [
            { label: '图片', icon: FileImage, key: 'image', link: '/resource-download/image', children: [] },
            { label: '文案', icon: FileText, key: 'copy', link: '/resource-download/copy', children: [] },
        ],
    },
    {
        label: '系统管理',
        icon: Settings,
        key: 'system-admin',
        link: '/system-admin',
        children: [
            { label: '字典管理', icon: Book, key: 'dict', link: '/system-admin/dict', children: [] },
        ],
    },
    {
        label: '校对知识库',
        icon: BookOpen,
        key: 'proofing-knowledge',
        link: '/proofing-knowledge',
        children: [
            { label: '翻译词汇表', icon: Book, key: 'vocab', link: '/proofing-knowledge/vocab', children: [] },
            { label: '免责声明', icon: FileWarning, key: 'disclaimer', link: '/proofing-knowledge/disclaimer', children: [] },
            { label: '校对规则', icon: List, key: 'rule', link: '/proofing-knowledge/rule', children: [] },
            { label: '产品知识', icon: BookOpen, key: 'product', link: '/proofing-knowledge/product', children: [] },
        ],
    },
    {
        label: '本地图片',
        icon: Image,
        key: 'local-images',
        link: '/local-images',
        children: [
            { label: '数据导入', icon: FolderInput, key: 'import', link: '/local-images/import', children: [] },
            { label: '资产审核', icon: CheckSquare, key: 'audit', link: '/local-images/audit', children: [] },
            { label: '订单管理', icon: ShoppingBag, key: 'order', link: '/local-images/order', children: [] },
            { label: '图片校对', icon: ImagePlus, key: 'proof', link: '/local-images/proof', children: [] },
            { label: '图片 QC', icon: CheckSquare, key: 'qc', link: '/local-images/qc', children: [] },
            { label: '任务管理', icon: ClipboardCheck, key: 'task', link: '/local-images/task', children: [] },
            { label: '标签管理', icon: Tags, key: 'tag', link: '/local-images/tag', children: [] },
            { label: 'Infographic Upload', icon: Upload, key: 'infographic', link: '/local-images/infographic', children: [] },
        ],
    },
    {
        label: 'Fast Asset',
        icon: Zap,
        key: 'fast-asset',
        link: '/fast-asset',
        children: [
            { label: '数据导入', icon: FolderInput, key: 'import', link: '/fast-asset/import', children: [] },
            { label: '资产审核', icon: CheckSquare, key: 'audit', link: '/fast-asset/audit', children: [] },
            { label: '订单管理', icon: ShoppingBag, key: 'order', link: '/fast-asset/order', children: [] },
            { label: '图片校对', icon: ImagePlus, key: 'proof', link: '/fast-asset/proof', children: [] },
            { label: '图片QC', icon: CheckSquare, key: 'qc', link: '/fast-asset/qc', children: [] },
            { label: '任务管理', icon: ClipboardCheck, key: 'task', link: '/fast-asset/task', children: [] },
        ],
    },
    {
        label: 'AGC Asset',
        icon: Globe,
        key: 'agc-asset',
        link: '/agc-asset',
        children: [
            { label: '数据导入', icon: FolderInput, key: 'import', link: '/agc-asset/import', children: [] },
            { label: '资产审核', icon: CheckSquare, key: 'audit', link: '/agc-asset/audit', children: [] },
            { label: '订单管理', icon: ShoppingBag, key: 'order', link: '/agc-asset/order', children: [] },
            { label: '图片校对', icon: ImagePlus, key: 'proof', link: '/agc-asset/proof', children: [] },
            { label: '图片QC', icon: CheckSquare, key: 'qc', link: '/agc-asset/qc', children: [] },
            { label: '任务管理', icon: ClipboardCheck, key: 'task', link: '/agc-asset/task', children: [] },
        ],
    },
];

const AppAsider: FC = () => {
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    // 切换子菜单显示状态
    const toggleSubMenu = (menuKey: string) => {
        setOpenMenu(openMenu === menuKey ? null : menuKey);
    };

    return (
        <>
            <div className="group absolute top-0 left-0 z-10 h-full min-h-screen w-20 overflow-x-hidden overflow-y-auto bg-gray-200 transition-all duration-300 hover:w-56">
                {/* Logo 区域 */}
                <div className="flex items-center justify-center pt-4">
                    <img src={iconNike} alt="Logo" className="mb-2 size-14" />
                    <span className="ml-2 hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:block group-hover:opacity-100">Nike Content Hub</span>
                </div>

                {/* 导航菜单 */}
                <nav className="mt-4">
                    <ul className="space-y-2">
                        {menus.map((menu) => (
                            <li key={menu.key} className="flex flex-col items-center">
                                {/* 主菜单按钮 */}
                                <button
                                    onClick={() => toggleSubMenu(menu.key)}
                                    className="relative flex w-full items-center justify-center rounded px-4 py-2 text-gray-700 group-hover:justify-start hover:bg-gray-300"
                                >
                                    {/* 菜单图标 */}
                                    <div className="absolute left-1/2 -translate-x-1/2 transition-all duration-300 group-hover:left-4 group-hover:translate-x-0">
                                        <menu.icon className="size-5" />
                                    </div>

                                    {/* 菜单标签 */}
                                    <span className="ml-9 whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">{menu.label}</span>

                                    {/* 展开/收起指示器 */}
                                    <span className="absolute right-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        {openMenu === menu.key
                                            ? (
                                                    <ChevronDown className="size-4" />
                                                )
                                            : (
                                                    <ChevronRight className="size-4" />
                                                )}
                                    </span>
                                </button>

                                {/* 子菜单 */}
                                {openMenu === menu.key && menu.children.length > 0 && (
                                    <ul className="mt-1 hidden w-full transition-all duration-300 group-hover:block">
                                        {menu.children.map((subMenu) => (
                                            <li key={`${menu.key}-${subMenu.key}`} className="flex justify-start py-0.5 pl-[34px]">
                                                <Link
                                                    to={subMenu.link}
                                                    className="flex w-full items-center gap-2 rounded px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-300"
                                                >
                                                    <subMenu.icon className="size-4 flex-shrink-0" />
                                                    <span className="whitespace-nowrap">{subMenu.label}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            {/* 占位空间，与侧边栏宽度一致 */}
            <div className="w-20" />
        </>
    );
};

export { AppAsider };
