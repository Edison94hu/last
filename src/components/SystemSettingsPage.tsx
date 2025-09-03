import { useState } from "react";
import { 
  ChevronDown,
  Check,
  Key,
  Shield,
  Globe,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

import { Label } from "./ui/label";

type ReportMode = "realtime" | "scheduled" | "manual";

interface SystemSettings {
  province: string;
  reportMode: ReportMode;
  scheduledHours: number;
  printStandard: string;
  apiToken: string;
  lastReportTime: string;
}

export function SystemSettingsPage() {
  const [settings, setSettings] = useState<SystemSettings>({
    province: "浙江省",
    reportMode: "realtime",
    scheduledHours: 6,
    printStandard: "浙江省规范",
    apiToken: "",
    lastReportTime: "2025-09-03 14:30:25"
  });

  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [testResult, setTestResult] = useState<"success" | "error" | null>(null);

  // 省份选项
  const provinces = [
    "浙江省",
    "江苏省", 
    "广东省",
    "上海市",
    "北京市",
    "山东省",
    "河南省",
    "四川省",
    "湖北省",
    "福建省"
  ];

  // 打印规范选项
  const printStandards = [
    "浙江省规范",
    "江苏省规范",
    "广东省规范",
    "上海市规范",
    "北京市规范",
    "国家标准规范"
  ];

  // 上报模式选项
  const reportModeOptions = [
    { value: "realtime", label: "实时上报", description: "数据产生时立即上报" },
    { value: "scheduled", label: "定时上报", description: "按设定时间间隔定时上报" },
    { value: "manual", label: "手动上报", description: "手动触发数据上报" }
  ];

  // 时间间隔选项（小时）
  const hourOptions = Array.from({ length: 24 }, (_, i) => i + 1);

  const handleProvinceChange = (value: string) => {
    setSettings(prev => ({ ...prev, province: value }));
  };

  const handleReportModeChange = (value: ReportMode) => {
    setSettings(prev => ({ ...prev, reportMode: value }));
  };

  const handleScheduledHoursChange = (value: string) => {
    const hours = parseInt(value);
    if (!isNaN(hours) && hours > 0 && hours <= 24) {
      setSettings(prev => ({ ...prev, scheduledHours: hours }));
    }
  };

  const handlePrintStandardChange = (value: string) => {
    setSettings(prev => ({ ...prev, printStandard: value }));
  };

  const handleApiTokenChange = (value: string) => {
    setSettings(prev => ({ ...prev, apiToken: value }));
    // 当API Token发生变化时，清除之前的测试结果
    if (testResult) {
      setTestResult(null);
    }
  };

  const handleTestConnection = async () => {
    if (!settings.apiToken.trim()) {
      setTestResult("error");
      return;
    }

    setIsTestingConnection(true);
    setTestResult(null);

    // 模拟API测试
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 模拟成功/失败
      const isSuccess = Math.random() > 0.3; // 70%成功率
      setTestResult(isSuccess ? "success" : "error");
    } catch {
      setTestResult("error");
    } finally {
      setIsTestingConnection(false);
    }
  };

  const handleSaveSettings = () => {
    // 模拟保存设置
    console.log("Saving settings:", settings);
    alert("设置保存成功！");
  };

  const handleCancel = () => {
    // 重置到初始状态或从服务器重新加载
    console.log("取消设置更改");
  };

  return (
    <div className="h-full bg-[#FAFAF7] p-6 overflow-hidden">
      <div className="h-full">
        {/* 系统设置主卡片 */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] h-full overflow-hidden" style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)" }}>
          {/* 主要内容区域 */}
          <div className="flex-1 p-6 space-y-8 overflow-y-auto">
            {/* 数据上报配置区块 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#E3F2FD] rounded-lg flex items-center justify-center">
                  <Globe className="w-4 h-4 text-[var(--color-industrial-blue)]" />
                </div>
                <h2 className="text-lg font-semibold text-[#333333]">数据上报配置</h2>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* 省份地区选择 */}
                <div className="space-y-3">
                  <Label className="text-sm text-[#7A7A7A]">省份地区</Label>
                  <Select value={settings.province} onValueChange={handleProvinceChange}>
                    <SelectTrigger className="h-12 bg-white border-[#EAEAEA] hover:border-[var(--color-industrial-blue)] focus:border-[var(--color-industrial-blue)] rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {provinces.map((province) => (
                        <SelectItem key={province} value={province}>
                          {province}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* 上报模式选择 */}
                <div className="space-y-3">
                  <Label className="text-sm text-[#7A7A7A]">上报模式</Label>
                  <Select value={settings.reportMode} onValueChange={handleReportModeChange}>
                    <SelectTrigger className="h-12 bg-white border-[#EAEAEA] hover:border-[var(--color-industrial-blue)] focus:border-[var(--color-industrial-blue)] rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportModeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{option.label}</span>
                            <span className="text-xs text-[#7A7A7A]">{option.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {/* 当前状态显示 */}
                  <div className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full ${
                      settings.reportMode === "realtime" ? "bg-[var(--color-safety-green)]" :
                      settings.reportMode === "scheduled" ? "bg-[var(--color-industrial-blue)]" :
                      "bg-[#FFA500]"
                    }`} />
                    <span className="text-[#666666]">
                      当前状态：{reportModeOptions.find(opt => opt.value === settings.reportMode)?.label}
                      {settings.reportMode === "scheduled" && ` (每${settings.scheduledHours}小时)`}
                    </span>
                  </div>
                </div>
              </div>

              {/* 定时上报时间间隔设置 */}
              {settings.reportMode === "scheduled" && (
                <div className="bg-[#F8F9FA] border border-[#EAEAEA] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-4 h-4 text-[var(--color-industrial-blue)]" />
                    <h3 className="font-medium text-[#333333]">定时上报配置</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label className="text-sm text-[#7A7A7A]">上报间隔（小时）</Label>
                      <Select value={settings.scheduledHours.toString()} onValueChange={handleScheduledHoursChange}>
                        <SelectTrigger className="h-10 bg-white border-[#EAEAEA] hover:border-[var(--color-industrial-blue)] focus:border-[var(--color-industrial-blue)] rounded-lg">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {hourOptions.map((hour) => (
                            <SelectItem key={hour} value={hour.toString()}>
                              {hour} 小时
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-3">
                      <Label className="text-sm text-[#7A7A7A]">下次上报预计时间</Label>
                      <div className="h-10 bg-white border border-[#EAEAEA] rounded-lg px-3 flex items-center">
                        <span className="text-sm text-[#666666]">
                          {(() => {
                            const now = new Date();
                            const nextReport = new Date(now.getTime() + settings.scheduledHours * 60 * 60 * 1000);
                            return nextReport.toLocaleString('zh-CN', {
                              month: '2-digit',
                              day: '2-digit', 
                              hour: '2-digit',
                              minute: '2-digit'
                            });
                          })()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 打印规范选择区块 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#E8F5E8] rounded-lg flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[var(--color-safety-green)]" />
                </div>
                <h2 className="text-lg font-semibold text-[#333333]">打印规范选择</h2>
              </div>

              <div className="grid grid-cols-1 gap-6 max-w-md">
                <div className="space-y-3">
                  <Label className="text-sm text-[#7A7A7A]">打印规范</Label>
                  <Select value={settings.printStandard} onValueChange={handlePrintStandardChange}>
                    <SelectTrigger className="h-12 bg-white border-[#EAEAEA] hover:border-[var(--color-industrial-blue)] focus:border-[var(--color-industrial-blue)] rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {printStandards.map((standard) => (
                        <SelectItem key={standard} value={standard}>
                          {standard}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* API设置区块 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#FFF3E0] rounded-lg flex items-center justify-center">
                  <Key className="w-4 h-4 text-[#FF9800]" />
                </div>
                <h2 className="text-lg font-semibold text-[#333333]">API 设置</h2>
                
                {/* API状态显示 */}
                <div className="ml-auto flex items-center gap-2">
                  {testResult === "success" && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-safety-green)]/10 border border-[var(--color-safety-green)]/20 rounded-full">
                      <CheckCircle className="w-3.5 h-3.5 text-[var(--color-safety-green)]" />
                      <span className="text-xs font-medium text-[var(--color-safety-green)]">连接正常</span>
                    </div>
                  )}
                  
                  {testResult === "error" && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-warning-red)]/10 border border-[var(--color-warning-red)]/20 rounded-full">
                      <XCircle className="w-3.5 h-3.5 text-[var(--color-warning-red)]" />
                      <span className="text-xs font-medium text-[var(--color-warning-red)]">连接异常</span>
                    </div>
                  )}
                  
                  {!testResult && settings.apiToken.trim() && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#7A7A7A]/10 border border-[#7A7A7A]/20 rounded-full">
                      <AlertCircle className="w-3.5 h-3.5 text-[#7A7A7A]" />
                      <span className="text-xs font-medium text-[#7A7A7A]">未验证</span>
                    </div>
                  )}
                  
                  {!testResult && !settings.apiToken.trim() && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#7A7A7A]/10 border border-[#7A7A7A]/20 rounded-full">
                      <Key className="w-3.5 h-3.5 text-[#7A7A7A]" />
                      <span className="text-xs font-medium text-[#7A7A7A]">未配置</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <Label className="text-sm text-[#7A7A7A]">API Token</Label>
                  <div className="flex gap-3">
                    <Input
                      type="password"
                      value={settings.apiToken}
                      onChange={(e) => handleApiTokenChange(e.target.value)}
                      placeholder="请输入 API Token"
                      className="flex-1 h-12 bg-white border-[#EAEAEA] hover:border-[var(--color-industrial-blue)] focus:border-[var(--color-industrial-blue)] rounded-xl"
                    />
                    <Button
                      onClick={handleTestConnection}
                      disabled={!settings.apiToken.trim() || isTestingConnection}
                      variant="outline"
                      className={`h-12 px-6 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-600 hover:text-white hover:border-gray-600 ${
                        isTestingConnection ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      {isTestingConnection ? "测试中..." : "测试连接"}
                    </Button>
                  </div>
                </div>

                {/* 测试结果显示 */}
                {testResult && (
                  <div className={`flex items-center gap-2 text-sm ${
                    testResult === "success" 
                      ? "text-[var(--color-safety-green)]" 
                      : "text-[var(--color-warning-red)]"
                  }`}>
                    <Check className={`w-4 h-4 ${testResult === "success" ? "" : "hidden"}`} />
                    <span>
                      {testResult === "success" 
                        ? "API 连接测试成功" 
                        : "API 连接测试失败，请检查 Token 是否正确"
                      }
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* 最后上报时间区块 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-[#F3E5F5] rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#9C27B0]" />
                </div>
                <h2 className="text-lg font-semibold text-[#333333]">最后上报时间</h2>
              </div>

              <div className="space-y-3">
                <Label className="text-sm text-[#7A7A7A]">最近一次上报时间戳</Label>
                <div className="bg-[#F8F9FA] border border-[#EAEAEA] rounded-xl p-3">
                  <span className="text-sm text-[#666666] font-mono">{settings.lastReportTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 底部操作按钮 */}
          <div className="p-6 border-t border-[#EAEAEA] bg-[#FAFAF7]">
            <div className="flex justify-end gap-4">
              <Button
                onClick={handleCancel}
                variant="outline"
                className="h-12 px-8 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-600 hover:text-white hover:border-gray-600"
              >
                取消
              </Button>
              <Button
                onClick={handleSaveSettings}
                className="h-12 px-8 bg-[var(--color-industrial-blue)] hover:bg-[var(--color-industrial-blue-dark)] text-white rounded-xl"
              >
                保存设置
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}