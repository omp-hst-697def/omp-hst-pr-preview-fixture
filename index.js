const http=require('http');http.createServer((q,s)=>{s.setHeader('content-type','text/plain');s.end('omp-hst live main branch\n')}).listen(process.env.PORT||3000);
