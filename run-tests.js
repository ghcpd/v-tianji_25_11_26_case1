#!/usr/bin/env node

/**
 * Simple test runner that outputs test results
 * Can be used as an alternative to npm test
 */

const { execSync } = require('child_process');
const path = require('path');

console.log('🧪 Running Jest Tests...\n');

try {
  // Run jest with specific configuration
  execSync('jest --passWithNoTests --verbose --coverage=false', {
    cwd: path.resolve(__dirname),
    stdio: 'inherit',
    env: {
      ...process.env,
      CI: 'true',
      FORCE_COLOR: 'true'
    }
  });
  
  console.log('\n✅ All tests passed!\n');
  process.exit(0);
} catch (error) {
  console.error('\n❌ Tests failed\n');
  process.exit(1);
}
