const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createRequire}=require('node:module'),r=createRequire(path.resolve('demos/g1/package.json'));
require.extensions['.ts']=(m,f)=>m._compile(r('esbuild').transformSync(fs.readFileSync(f,'utf8'),{loader:'ts',format:'cjs'}).code,f);
const {DriveInput,DriveActivationInput}=require('../demos/g1/src/drive-input.ts');
const pad=()=>({id:'Xbox Wireless Controller',index:0,mapping:'standard',connected:true,axes:[.005,-.004,0,0],buttons:Array.from({length:16},(_,i)=>({pressed:i===6||i===7,value:i===6?.503:i===7?.502:0}))});
const press=(p,i,value=1)=>{p.buttons[i]={pressed:value>.5,value};};
test('old screen is rejected on both startup paths including stale settings',()=>{
 for(const profile of ['standard','exhibition-android']){
  const p=pad(),input=new DriveInput(()=>0,profile),activation=new DriveActivationInput(profile);
  assert.equal(input.arm(p),false);press(p,0);assert.equal(activation.read([p],true,true),false);
 }
});
test('channel change stops active driving, even if the device name does not change',()=>{
 const p=pad(),i=new DriveInput();p.buttons=Array.from({length:17},()=>({pressed:false,value:0}));
 assert(i.arm(p));assert(i.read([p],true).ready);p.buttons.pop();assert.equal(i.read([p],true).status,'unsupported');assert(!i.active);
});
test('standard desktop layout stays the default on the new screen',()=>{
 const p=pad();p.id='Desktop';p.buttons=Array.from({length:17},()=>({pressed:false,value:0}));p.axes=[0,0,0,0];const i=new DriveInput();assert(i.arm(p));assert(i.read([p],true).ready);p.axes[2]=1;press(p,2);const c=i.read([p],true).command;assert.equal(c.turn,-1);assert(c.invite);
});
