import type { FC, PropsWithChildren } from 'react';
import { AppAsider } from '../AppAsider';
import { cn } from '@/lib/utils';

type Props = {
    className?: string;
};

const AppLayout: FC<PropsWithChildren<Props>> = ({ children, className }) => {
    return (
        <div className={cn('min-h-screen flex overflow-hidden', className)}>
            <AppAsider />
            <main className="flex flex-1 flex-col">
                <header className="bg-gray-800 p-4 text-white">
                    <h1 className="text-2xl">Welcome to Nike Content Hub</h1>
                </header>
                <section className="flex-1 p-4">
                    {children}
                </section>
            </main>
        </div>
    );
};

export { AppLayout };
