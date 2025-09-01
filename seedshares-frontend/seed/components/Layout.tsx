import React, { ReactNode } from 'react';
import Navbar from './Navbar';
interface LayoutProps {
  children: ReactNode;  // Explicitly type 'children' as 'ReactNode'
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* <Navbar /> */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;
