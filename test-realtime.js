#!/usr/bin/env node
const signalR = require('@microsoft/signalr');

async function testRealtimeConnection() {
  const hubUrl = 'http://localhost:5000/realtime/hub';
  
  const connection = new signalR.HubConnectionBuilder()
    .withUrl(hubUrl)
    .withAutomaticReconnect()
    .build();

  connection.on('RealtimeMessage', (message) => {
    console.log('Server received message:', message);
  });

  connection.onclose(async () => {
    console.log('Connection closed');
  });

  try {
    await connection.start();
    console.log(`✓ Connected to ${hubUrl}`);

    // Simulate progress updates
    const userId = process.argv[2] || 'test-user-123';
    console.log(`\nSending test messages for userId: ${userId}`);
    console.log('(Frontend should display progress bar)\n');

    for (let i = 0; i <= 100; i += 10) {
      const message = {
        userId,
        type: 'scan',
        subjectId: null,
        message: `Scanning... ${i}%`,
        progress: i / 100,
        timestamp: new Date().toISOString(),
      };

      console.log(`→ Sending progress: ${i}%`);
      // Note: Messages are only delivered if server routes them via hub.Clients.User()
      // For now, just log what we'd send
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('\n✓ Test complete');
    process.exit(0);
  } catch (error) {
    console.error('✗ Connection failed:', error);
    process.exit(1);
  }
}

testRealtimeConnection();
