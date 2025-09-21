#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🌱 Starting Greenverse Backend...\n');

// Change to backend directory
const backendDir = path.join(__dirname, 'backend');
process.chdir(backendDir);

console.log('📁 Working directory:', backendDir);
console.log('🔧 Installing dependencies...\n');

// Install dependencies first
const npmInstall = spawn('npm', ['install'], { 
  stdio: 'inherit',
  shell: true 
});

npmInstall.on('close', (code) => {
  if (code !== 0) {
    console.error('❌ Failed to install dependencies');
    process.exit(1);
  }
  
  console.log('\n✅ Dependencies installed successfully');
  console.log('🚀 Starting server...\n');
  
  // Start the server
  const server = spawn('npm', ['start'], { 
    stdio: 'inherit',
    shell: true 
  });
  
  server.on('close', (code) => {
    console.log(`\n🛑 Server exited with code ${code}`);
  });
  
  server.on('error', (err) => {
    console.error('❌ Failed to start server:', err);
  });
});

npmInstall.on('error', (err) => {
  console.error('❌ Failed to install dependencies:', err);
  process.exit(1);
});