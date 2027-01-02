const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs');
const esbuild=require('node:module').createRequire(require('node:path').resolve(__dirname,'../demos/g1/package.json'))('esbuild');
require.extensions['.ts']=(m,f)=>m._compile(esbuild.transformSync(fs.readFileSync(f,'utf8'),{loader:'ts',format:'cjs'}).code,f);
const {DriveInput,DriveActivationInput}=require('../demos/g1/src/drive-input.ts');
const pad=()=>({id:'Microsoft X-Box 360 pad (STANDARD GAMEPAD Vendor: 045e Product: 028e)',connected:true,index:0,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))});
test('reject legacy 16-button layout even when advertised as standard',()=>{
 const old=pad();old.id='Xbox Wireless Controller';old.buttons.pop();old.buttons[6].value=old.buttons[7].value=.5;
 assert.equal(new DriveInput().arm(old),false);
 old.buttons[0].pressed=true;assert.equal(new DriveActivationInput().read([old],true,true),false);
 assert.equal(new DriveInput().arm({...pad(),mapping:''}),false);
});
test('new screen: four separate axes, triggers never turn, SELECT and START at 8 and 9',()=>{
 const p=pad(),input=new DriveInput(),start=new DriveActivationInput();p.buttons[9].pressed=true;
 assert.ok(start.read([p],true,true));p.buttons[9].pressed=false;assert.ok(input.arm(p));
 const read=()=>input.read([p],true);assert.ok(read().ready);
 p.axes=[1,-1,1,-1];const {strafe,forward,turn,look}=read().command;assert.deepEqual([strafe,forward,turn,look],[1,1,-1,1]);
 p.axes.fill(0);p.buttons[6].value=.8;p.buttons[7].value=.9;const frame=read();assert.equal(frame.command.turn,0);assert.equal(frame.command.look,0);assert.equal(frame.triggers.left,.8);assert.equal(frame.triggers.right,.9);
 p.buttons[6].value=p.buttons[7].value=0;read();p.buttons[8].pressed=p.buttons[1].pressed=true;assert.equal(read().command.actionTrigger,'bow');
});
