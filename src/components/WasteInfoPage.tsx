import { useState } from "react";
import { 
  Edit,
  Trash2,
  Plus,
  ChevronDown,
  FileText,
  Database
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { Checkbox } from "./ui/checkbox";

interface WasteRecord {
  id: string;
  name: string;
  category: string;
  code: string;
  state: "固态" | "液态" | "气态";
  wasteId: string;
  facilityCode: string;
  wasteCode: string;
  mainComponent: string;
  harmfulComponent: string;
  preventiveMeasures: string;
  dangerousCharacteristics: string[];
}

export function WasteInfoPage() {
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Mock waste records data
  const [wasteRecords, setWasteRecords] = useState<WasteRecord[]>([
    {
      id: "1",
      name: "废矿物油",
      category: "HW08",
      code: "DW001",
      state: "液态",
      wasteId: "WID-001",
      facilityCode: "FC-001",
      wasteCode: "900-041-49",
      mainComponent: "矿物油类",
      harmfulComponent: "重金属、有机化合物",
      preventiveMeasures: "密闭储存，避免泄漏，远离火源",
      dangerousCharacteristics: ["易燃", "毒性", "腐蚀性"]
    },
    {
      id: "2",
      name: "废酸液",
      category: "HW34",
      code: "DW002",
      state: "液态",
      wasteId: "WID-002",
      facilityCode: "FC-002",
      wasteCode: "900-300-34",
      mainComponent: "硫酸、盐酸",
      harmfulComponent: "强酸性物质",
      preventiveMeasures: "防腐容器储存，避免与碱性物质接触",
      dangerousCharacteristics: ["腐蚀性"]
    },
    {
      id: "3",
      name: "含铜废料",
      category: "HW22",
      code: "DW003",
      state: "固态",
      wasteId: "WID-003",
      facilityCode: "FC-003",
      wasteCode: "397-004-22",
      mainComponent: "铜及其化合物",
      harmfulComponent: "重金属铜离子",
      preventiveMeasures: "防水防潮，分类储存",
      dangerousCharacteristics: ["毒性"]
    }
  ]);

  // Form state
  const [formData, setFormData] = useState<WasteRecord>({
    id: "",
    name: "",
    category: "",
    code: "",
    state: "固态",
    wasteId: "",
    facilityCode: "",
    wasteCode: "",
    mainComponent: "",
    harmfulComponent: "",
    preventiveMeasures: "",
    dangerousCharacteristics: []
  });



  const handleRecordSelect = (record: WasteRecord) => {
    setSelectedRecordId(record.id);
    setFormData(record);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setSelectedRecordId(null);
    setFormData({
      id: `new-${Date.now()}`,
      name: "",
      category: "",
      code: "",
      state: "固态",
      wasteId: "",
      facilityCode: "",
      wasteCode: "",
      mainComponent: "",
      harmfulComponent: "",
      preventiveMeasures: "",
      dangerousCharacteristics: []
    });
    setIsEditing(true); // Set to true to show the form
  };

  const handleDeleteRecord = (id: string) => {
    setWasteRecords(prev => prev.filter(record => record.id !== id));
    if (selectedRecordId === id) {
      setSelectedRecordId(null);
      setIsEditing(false);
      setFormData({
        id: "",
        name: "",
        category: "",
        code: "",
        state: "固态",
        wasteId: "",
        facilityCode: "",
        wasteCode: "",
        mainComponent: "",
        harmfulComponent: "",
        preventiveMeasures: "",
        dangerousCharacteristics: []
      });
    }
  };

  const handleSave = () => {
    if (isEditing && selectedRecordId) {
      // Update existing record
      setWasteRecords(prev => prev.map(record => 
        record.id === selectedRecordId ? formData : record
      ));
    } else {
      // Add new record
      setWasteRecords(prev => [...prev, formData]);
    }
    
    // Reset to placeholder state
    setSelectedRecordId(null);
    setIsEditing(false);
    setFormData({
      id: "",
      name: "",
      category: "",
      code: "",
      state: "固态",
      wasteId: "",
      facilityCode: "",
      wasteCode: "",
      mainComponent: "",
      harmfulComponent: "",
      preventiveMeasures: "",
      dangerousCharacteristics: []
    });
  };

  const handleCancel = () => {
    if (selectedRecordId) {
      const originalRecord = wasteRecords.find(r => r.id === selectedRecordId);
      if (originalRecord) {
        setFormData(originalRecord);
      }
    } else {
      // Clear form and exit editing mode
      setSelectedRecordId(null);
      setIsEditing(false);
      setFormData({
        id: "",
        name: "",
        category: "",
        code: "",
        state: "固态",
        wasteId: "",
        facilityCode: "",
        wasteCode: "",
        mainComponent: "",
        harmfulComponent: "",
        preventiveMeasures: "",
        dangerousCharacteristics: []
      });
    }
  };

  const handleInputChange = (field: keyof WasteRecord, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle dangerous characteristics checkbox changes
  const handleDangerousCharacteristicsChange = (characteristic: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      dangerousCharacteristics: checked 
        ? [...prev.dangerousCharacteristics, characteristic]
        : prev.dangerousCharacteristics.filter(c => c !== characteristic)
    }));
  };

  // Define dangerous characteristics options
  const dangerousCharacteristicsOptions = ["易燃", "腐蚀性", "毒性", "反应性"];

  return (
    <div className="flex-1 bg-[#FAFAF7] p-6 overflow-auto">
      {/* Main Content - Dual Column Layout */}
      <div className="grid grid-cols-2 gap-6 h-[600px]">
        {/* Left Column - Waste Records List */}
        <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)] p-6 overflow-hidden" style={{ borderRadius: '16px' }}>
          <div className="mb-6">
            <h3 className="text-lg font-medium text-[#333333]">危废信息记录列表</h3>
          </div>

          {/* Waste Records List */}
          <div className="space-y-3 overflow-y-auto" style={{ maxHeight: '480px' }}>
            {wasteRecords.map((record, index) => (
              <div key={record.id}>
                <div 
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 hover:border-[var(--color-industrial-blue-light)] ${
                    selectedRecordId === record.id 
                      ? 'border-[var(--color-industrial-blue)] bg-blue-50' 
                      : 'border-[#e0e0e0] bg-white hover:bg-gray-50'
                  }`}
                  onClick={() => handleRecordSelect(record)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h4 className="font-medium text-[#333333]">{record.name}</h4>
                      <span className="px-2 py-1 bg-[var(--color-industrial-blue)] text-white text-xs rounded">{record.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRecordSelect(record);
                        }}
                        className="p-1 text-[#888888] hover:text-[var(--color-industrial-blue)] transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="p-1 text-[#888888] hover:text-[var(--color-warning-red)] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-white">
                          <AlertDialogHeader>
                            <AlertDialogTitle>确认删除</AlertDialogTitle>
                            <AlertDialogDescription>
                              确定要删除危废记录 "{record.name}" 吗？此操作无法撤销。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-[#888888] text-[#888888]">取消</AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleDeleteRecord(record.id)}
                              className="bg-[var(--color-warning-red)] hover:bg-red-600 text-white"
                            >
                              确认删除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[#666666]">
                    <span>编号: {record.code}</span>
                    <span>形态: {record.state}</span>
                  </div>
                </div>
                {index < wasteRecords.length - 1 && (
                  <div className="h-px bg-[#f0f0f0] mx-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Waste Information Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)] p-6 overflow-hidden" style={{ borderRadius: '16px' }}>
          {(selectedRecordId || isEditing) ? (
            // Show form when editing or record selected
            <>
              <h3 className="text-lg font-medium text-[#333333] mb-6">
                {selectedRecordId ? '编辑危废信息' : '新增危废信息'}
              </h3>
              
              <div className="space-y-6 overflow-y-auto" style={{ maxHeight: '480px' }}>
                {/* 基础信息 */}
                <div>
                  <h4 className="text-sm font-medium text-[#666666] mb-4">基础信息</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">危废 ID</label>
                      <Input
                        value={formData.wasteId}
                        onChange={(e) => handleInputChange('wasteId', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="请输入危废ID"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">设施代码</label>
                      <Input
                        value={formData.facilityCode}
                        onChange={(e) => handleInputChange('facilityCode', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="请输入设施代码"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">危废名称</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="请输入危废名称"
                      />
                    </div>
                  </div>
                </div>

                {/* 分类信息 */}
                <div>
                  <h4 className="text-sm font-medium text-[#666666] mb-4">分类信息</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">危废类别</label>
                      <Input
                        value={formData.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="例：HW08"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">危废代码</label>
                      <Input
                        value={formData.wasteCode}
                        onChange={(e) => handleInputChange('wasteCode', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="例：900-041-49"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">危废形态</label>
                      <Select
                        value={formData.state}
                        onValueChange={(value) => handleInputChange('state', value)}
                      >
                        <SelectTrigger className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white">
                          <SelectValue placeholder="请选择危废形态" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="固态">固态</SelectItem>
                          <SelectItem value="液态">液态</SelectItem>
                          <SelectItem value="气态">气态</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* 成分信息 */}
                <div>
                  <h4 className="text-sm font-medium text-[#666666] mb-4">成分信息</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">主要成分</label>
                      <Input
                        value={formData.mainComponent}
                        onChange={(e) => handleInputChange('mainComponent', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="请输入主要成分"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">有害成分</label>
                      <Input
                        value={formData.harmfulComponent}
                        onChange={(e) => handleInputChange('harmfulComponent', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white"
                        placeholder="请输入有害成分"
                      />
                    </div>
                  </div>
                </div>

                {/* 安全信息 */}
                <div>
                  <h4 className="text-sm font-medium text-[#666666] mb-4">安全信息</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#888888] mb-2">预防措施</label>
                      <Textarea
                        value={formData.preventiveMeasures}
                        onChange={(e) => handleInputChange('preventiveMeasures', e.target.value)}
                        className="border-[#e0e0e0] focus:border-[var(--color-industrial-blue)] bg-white resize-none"
                        rows={3}
                        placeholder="请输入预防措施"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#888888] mb-3">危险特性</label>
                      <div className="grid grid-cols-2 gap-3">
                        {dangerousCharacteristicsOptions.map((option) => (
                          <div key={option} className="flex items-center space-x-2">
                            <Checkbox
                              id={`dangerous-${option}`}
                              checked={formData.dangerousCharacteristics.includes(option)}
                              onCheckedChange={(checked) => 
                                handleDangerousCharacteristicsChange(option, checked as boolean)
                              }
                              className="border-[#e0e0e0] data-[state=checked]:bg-[var(--color-industrial-blue)] data-[state=checked]:border-[var(--color-industrial-blue)]"
                            />
                            <label 
                              htmlFor={`dangerous-${option}`}
                              className="text-sm text-[#333333] cursor-pointer"
                            >
                              {option}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-[var(--color-industrial-blue)] hover:bg-[var(--color-industrial-blue-dark)] text-white rounded-xl py-2 transition-all duration-200"
                  >
                    保存
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="flex-1 border-[#888888] text-[#888888] hover:border-[#666666] hover:text-[#666666] rounded-xl py-2 transition-all duration-200"
                  >
                    取消
                  </Button>
                </div>
              </div>
            </>
          ) : (
            // Show placeholder when no record selected and not editing
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="mb-8">
                <div className="relative w-24 h-24 mx-auto mb-6">
                  {/* Background circle with gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] rounded-full opacity-80" />
                  {/* Icon container */}
                  <div className="relative flex items-center justify-center w-full h-full">
                    <Database className="w-12 h-12 text-[#64748b]" />
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[var(--color-industrial-blue)] rounded-full flex items-center justify-center">
                    <FileText className="w-3 h-3 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl font-medium text-[#475569] mb-3">危废信息录入系统</h3>
                <p className="text-[#64748b] mb-2 max-w-xs mx-auto leading-relaxed">
                  管理和录入工业危废物品的详细信息
                </p>
                <p className="text-sm text-[#94a3b8] max-w-xs mx-auto leading-relaxed">
                  包括基础信息、分类信息、成分信息和安全预防措施
                </p>
              </div>
              
              <div className="space-y-3 text-sm text-[#64748b]">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-[var(--color-industrial-blue)] rounded-full opacity-60" />
                  <span>选择左侧列表中的记录进行编辑</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-[var(--color-safety-green)] rounded-full opacity-60" />
                  <span>点击"添加"按钮创建新的危废记录</span>
                </div>
              </div>
              
              {/* Call to action */}
              <div className="mt-8">
                <Button
                  onClick={handleAddNew}
                  className="bg-[var(--color-industrial-blue)] hover:bg-[var(--color-industrial-blue-dark)] text-white px-6 py-2 rounded-xl transition-all duration-200 shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  开始录入
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}