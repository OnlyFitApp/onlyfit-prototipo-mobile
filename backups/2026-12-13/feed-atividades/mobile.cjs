const {chromium}=require("playwright");
(async()=>{let browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--disable-gpu','--renderer-process-limit=2']})
try{let p=await browser.newPage({viewport:{width:390,height:844}});await p.goto("file://"+process.cwd()+"/"+process.argv[2]+".html");await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'mobile.png'});for(let j=0;j<5;j++){let el=p.locator('section').nth(j);await el.evaluate(e=>e.scrollIntoView({inline:'center'})); await el.screenshot({path:'mock-'+(j+1)+'.png'})}}finally{await browser.close()}})()
