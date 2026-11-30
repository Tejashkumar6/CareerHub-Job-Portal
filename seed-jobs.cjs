const Database = require('better-sqlite3');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, 'data', 'portal.db');
if (!fs.existsSync(file)) throw new Error('Database not found. Start the portal once and put this script in the job-portal folder.');
const db = new Database(file, {fileMustExist:true});
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 5000');
const employers = db.prepare("SELECT id,name,email FROM users WHERE role='employer' ORDER BY id").all();
const email = process.argv[2];
const owner = email ? employers.find(e=>e.email===email.toLowerCase()) : employers.length===1 ? employers[0] : null;
if (!owner) { console.log('Choose an existing employer email from the list below and run node seed-jobs.cjs YOUR_EMAIL'); console.table(employers); db.close(); process.exit(1); }
const roles = [
['Software Developer','JavaScript, Git and problem solving'],['Frontend Developer','React, HTML and CSS'],['Backend Developer','Node.js and REST APIs'],['Full Stack Developer','React, Node.js and SQL'],['Python Developer','Python and SQL'],['Java Developer','Java and OOP'],['Data Analyst','Excel, SQL and visualization'],['ML Engineer','Python and machine learning'],['QA Engineer','Test cases and debugging'],['DevOps Engineer','Linux, Git and CI/CD'],['Cloud Engineer','Cloud fundamentals and networking'],['UI/UX Designer','Wireframes and prototyping'],['Business Analyst','Requirements and documentation'],['Database Developer','SQL and database design'],['Cybersecurity Analyst','Networking and security basics'],['Technical Support Engineer','Troubleshooting and communication'],['Mobile App Developer','Mobile development fundamentals'],['Product Analyst','Analytics and reporting'],['Digital Marketing Associate','SEO and analytics'],['HR Associate','Recruitment and communication'],['Finance Analyst','Excel and financial analysis'],['Graphic Designer','Visual design and typography'],['Content Writer','Research and writing'],['IT Support Associate','Computer systems and networking'],['Research Assistant','Research and data collection']];
const companies=['Demo Nova Labs','Demo Pixel Works','Demo Horizon Systems','Demo BrightByte','Demo Cedar Tech','Demo Orbit Analytics','Demo Maple Digital','Demo BluePeak','Demo Riverstone','Demo Atlas Solutions'];
const cities=['Bangalore','Hyderabad','Pune','Mumbai','Chennai','Delhi','Remote'];
const types=['Full-time','Part-time','Internship','Remote'];
const find=db.prepare('SELECT id FROM jobs WHERE owner=? AND title=? AND company=? AND location=? AND type=? AND description=?');
const insert=db.prepare('INSERT INTO jobs(owner,title,company,location,type,salary,description) VALUES(?,?,?,?,?,?,?)');
const seed=db.transaction(()=>{let added=0;for(let i=0;i<50;i++){const [role,skills]=roles[i%25];const type=types[i%4];const title= i<25 ? role : 'Junior '+role;const company=companies[i%10];const location=type==='Remote'?'Remote':cities[i%6];const salary=type==='Internship'?`₹${10+i%11}k/month`:type==='Part-time'?`₹${15+i%10}k/month`:`₹${3+i%6}–${5+i%6} LPA`;const desc=`[DEMO VACANCY — not a real job opening] ${title}. Skills: ${skills}. Experience: ${i<25?'0–2 years':'Freshers welcome'}. Apply with a sample PDF resume.`;if(!find.get(owner.id,title,company,location,type,desc)){insert.run(owner.id,title,company,location,type,salary,desc);added++;}}return added;});
try {console.log(`Added ${seed()} demo vacancies for ${owner.email}. Existing records preserved.`);} finally {db.close();}
