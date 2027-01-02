import type {TestPad} from './gamepad-test-input';
export type DrivePadProfile='standard';
/** 南昌新屏：左右杆分别为轴 0/1、2/3；按钮 6/7 是 LT/RT。旧屏也上报 standard，但只有 16 键。 */
export function normalizeDrivePad(pad:TestPad,profile:DrivePadProfile):TestPad|null {
  return profile==='standard' && pad.connected && pad.mapping==='standard' &&
    pad.axes.length===4 && pad.buttons.length===17 ? pad : null;
}
