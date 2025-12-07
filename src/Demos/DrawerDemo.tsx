import React from "react";
import Drawer from "../components/Drawer/Drawer";

const DrawerDemo: React.FC = () => {
  return (
    <div className="p-4 bg-white min-h-screen flex flex-col items-center gap-4">
      <h2 className="text-xl font-medium text-gray-900 tracking-tighter">Drawer Demo</h2>
      <div className="relative">
        <Drawer variant="primary" direction="left">
          <div className="p-2">
            <h3 className="text-base font-medium tracking-tighter">Left Drawer</h3>
            <p className="text-gray-600">Content goes here...</p>
          </div>
        </Drawer>
        <Drawer variant="success" direction="right">
          <div className="p-2">
            <h3 className="text-base font-medium tracking-tighter">Right Drawer</h3>
            <p className="text-gray-600">Content goes here...</p>
          </div>
        </Drawer>
        <Drawer variant="warning" direction="top">
          <div className="p-2">
            <h3 className="text-base font-medium tracking-tighter">Top Drawer</h3>
            <p className="text-gray-600">Content goes here...</p>
          </div>
        </Drawer>
        <Drawer variant="danger" direction="bottom">
          <div className="p-2">
            <h3 className="text-base font-medium tracking-tighter">Bottom Drawer</h3>
            <p className="text-gray-600">Content goes here...</p>
          </div>
        </Drawer>
      </div>
    </div>
  );
};

export default DrawerDemo;
