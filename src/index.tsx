import './assets/css/global.css';
import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { config } from './config';
import { Main as DocmentMain } from './modules/document';
import { Main as DocmentListMain } from './modules/document-list';
import { Main as LocalImagesAuditMain } from './modules/local-images/audit';
import { Main as LocalImagesImportMain } from './modules/local-images/import';
import { Main as CopyReadinessMain } from './modules/reports/copy-readiness';
import { Main as ImageReadinessMain } from './modules/reports/image-readiness';
import { Main as ImageResourceDownloadMain } from './modules/resource-download/image';

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <BrowserRouter>
        <Routes>
            <Route
                path="/"
                element={(
                    <AppLayout>
                        <Suspense fallback={<div>Loading...</div>}>
                            <Outlet />
                        </Suspense>
                    </AppLayout>
                )}
            >
                <Route index element={<div>Welcome to the Document Management System</div>} />
                {/* 报表路由 */}
                <Route path="reports" element={<div>This is reports page</div>} />
                <Route path="reports/image-readiness" element={<ImageReadinessMain />} />
                <Route path="reports/leadtime" element={<div>This is leadtime page</div>} />
                <Route path="reports/copy-readiness" element={<CopyReadinessMain />} />
                <Route path="reports/error-log-sync" element={<div>This is error log sync page</div>} />
                <Route path="reports/update-image-tl" element={<div>This is update image TL page</div>} />
                <Route path="reports/update-copy-tl" element={<div>This is update copy TL page</div>} />
                {/* 主数据路由 */}
                <Route path="master-data" element={<div>This is master data page</div>} />
                <Route path="master-data/tl-list" element={<div>This is TL list page</div>} />
                <Route path="master-data/trigger-sample" element={<div>This is trigger sample page</div>} />
                <Route path="master-data/sample-upload" element={<div>This is sample upload page</div>} />
                <Route path="master-data/image-management" element={<div>This is image management page</div>} />
                <Route path="master-data/copy-management" element={<div>This is copy management page</div>} />
                <Route path="master-data/product-features" element={<div>This is product features page</div>} />
                <Route path="master-data/material-upload" element={<div>This is material upload page</div>} />
                <Route path="master-data/asset-delivery" element={<div>This is asset delivery page</div>} />
                <Route path="master-data/asset-security" element={<div>This is asset security page</div>} />
                <Route path="master-data/size-chart" element={<div>This is size chart page</div>} />
                <Route path="master-data/attribute-management" element={<div>This is attribute management page</div>} />
                <Route path="master-data/fit-report" element={<div>This is fit report page</div>} />
                <Route path="master-data/selling-points" element={<div>This is selling points page</div>} />
                <Route path="master-data/attribute-keywords" element={<div>This is attribute & keywords page</div>} />
                <Route path="master-data/document-upload" element={<div>This is document upload page</div>} />
                <Route path="master-data/flat-measurement" element={<div>This is flat measurement page</div>} />
                <Route path="master-data/size-and-fit" element={<div>This is size & fit page</div>} />
                <Route path="master-data/store-management" element={<div>This is store management page</div>} />
                <Route path="master-data/hw-table" element={<div>This is H/W table page</div>} />
                <Route path="master-data/color-translation" element={<div>This is color translation page</div>} />
                {/* 图片校对路由 */}
                <Route path="image-proofing" element={<div>This is image proofing page</div>} />
                <Route path="image-proofing/order" element={<div>This is image proofing order page</div>} />
                <Route path="image-proofing/error-ticket" element={<div>This is error ticket page</div>} />
                <Route path="image-proofing/proof" element={<div>This is image proof page</div>} />
                <Route path="image-proofing/qc" element={<div>This is image QC page</div>} />
                <Route path="image-proofing/task" element={<div>This is image task page</div>} />

                {/* 文案校对路由 */}
                <Route path="copy-proofing" element={<div>This is copy proofing page</div>} />
                <Route path="copy-proofing/cn-order" element={<div>This is CN order management page</div>} />
                <Route path="copy-proofing/cn-proof" element={<div>This is CN translation proof page</div>} />
                <Route path="copy-proofing/cn-qc" element={<div>This is CN copy QC page</div>} />
                <Route path="copy-proofing/cn-upload" element={<div>This is CN copy upload page</div>} />
                <Route path="copy-proofing/cn-task" element={<div>This is CN task management page</div>} />
                <Route path="copy-proofing/tm-merge" element={<div>This is TM version merge page</div>} />
                <Route path="copy-proofing/hk-en-upload" element={<div>This is HK English upload page</div>} />
                <Route path="copy-proofing/hk-zh-upload" element={<div>This is HK translation upload page</div>} />
                <Route path="copy-proofing/hk-order" element={<div>This is HK order management page</div>} />
                <Route path="copy-proofing/hk-proof" element={<div>This is HK translation proof page</div>} />
                <Route path="copy-proofing/hk-qc" element={<div>This is HK copy QC page</div>} />
                <Route path="copy-proofing/hk-task" element={<div>This is HK task management page</div>} />
                {/* 资源下载路由 */}
                <Route path="resource-download" element={<div>This is resource download page</div>} />
                <Route path="resource-download/image" element={<ImageResourceDownloadMain />} />
                <Route path="resource-download/copy" element={<div>This is copy download page</div>} />
                {/* 系统管理路由 */}
                <Route path="system-admin" element={<div>This is system admin page</div>} />
                <Route path="system-admin/dict" element={<div>This is dictionary management page</div>} />
                {/* 校对知识库路由 */}
                <Route path="proofing-knowledge" element={<div>This is proofing knowledge page</div>} />
                <Route path="proofing-knowledge/vocab" element={<div>This is translation vocabulary page</div>} />
                <Route path="proofing-knowledge/disclaimer" element={<div>This is disclaimer page</div>} />
                <Route path="proofing-knowledge/rule" element={<div>This is proofing rules page</div>} />
                <Route path="proofing-knowledge/product" element={<div>This is product knowledge page</div>} />
                {/* 本地图片路由 */}
                <Route path="local-images" element={<div>This is local images page</div>} />
                <Route path="local-images/import" element={<LocalImagesImportMain />} />
                <Route path="local-images/audit" element={<LocalImagesAuditMain />} />
                <Route path="local-images/order" element={<div>This is local images order page</div>} />
                <Route path="local-images/proof" element={<div>This is local images proof page</div>} />
                <Route path="local-images/qc" element={<div>This is local images QC page</div>} />
                <Route path="local-images/task" element={<div>This is local images task page</div>} />
                <Route path="local-images/tag" element={<div>This is tag management page</div>} />
                <Route path="local-images/infographic" element={<div>This is infographic upload page</div>} />
                {/* Fast Asset 路由 */}
                <Route path="fast-asset" element={<div>This is FAST asset page</div>} />
                <Route path="fast-asset/import" element={<div>This is FAST asset import page</div>} />
                <Route path="fast-asset/audit" element={<div>This is FAST asset audit page</div>} />
                <Route path="fast-asset/order" element={<div>This is FAST asset order page</div>} />
                <Route path="fast-asset/proof" element={<div>This is FAST asset proof page</div>} />
                <Route path="fast-asset/qc" element={<div>This is FAST asset QC page</div>} />
                <Route path="fast-asset/task" element={<div>This is FAST asset task page</div>} />
                {/* AGC Asset 路由 */}
                <Route path="agc-asset" element={<div>This is AGC asset page</div>} />
                <Route path="agc-asset/import" element={<div>This is AGC asset import page</div>} />
                <Route path="agc-asset/audit" element={<div>This is AGC asset audit page</div>} />
                <Route path="agc-asset/order" element={<div>This is AGC asset order page</div>} />
                <Route path="agc-asset/proof" element={<div>This is AGC asset proof page</div>} />
                <Route path="agc-asset/qc" element={<div>This is AGC asset QC page</div>} />
                <Route path="agc-asset/task" element={<div>This is AGC asset task page</div>} />
                <Route path="document-list" element={<DocmentListMain />} />
                {/* 404页面路由 */}
                <Route path="*" element={<div>Page Not Found</div>} />
            </Route>
            <Route path="/document/:documentId" element={<DocmentMain />} />
        </Routes>
    </BrowserRouter>,
);

console.log(`React app is running on ${config.ENV} environment`);
