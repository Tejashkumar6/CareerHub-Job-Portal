import {execFile} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {promisify} from 'node:util';
const exec=promisify(execFile);
const skills=['JavaScript','TypeScript','React','HTML','CSS','Node.js','REST APIs','SQL','Python','Java','OOP','Excel','visualization','machine learning','test cases','debugging','Linux','Git','CI/CD','cloud','networking','wireframes','prototyping','requirements','documentation','database design','security','troubleshooting','communication','mobile development','analytics','reporting','SEO','recruitment','financial analysis','visual design','typography','research','writing','computer systems','data collection','problem solving','Docker','Kubernetes','AWS','Azure','MongoDB','PostgreSQL','Figma','C++','C#','Next.js','Flask','Django','TensorFlow','PyTorch'];
function normalize(s){return s.toLowerCase().replace(/\s+/g,' ')}
function has(text,skill){const pattern=skill.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^a-z0-9])'+pattern+'(?=$|[^a-z0-9])','i').test(text)}
export function compareResume(text,description){const required=skills.filter(s=>has(normalize(description),s));const matched=required.filter(s=>has(normalize(text),s));return {score:required.length?Math.round(matched.length/required.length*100):null,matched,missing:required.filter(s=>!matched.includes(s))};}
export async function extractResume(buffer){const dir=await mkdtemp(join(tmpdir(),'careerhub-'));try{const file=join(dir,'resume.pdf');await writeFile(file,buffer,{mode:0o600});const {stdout}=await exec('pdftotext',['-layout',file,'-'],{timeout:10000,maxBuffer:1024*1024});return stdout.trim();}finally{await rm(dir,{recursive:true,force:true});}}
