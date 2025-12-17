import React from 'react';
import { OrderEntry } from '../types';

interface TableProps {
  data: OrderEntry[];
}

export const Table: React.FC<TableProps> = ({ data }) => {
    return (
      <div className="bg-white rounded-sm shadow-sm border border-gray-200 min-h-[500px] flex flex-col">
        <div className="overflow-x-auto flex-1 pb-4 w-full">
          <table className="min-w-[1800px] divide-y divide-gray-200 text-xs text-gray-600">
            <thead className="bg-[#f7f8fa]">
              <tr>
                <th className="px-3 py-3 text-center font-medium whitespace-nowrap border-r border-gray-100 w-12">序号</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">订单号</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">创建时间</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">手机号码</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">项目</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">状态</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">地域</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100 max-w-xs truncate">地址</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100 max-w-xs truncate">详情简述</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">订单来源</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">工作机</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">客户名称</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">客户备注</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">是否刷单</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">取消原因</th>
                <th className="px-3 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">取消详情</th>
                <th className="px-3 py-3 text-center font-medium whitespace-nowrap w-20 sticky right-0 bg-[#f7f8fa] shadow-l">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.length > 0 ? (
                data.map((row, index) => (
                  <tr key={row.id} className={`${index % 2 !== 0 ? 'bg-[#e6f7ff]' : 'bg-white'} hover:bg-blue-50 transition-colors`}>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap text-center">{row.id}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.orderNo}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.creationTime}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.mobile}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.project}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                            row.status === '服务中' ? 'bg-green-100 text-green-700' :
                            row.status === '已取消' ? 'bg-gray-100 text-gray-500' :
                            'bg-blue-100 text-blue-700'
                        }`}>
                            {row.status}
                        </span>
                    </td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.region}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap max-w-xs truncate" title={row.address}>{row.address}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap max-w-xs truncate" title={row.detailSummary}>{row.detailSummary}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.source}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.workerMobile}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.customerName}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.customerRemark}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.isScalping}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.cancelReason}</td>
                    <td className="px-3 py-2 border-r border-gray-100 whitespace-nowrap">{row.cancelDetail}</td>
                    <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-inherit shadow-l">
                        <button className="text-[#1890FF] hover:text-[#096DD9] text-xs">查看</button>
                    </td>
                  </tr>
                ))
              ) : (
                  <tr>
                      <td colSpan={17} className="h-96 text-center">
                          <div className="flex flex-col items-center justify-center h-full text-gray-400">
                              <span>暂无数据</span>
                          </div>
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
};