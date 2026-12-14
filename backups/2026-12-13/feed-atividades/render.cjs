const {chromium}=require("playwright");
(async()=>{let browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--disable-gpu','--renderer-process-limit=2']})
try{let p=await browser.newPage({viewport:{width:1772,height:760}});await p.goto("file://"+process.cwd()+"/"+process.argv[2]+".html");await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[2]+".png",fullPage:true})}finally{await browser.close()}})()
