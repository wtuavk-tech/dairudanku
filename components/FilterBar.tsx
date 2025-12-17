import React from 'react';

export const FilterBar: React.FC = () => {
  return (
    <div className="bg-white p-4 rounded-sm border border-gray-200 mb-3 shadow-sm">
      <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
            
            {/* 订单号/手机号/客户名称 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">订单号/手机号/客户名称</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-2 py-1.5 w-32 focus:outline-none focus:border-blue-500 placeholder-gray-400 text-xs"
                />
            </div>

            {/* 订单来源 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">订单来源</label>
                <select className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 bg-white text-gray-600 text-xs">
                    <option value="">请选择</option>
                    <option value="wx">微信小程序</option>
                    <option value="baidu">百度推广</option>
                </select>
            </div>

            {/* 地域 */}
             <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">地域</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 placeholder-gray-400 text-xs"
                />
            </div>

            {/* 服务项目 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">服务项目</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 placeholder-gray-400 text-xs"
                />
            </div>

            {/* 状态 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">状态</label>
                <select className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 bg-white text-gray-600 text-xs">
                    <option value="">请选择</option>
                    <option value="pending">待接单</option>
                    <option value="processing">服务中</option>
                </select>
            </div>

             {/* 地址 */}
             <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">地址</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 placeholder-gray-400 text-xs"
                />
            </div>

            {/* 工作机 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">工作机</label>
                <input 
                    type="text" 
                    placeholder="请输入内容" 
                    className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 placeholder-gray-400 text-xs"
                />
            </div>

            {/* 创建时间 */}
            <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">创建时间</label>
                <div className="flex items-center border border-gray-300 rounded px-2 py-1.5 bg-white">
                  <span className="text-gray-400 mr-2 text-xs">🕒</span>
                  <input type="text" placeholder="开始日期" className="w-20 text-xs focus:outline-none placeholder-gray-400" />
                  <span className="mx-2 text-gray-400">-</span>
                  <input type="text" placeholder="结束日期" className="w-20 text-xs focus:outline-none placeholder-gray-400" />
                </div>
            </div>

             {/* 是否刷单 */}
             <div className="flex items-center gap-2">
                <label className="whitespace-nowrap font-medium">是否刷单</label>
                <select className="border border-gray-300 rounded px-2 py-1.5 w-24 focus:outline-none focus:border-blue-500 bg-white text-gray-600 text-xs">
                    <option value="">请选择</option>
                    <option value="yes">是</option>
                    <option value="no">否</option>
                </select>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 ml-2">
                <button className="bg-[#1890FF] hover:bg-[#096DD9] text-white px-3 py-1.5 rounded flex items-center justify-center transition-colors text-xs whitespace-nowrap shadow-sm">
                    搜索
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 px-3 py-1.5 rounded flex items-center justify-center transition-colors text-xs whitespace-nowrap shadow-sm">
                    重置
                </button>
            </div>
      </div>
    </div>
  );
};