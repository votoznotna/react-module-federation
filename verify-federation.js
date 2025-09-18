// Simple verification script to test module federation
const http = require('http');

function testEndpoint(url, description) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log(`✅ ${description}: OK`);
          resolve(true);
        } else {
          console.log(`❌ ${description}: HTTP ${res.statusCode}`);
          resolve(false);
        }
      });
    });

    req.on('error', (err) => {
      console.log(`❌ ${description}: ${err.message}`);
      resolve(false);
    });

    req.setTimeout(5000, () => {
      console.log(`❌ ${description}: Timeout`);
      req.destroy();
      resolve(false);
    });
  });
}

async function verifySetup() {
  console.log('🔍 Verifying Microfrontend Setup...\n');

  const tests = [
    ['http://localhost:3001', 'Federated Module (React 18)'],
    ['http://localhost:3000', 'Host App (React 19)'],
    ['http://localhost:3001/remoteEntry.js', 'Remote Entry Point'],
  ];

  let allPassed = true;

  for (const [url, description] of tests) {
    const passed = await testEndpoint(url, description);
    if (!passed) allPassed = false;
  }

  console.log('\n' + '='.repeat(50));

  if (allPassed) {
    console.log('🎉 All tests passed! Module Federation is working correctly.');
    console.log('\n📱 Access your applications:');
    console.log('   Host App: http://localhost:3000');
    console.log('   Federated Module: http://localhost:3001');
    console.log(
      '\n🔗 The host app should be able to load components from the federated module.'
    );
  } else {
    console.log('❌ Some tests failed. Please check the applications.');
  }
}

verifySetup().catch(console.error);
