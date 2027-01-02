import type {DriveCommand,DriveMode} from './drive-config';
import type {DrivePadProfile} from './drive-pad-layout';
export interface ControlCard {id:string;keys:string;title:string;copy:string;command:Partial<DriveCommand>;}
export function controlGuide(profile:DrivePadProfile,mode:DriveMode){
 const prefix='LT';
 const cards:ControlCard[]=[
  {id:'A',keys:'RT + A',title:'恢复行走',copy:'站稳后接管摇杆',command:{mode:'locomotion'}},
  {id:'B',keys:`${prefix} + B`,title:'阻尼模式',copy:'有关节阻力，不主动支撑',command:{mode:'damp'}},
  {id:'X',keys:`${prefix} + X`,title:'起身复位',copy:'倒地后恢复站立',command:{recover:true}},
  {id:'Y',keys:`${prefix} + Y`,title:'零力矩',copy:'电机不出力，不保持站姿',command:{mode:'zero'}},
  {id:'stand',keys:'START ≡',title:'锁定站立',copy:'原地站稳，停止行走',command:{mode:'stand'}},
  {id:'debug',keys:'LT + RT',title:'关节实验',copy:'先阻尼，双扳机按住至 LT 满 2 秒',command:{mode:'debug'}},
 ];
 const entries:Record<DriveMode,string>={
  locomotion:'RT + A 行走；左杆移动、右杆转向。LT 连按两次低速，LB 连按两次高速。',
  stand:'START（右侧 ≡）单击切站立 / 行走；空闲时双击切踏步 / 站立。台前停稳按 A，由工作人员搬上台。',
  damp:`${prefix} + B：关节有阻力，但不主动支撑；网页以慢倒示意。${prefix} + X 起身。${'LT + RT 按住至 LT 满 2 秒'}进入关节实验。`,
  zero:`${prefix} + Y：电机不出力，不维持站姿；网页以快倒示意。${prefix} + X 起身。${'LT + RT 按住至 LT 满 2 秒'}进入关节实验。`,
  performance:'RB + A/B/X/Y 舞蹈；SELECT（左侧叠框）+ A 握手 / Y 挥手 / X 转身挥手 / B 鞠躬。双击 START（右侧 ≡）平滑结束，回到站立。',
  debug:`虚拟吊架支撑 · 暂停运动控制。十字键左右选关节，左杆上下调角度，A 确认；${'LT + A 或 X'}看诊断示范，Y 复位。${prefix} + B 退出。`,
 };
 return {cards,copy:entries[mode],heading:'标准手柄 · START / SELECT',hint:'右侧 ≡ 是 START，左侧叠框是 SELECT；LT 组合需满 2 秒'};
}
