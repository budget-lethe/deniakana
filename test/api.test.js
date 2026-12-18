// Starts the real server on a free port and talks to it like the client does.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawn } = require('node:child_process');

const KEY = 'YELLOW SUBMARINE';
process.env.AOKANA_API_KEY = KEY;
const Crypto = require('../src/Aokana/Crypto');

test('API server', async (t) => {
    const server = spawn(process.execPath, [path.join(__dirname, '..', 'index.js')], {
        env: { ...process.env, AOKANA_API_KEY: KEY, PORT: '0' },
    });
    t.after(() => server.kill());

    const port = await new Promise((resolve, reject) => {
        let output = '';
        server.stdout.on('data', chunk => {
            output += chunk;
            const match = output.match(/Listening on port (\d+)/);
            if (match) resolve(Number(match[1]));
        });
        server.on('exit', code => reject(new Error(`server exited with ${code}: ${output}`)));
    });

    const call = async (query, method = 'GET') => {
        const res = await fetch(`http://127.0.0.1:${port}/index.php${query}`, { method });
        return { status: res.status, body: await res.text() };
    };
    const decode = body => JSON.parse(Crypto.DecryptString(body));

    await t.test('user-get_user_info returns the test profile, encrypted', async () => {
        const { status, body } = await call('?jb=user-get_user_info');
        assert.equal(status, 200);
        const response = decode(body);
        assert.equal(response.api_status, 'OK');
        assert.equal(response.result.process_status, 'OK');
        assert.equal(response.result.user_info.nickname, 'Player');
        assert.match(response.accsess_time, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    });

    await t.test('POST works the same as GET', async () => {
        const response = decode((await call('?jb=common-boot_info', 'POST')).body);
        assert.ok(Array.isArray(response.result.simple_tutorial_id_list));
    });

    await t.test('api-get_top_image sends the welcome message', async () => {
        const response = decode((await call('?jb=api-get_top_image')).body);
        assert.equal(response.result.process_message, 'Welcome to Deniakana!');
        assert.ok(response.result.top_image);
    });

    await t.test('api-exe_assume_user sends encrypted, time-prefixed values', async () => {
        const response = decode((await call('?jb=api-exe_assume_user')).body);
        assert.match(Crypto.DecryptString(response.result.data1), /^\d{4}1000$/);
    });

    await t.test('an unknown action gets an empty OK result', async () => {
        const response = decode((await call('?jb=shop-get_items')).body);
        assert.deepEqual(response.result, { process_status: 'OK', process_message: '' });
    });

    await t.test('a request without an action is rejected', async () => {
        const { status, body } = await call('');
        assert.equal(status, 400);
        assert.equal(body, 'Invalid Request');
    });
});

test('the server refuses to start without a key', async () => {
    const env = { ...process.env, PORT: '0' };
    delete env.AOKANA_API_KEY;
    const server = spawn(process.execPath, [path.join(__dirname, '..', 'index.js')], { env });
    let output = '';
    server.stdout.on('data', chunk => { output += chunk; });
    const code = await new Promise(resolve => server.on('exit', resolve));
    assert.equal(code, 1);
    assert.match(output, /AOKANA_API_KEY/);
});
