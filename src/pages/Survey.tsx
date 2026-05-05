import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Survey() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    interviewDate: new Date().toISOString().split('T')[0],
    respondentId: '',
    orgType: '大型代理/發行商',
    experienceYears: '',
    role: '美術/視覺設計',
    interviewDuration: '',
    w1_record: '',
    w2_record: '',
    a1_record: '', a1_indicator: '',
    a2_record: '', a2_indicator: '',
    a3_record: '', a3_indicator: '',
    j1_record: '', j1_indicator: '',
    j2_record: '', j2_indicator: '',
    j3_record: '', j3_indicator: '',
    f1_record: '', f1_indicator: '',
    f2_record: '', f2_indicator: '',
    f3_record: '', f3_indicator: '',
    o1_record: '', o2_record: '', o3_record: '',
    ajf_a_status: '未啟用',
    ajf_j_status: '未啟用',
    ajf_f_status: '未啟用',
    strongest_positive: '',
    strongest_negative: '',
    org_influence: '',
    new_indicators: '',
    saturation: '未飽和'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/api/interviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          experienceYears: Number(formData.experienceYears),
          interviewDuration: Number(formData.interviewDuration)
        })
      });
      if (response.ok) {
        alert('訪談紀錄已成功儲存！');
        navigate('/dashboard');
      } else {
        alert('儲存失敗，請檢查後端是否啟動');
      }
    } catch (err) {
      console.error(err);
      alert('無法連線到伺服器');
    }
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="section-title">AJF 深度訪談問卷紀錄</h1>
      <form onSubmit={handleSubmit}>
        
        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>受訪者基本資料</h2>
        <div className="grid-2">
          <div className="form-group">
            <label>受訪者代號</label>
            <input type="text" name="respondentId" value={formData.respondentId} onChange={handleChange} required placeholder="如 P01" />
          </div>
          <div className="form-group">
            <label>訪談日期</label>
            <input type="date" name="interviewDate" value={formData.interviewDate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>組織類型</label>
            <select name="orgType" value={formData.orgType} onChange={handleChange}>
              <option value="大型代理/發行商">大型代理/發行商</option>
              <option value="中型自研工作室">中型自研工作室</option>
              <option value="小型/獨立敏捷團隊">小型/獨立敏捷團隊</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div className="form-group">
            <label>主要職能</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="美術/視覺設計">美術/視覺設計</option>
              <option value="企劃/製作人">企劃/製作人</option>
              <option value="技術/程式">技術/程式</option>
              <option value="管理/高管">管理/高管</option>
              <option value="其他">其他</option>
            </select>
          </div>
          <div className="form-group">
            <label>從業年資</label>
            <input type="number" name="experienceYears" value={formData.experienceYears} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>訪談時長 (分鐘)</label>
            <input type="number" name="interviewDuration" value={formData.interviewDuration} onChange={handleChange} required />
          </div>
        </div>

        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>Part 0 - 暖身題</h2>
        <div className="form-group">
          <label>W1 簡述工作內容與角色</label>
          <textarea name="w1_record" value={formData.w1_record} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>W2 AI 對工作的具體影響</label>
          <textarea name="w2_record" value={formData.w2_record} onChange={handleChange} />
        </div>

        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>Part A - 感知覺醒 (Awareness)</h2>
        <div className="form-group">
          <label>A1 意識到專業判斷與AI輸出不同的時刻</label>
          <textarea name="a1_record" value={formData.a1_record} onChange={handleChange} />
          <select name="a1_indicator" value={formData.a1_indicator} onChange={handleChange} style={{ marginTop: '0.5rem' }}>
            <option value="">-- 選擇指標對照 --</option>
            <option value="A3+">A3+ (重新思考工作定義)</option>
            <option value="A4+">A4+ (區分輸出量與判斷品質)</option>
            <option value="A3-">A3- (以執行任務定義工作)</option>
            <option value="A4-">A4- (認為AI只讓自己變快)</option>
          </select>
        </div>
        <div className="form-group">
          <label>A2 認為AI無法複製的判斷</label>
          <textarea name="a2_record" value={formData.a2_record} onChange={handleChange} />
          <select name="a2_indicator" value={formData.a2_indicator} onChange={handleChange} style={{ marginTop: '0.5rem' }}>
            <option value="">-- 選擇指標對照 --</option>
            <option value="A1+">A1+ (說明為何需要人介入)</option>
            <option value="A2+">A2+ (具體說明AI無法複製的判斷)</option>
            <option value="A2-">A2- (泛化回答)</option>
          </select>
        </div>
        <div className="form-group">
          <label>A3 重新描述自己的工作</label>
          <textarea name="a3_record" value={formData.a3_record} onChange={handleChange} />
        </div>

        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>Part J - 判斷結構化 (Judgment)</h2>
        <div className="form-group">
          <label>J1 推翻或大幅修改AI建議的情況</label>
          <textarea name="j1_record" value={formData.j1_record} onChange={handleChange} />
          <select name="j1_indicator" value={formData.j1_indicator} onChange={handleChange} style={{ marginTop: '0.5rem' }}>
            <option value="">-- 選擇指標對照 --</option>
            <option value="J1+">J1+ (拒絕時能給出領域根據)</option>
            <option value="J3+">J3+ (區分技術正確與情境適當)</option>
            <option value="J4+">J4+ (事後能重建決策路徑)</option>
            <option value="J1-">J1- (AI產出夠好就直接用)</option>
          </select>
        </div>
        <div className="form-group">
          <label>J2 決定AI多個選項的標準</label>
          <textarea name="j2_record" value={formData.j2_record} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>J3 堅持專業判斷的例子</label>
          <textarea name="j3_record" value={formData.j3_record} onChange={handleChange} />
        </div>

        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>Part F - 職能重定位 (Functional Repositioning)</h2>
        <div className="form-group">
          <label>F1 兩年前不存在、現在由自己承擔的職能</label>
          <textarea name="f1_record" value={formData.f1_record} onChange={handleChange} />
          <select name="f1_indicator" value={formData.f1_indicator} onChange={handleChange} style={{ marginTop: '0.5rem' }}>
            <option value="">-- 選擇指標對照 --</option>
            <option value="F1+">F1+ (能描述新職能角色)</option>
            <option value="F2+">F2+ (主動重新協商工作範疇)</option>
            <option value="F1-">F1- (仍以AI可執行任務定義核心)</option>
          </select>
        </div>
        <div className="form-group">
          <label>F2 主動討論工作定義調整</label>
          <textarea name="f2_record" value={formData.f2_record} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>F3 AI再提升50%後的工作定位</label>
          <textarea name="f3_record" value={formData.f3_record} onChange={handleChange} />
        </div>

        <h2 className="section-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>訪談後研究者紀錄</h2>
        <div className="grid-2">
          <div className="form-group">
            <label>AJF A 啟用狀態</label>
            <select name="ajf_a_status" value={formData.ajf_a_status} onChange={handleChange}>
              <option value="已啟用">已啟用</option>
              <option value="部分啟用">部分啟用</option>
              <option value="未啟用">未啟用</option>
            </select>
          </div>
          <div className="form-group">
            <label>AJF J 啟用狀態</label>
            <select name="ajf_j_status" value={formData.ajf_j_status} onChange={handleChange}>
              <option value="已啟用">已啟用</option>
              <option value="部分啟用">部分啟用</option>
              <option value="未啟用">未啟用</option>
            </select>
          </div>
          <div className="form-group">
            <label>AJF F 啟用狀態</label>
            <select name="ajf_f_status" value={formData.ajf_f_status} onChange={handleChange}>
              <option value="已啟用">已啟用</option>
              <option value="部分啟用">部分啟用</option>
              <option value="未啟用">未啟用</option>
            </select>
          </div>
          <div className="form-group">
            <label>理論飽和度評估</label>
            <select name="saturation" value={formData.saturation} onChange={handleChange}>
              <option value="未飽和">未飽和 (出現新類型)</option>
              <option value="接近飽和">接近飽和</option>
              <option value="已飽和">已飽和</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>最強正向指標 (引述原話)</label>
          <textarea name="strongest_positive" value={formData.strongest_positive} onChange={handleChange} rows={2} />
        </div>
        <div className="form-group">
          <label>最強反向指標 (引述原話)</label>
          <textarea name="strongest_negative" value={formData.strongest_negative} onChange={handleChange} rows={2} />
        </div>

        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>儲存訪談紀錄</button>
      </form>
    </div>
  );
}
