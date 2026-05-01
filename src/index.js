import http from 'http';
import fs from 'fs';
import os from 'os';

http.createServer((req, res) => {

  if (req.url === '/updateUser' && req.method === 'GET') {
    fs.appendFile('visitors.log', new Date() + '\n', () => {
      res.end('User updated');
    });
  }

  else if (req.url === '/saveLog' && req.method === 'GET') {
    fs.readFile('visitors.log', 'utf8', (err, data) => {
      if (err) return res.end('No file');
      res.end(data);
    });
  }

  else if (req.url === '/backup' && req.method === 'POST') {
    fs.copyFile('visitors.log', 'backup.log', () => {
      res.end('Backup done');
    });
  }
  else if(req.url === 'clearLog' && req.method === 'GET'){
    fs.writeFile('visitors.log', '', ()=>{
        res.end('Log Cleared');
    });
  }

  else if (req.url === '/serverInfo' && req.method === 'GET') {
    const info = {
      platform: os.platform(),
      memory: os.totalmem()
    };
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(info));
  }
else{
    res.end('Route not found.');
}
}).listen(3000,()=>console.log('Server running on port 3000'));