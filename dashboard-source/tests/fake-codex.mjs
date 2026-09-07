#!/usr/bin/env node
import {writeFile} from 'node:fs/promises';
const out=process.argv[process.argv.indexOf('-o')+1];
let timer;process.on('SIGTERM',()=>{clearTimeout(timer);setTimeout(()=>process.exit(1),250);});
console.log(JSON.stringify({type:'item.completed',item:{type:'web_search'}}));process.stdin.resume();process.stdin.on('end',()=>{timer=setTimeout(async()=>{await writeFile(out,JSON.stringify({payload:JSON.stringify({summary:'Test fixture',buyers:[],signals:[],exclusions:[],questions:[]})}));process.exit(0)},1000);});
