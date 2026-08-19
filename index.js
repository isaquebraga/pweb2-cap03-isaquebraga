// Atividade Cap. 3 — Servidor HTTP com a biblioteca padrão (node:http).
//
// Implemente aqui um servidor que atenda às 10 rotas descritas no README.md.
//
// Regras essenciais:
//   - Use o módulo nativo `node:http` (NÃO use Express — o objetivo é sentir "na mão").
//   - O servidor deve ouvir em `process.env.PORT || 3000`.
//   - Resolva UMA rota por commit, seguindo o padrão de mensagens em COMMITS.md.
//   - A cada push, o autograder roda sozinho e mostra o resultado na aba "Actions".
//
// Ponto de partida (descomente e desenvolva):

import http from 'node:http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Olá, Mundo!');
        return
    }

    if (req.method === 'GET' && req.url === '/sobre') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Sobre</h1>');
        return
    }

    if (req.method === 'GET' && req.url.startsWith('/saudacao/')) {
        const nome = decodeURIComponent(req.url.split('/')[2]);

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Olá, ${nome}!`);
        return
    }

    if (req.method === 'POST' && req.url === '/echo') {
        const partes = [];

        req.on('data', (parte) => partes.push(parte));
        req.on('end', () => {
            const corpo = Buffer.concat(partes);

            res.writeHead(200, { 'Content-Type': req.headers['content-type'] || 'text/plain; charset=utf-8' });
            res.end(corpo);
        });
        return
    }

    if (req.method === 'PUT' && req.url.startsWith('/itens/')) {
        const id = decodeURIComponent(req.url.split('/')[2]);

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Item ${id} atualizado`);
        return
    }

    if (req.method === 'DELETE' && req.url.startsWith('/itens/')) {
        res.writeHead(204);
        res.end();
        return
    }

    if (req.method === 'PATCH' && req.url === '/config') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Configuração atualizada');
        return
    }

    if (req.method === 'HEAD' && req.url === '/status') {
        res.writeHead(200, { 'X-Status': 'ok' });
        res.end();
        return
    }

    if (req.method === 'GET' && req.url === '/agente') {
        const agente = (req.headers['user-agent'] || '').toLowerCase();

        let resposta = 'Agente desconhecido';
        if (agente.includes('curl')) {
            resposta = 'Você é o cURL';
        } else if (agente.includes('chrome')) {
            resposta = 'Você é um navegador';
        }

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(resposta);
        return
    }

    if (req.method === 'GET' && req.url === '/secreto') {
        if (req.headers['x-senha'] !== '1234') {
            res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Não autorizado');
            return
        }

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Acesso liberado');
        return
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Rota não encontrada');
});

server.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
